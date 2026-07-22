import os
import joblib
import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder, StandardScaler

class DataPreprocessor:
    """
    Dynamic data preprocessing pipeline for subscription cancellation (churn) datasets.
    Automatically inspects datasets to determine target, ID, numeric, and categorical columns.
    """

    def __init__(self):
        self.target_col = None
        self.id_cols = []
        self.numeric_cols = []
        self.categorical_cols = []
        self.label_encoders = {}
        self.target_mapping = {'No': 0, 'Yes': 1}
        self.reverse_target_mapping = {0: 'No', 1: 'Yes'}
        self.feature_columns = []
        self.numeric_imputers = {}
        self.categorical_imputers = {}
        self.scaler = None

    def _detect_columns(self, df: pd.DataFrame, target_col_name: str = None):
        """Dynamically identify target column, ID columns, numeric columns, and categorical columns."""
        cols = list(df.columns)

        # Detect target column
        if target_col_name and target_col_name in df.columns:
            self.target_col = target_col_name
        else:
            possible_targets = ['churn', 'target', 'cancelled', 'cancellation', 'status', 'churn_label']
            matched_target = None
            for c in cols:
                if c.lower() in possible_targets:
                    matched_target = c
                    break
            self.target_col = matched_target if matched_target else cols[-1]

        # Detect ID columns (e.g. customerID, user_id, id)
        self.id_cols = []
        for c in cols:
            if c == self.target_col:
                continue
            c_lower = c.lower()
            if 'id' in c_lower or 'customer' in c_lower or 'user' in c_lower:
                if df[c].nunique() > 0.5 * len(df):
                    self.id_cols.append(c)

        feature_cols = [c for c in cols if c != self.target_col and c not in self.id_cols]

        # Check for numeric columns disguised as object/string (e.g. TotalCharges with spaces)
        for c in feature_cols:
            if df[c].dtype == object or df[c].dtype == str:
                numeric_converted = pd.to_numeric(df[c], errors='coerce')
                valid_count = numeric_converted.notna().sum()
                if valid_count > 0.7 * len(df) and df[c].nunique() > 10:
                    df[c] = numeric_converted

        # Separate into numeric vs categorical columns
        self.numeric_cols = []
        self.categorical_cols = []
        for c in feature_cols:
            if pd.api.types.is_numeric_dtype(df[c]):
                self.numeric_cols.append(c)
            else:
                self.categorical_cols.append(c)

        self.feature_columns = self.numeric_cols + self.categorical_cols

    def fit_transform(self, df: pd.DataFrame, target_col_name: str = None) -> tuple[pd.DataFrame, pd.Series]:
        """Fit preprocessor logic on dataset and return preprocessed features X and target y."""
        df_clean = df.copy()

        # Step 1: Dynamic column detection
        self._detect_columns(df_clean, target_col_name)

        # Step 2: Encode Target
        y_raw = df_clean[self.target_col].astype(str).str.strip()
        unique_targets = sorted(y_raw.unique())

        if set(['Yes', 'No']).issubset(set(unique_targets)):
            self.target_mapping = {'No': 0, 'Yes': 1}
            self.reverse_target_mapping = {0: 'No', 1: 'Yes'}
            y = y_raw.map(self.target_mapping).fillna(0).astype(int)
        else:
            le_target = LabelEncoder()
            y = pd.Series(le_target.fit_transform(y_raw), name=self.target_col)
            self.target_mapping = {cls: idx for idx, cls in enumerate(le_target.classes_)}
            self.reverse_target_mapping = {idx: cls for idx, cls in enumerate(le_target.classes_)}

        # Step 3: Handle Missing Values & Learn Imputation Parameters
        for col in self.numeric_cols:
            df_clean[col] = pd.to_numeric(df_clean[col], errors='coerce')
            median_val = float(df_clean[col].median()) if not np.isnan(df_clean[col].median()) else 0.0
            self.numeric_imputers[col] = median_val
            df_clean[col] = df_clean[col].fillna(median_val)

        for col in self.categorical_cols:
            df_clean[col] = df_clean[col].astype(str).str.strip()
            mode_series = df_clean[col].mode()
            mode_val = mode_series.iloc[0] if not mode_series.empty else 'Unknown'
            self.categorical_imputers[col] = mode_val
            df_clean[col] = df_clean[col].replace({'': mode_val, 'nan': mode_val, 'NaN': mode_val}).fillna(mode_val)

        # Step 4: Encode Categorical Features
        X_df = pd.DataFrame(index=df_clean.index)

        for col in self.feature_columns:
            if col in self.numeric_cols:
                X_df[col] = df_clean[col].astype(float)
            elif col in self.categorical_cols:
                le = LabelEncoder()
                X_df[col] = le.fit_transform(df_clean[col])
                self.label_encoders[col] = le

        # Step 5: Scaler initialization
        self.scaler = StandardScaler()
        if len(self.numeric_cols) > 0:
            self.scaler.fit(X_df[self.numeric_cols])

        return X_df[self.feature_columns], y

    def transform(self, df: pd.DataFrame) -> pd.DataFrame:
        """Transform incoming raw input DataFrame (e.g. from prediction requests) using saved preprocessor state."""
        df_clean = df.copy()

        # Remove ID columns if present
        for col in self.id_cols:
            if col in df_clean.columns:
                df_clean = df_clean.drop(columns=[col])

        X_df = pd.DataFrame(index=df_clean.index)

        for col in self.feature_columns:
            if col in df_clean.columns:
                val = df_clean[col]
            else:
                if col in self.numeric_cols:
                    val = pd.Series([self.numeric_imputers.get(col, 0.0)] * len(df_clean), index=df_clean.index)
                else:
                    val = pd.Series([self.categorical_imputers.get(col, 'Unknown')] * len(df_clean), index=df_clean.index)

            if col in self.numeric_cols:
                num_val = pd.to_numeric(val, errors='coerce')
                num_val = num_val.fillna(self.numeric_imputers.get(col, 0.0))
                X_df[col] = num_val.astype(float)
            elif col in self.categorical_cols:
                str_val = val.astype(str).str.strip()
                default_cat = self.categorical_imputers.get(col, 'Unknown')
                str_val = str_val.replace({'': default_cat, 'nan': default_cat, 'NaN': default_cat}).fillna(default_cat)

                le = self.label_encoders.get(col)
                if le is not None:
                    known_classes = set(le.classes_)
                    fallback_class = le.classes_[0]
                    safe_str_val = str_val.apply(lambda x: str(x) if str(x) in known_classes else fallback_class)
                    X_df[col] = le.transform(safe_str_val)
                else:
                    X_df[col] = 0

        return X_df[self.feature_columns]

    def save_artifacts(self, output_dir: str):
        """Save joblib artifacts."""
        os.makedirs(output_dir, exist_ok=True)
        joblib.dump(self.label_encoders, os.path.join(output_dir, "label_encoders.pkl"))
        joblib.dump(self.feature_columns, os.path.join(output_dir, "feature_columns.pkl"))
        joblib.dump(self.scaler, os.path.join(output_dir, "scaler.pkl"))

        metadata = {
            "target_col": self.target_col,
            "id_cols": self.id_cols,
            "numeric_cols": self.numeric_cols,
            "categorical_cols": self.categorical_cols,
            "target_mapping": self.target_mapping,
            "reverse_target_mapping": self.reverse_target_mapping,
            "numeric_imputers": self.numeric_imputers,
            "categorical_imputers": self.categorical_imputers
        }
        joblib.dump(metadata, os.path.join(output_dir, "preprocessor_metadata.pkl"))

    def load_artifacts(self, input_dir: str):
        """Load joblib artifacts into preprocessor instance."""
        self.label_encoders = joblib.load(os.path.join(input_dir, "label_encoders.pkl"))
        self.feature_columns = joblib.load(os.path.join(input_dir, "feature_columns.pkl"))

        scaler_path = os.path.join(input_dir, "scaler.pkl")
        if os.path.exists(scaler_path):
            self.scaler = joblib.load(scaler_path)

        meta_path = os.path.join(input_dir, "preprocessor_metadata.pkl")
        if os.path.exists(meta_path):
            meta = joblib.load(meta_path)
            self.target_col = meta.get("target_col")
            self.id_cols = meta.get("id_cols", [])
            self.numeric_cols = meta.get("numeric_cols", [])
            self.categorical_cols = meta.get("categorical_cols", [])
            self.target_mapping = meta.get("target_mapping", {'No': 0, 'Yes': 1})
            self.reverse_target_mapping = meta.get("reverse_target_mapping", {0: 'No', 1: 'Yes'})
            self.numeric_imputers = meta.get("numeric_imputers", {})
            self.categorical_imputers = meta.get("categorical_imputers", {})
