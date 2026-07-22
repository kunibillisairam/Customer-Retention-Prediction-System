import os
import joblib
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    roc_auc_score
)

from preprocessing import DataPreprocessor

def train():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    
    # Dataset search paths (prefer WA_Fn-UseC_-Telco-Customer-Churn.csv)
    dataset_candidates = [
        os.path.join(base_dir, "WA_Fn-UseC_-Telco-Customer-Churn.csv"),
        os.path.join(base_dir, "..", "WA_Fn-UseC_-Telco-Customer-Churn.csv"),
        os.path.join(base_dir, "cleaned_subscription_dataset.csv"),
        os.path.join(base_dir, "..", "cleaned_subscription_dataset.csv")
    ]
    
    dataset_path = None
    for candidate in dataset_candidates:
        if os.path.exists(candidate):
            dataset_path = os.path.abspath(candidate)
            break

    if not dataset_path:
        raise FileNotFoundError(
            "Dataset not found! Please place 'WA_Fn-UseC_-Telco-Customer-Churn.csv' in the backend directory."
        )

    print(f"Loading dataset from: {dataset_path}")
    df = pd.read_csv(dataset_path)
    print(f"Dataset shape: {df.shape}")

    # Initialize Preprocessor & Fit-Transform
    preprocessor = DataPreprocessor()
    X, y = preprocessor.fit_transform(df)

    print("\n--- DATA PREPROCESSING SUMMARY ---")
    print(f"Target Column: {preprocessor.target_col}")
    print(f"ID Columns Removed: {preprocessor.id_cols}")
    print(f"Numeric Columns ({len(preprocessor.numeric_cols)}): {preprocessor.numeric_cols}")
    print(f"Categorical Columns ({len(preprocessor.categorical_cols)}): {preprocessor.categorical_cols}")
    print(f"Total Feature Count: {len(preprocessor.feature_columns)}")

    # 80/20 Train-Test Split with random_state=123
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=123, stratify=y
    )

    print(f"\nTraining set size: {X_train.shape[0]} samples")
    print(f"Testing set size:  {X_test.shape[0]} samples")

    # Train Random Forest Classifier
    print("\nTraining Random Forest Classifier (random_state=123)...")
    model = RandomForestClassifier(random_state=123, n_estimators=100)
    model.fit(X_train, y_train)

    # Make Predictions
    y_pred = model.predict(X_test)
    y_proba = model.predict_proba(X_test)[:, 1]

    # Evaluate Model
    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred)
    recall = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    conf_matrix = confusion_matrix(y_test, y_pred)
    roc_auc = roc_auc_score(y_test, y_proba)

    # Print All Evaluation Metrics
    print("\n==========================================")
    print("      MODEL EVALUATION METRICS SUMMARY     ")
    print("==========================================")
    print(f"Accuracy:         {accuracy:.4f} ({accuracy * 100:.2f}%)")
    print(f"Precision:        {precision:.4f}")
    print(f"Recall:           {recall:.4f}")
    print(f"F1 Score:         {f1:.4f}")
    print(f"ROC AUC Score:    {roc_auc:.4f}")
    print("\nConfusion Matrix:")
    print("  [TN  FP]")
    print("  [FN  TP]")
    print(conf_matrix)
    print("==========================================\n")

    # Save Model and Preprocessing Artifacts using Joblib
    model_path = os.path.join(base_dir, "model.pkl")
    joblib.dump(model, model_path)
    print(f"Saved model to: {model_path}")

    preprocessor.save_artifacts(base_dir)
    print(f"Saved label_encoders.pkl, feature_columns.pkl, scaler.pkl, and metadata to: {base_dir}")

    print("\nTraining complete and artifacts saved successfully!")

if __name__ == "__main__":
    train()
