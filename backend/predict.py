import os
import joblib
import pandas as pd
import numpy as np
from preprocessing import DataPreprocessor

class Predictor:
    """
    Inference service for predicting subscription cancellations (churn).
    Loads saved model and preprocessing artifacts to transform input payloads identically to training.
    """

    def __init__(self, artifact_dir: str = None):
        if artifact_dir is None:
            artifact_dir = os.path.dirname(os.path.abspath(__file__))
        self.artifact_dir = artifact_dir

        self.model_path = os.path.join(self.artifact_dir, "model.pkl")
        if not os.path.exists(self.model_path):
            raise FileNotFoundError(
                f"Model file not found at {self.model_path}. Please run train_model.py first."
            )

        # Load Trained Model
        self.model = joblib.load(self.model_path)

        # Load Preprocessor Artifacts
        self.preprocessor = DataPreprocessor()
        self.preprocessor.load_artifacts(self.artifact_dir)

    def predict_single(self, input_data: dict) -> dict:
        """
        Takes a single dictionary payload, transforms it, runs inference, and returns formatted JSON response.
        """
        # Convert dictionary to single-row DataFrame
        df_input = pd.DataFrame([input_data])

        # Apply exact preprocessing transformation
        X_processed = self.preprocessor.transform(df_input)

        # Execute Model Inference
        raw_pred = self.model.predict(X_processed)[0]
        probabilities = self.model.predict_proba(X_processed)[0]

        # Determine Probability for Class 0 (No) and Class 1 (Yes)
        classes = list(self.model.classes_)
        
        # If model classes are [0, 1]
        if 1 in classes and 0 in classes:
            prob_no = float(probabilities[classes.index(0)])
            prob_yes = float(probabilities[classes.index(1)])
        else:
            prob_no = float(probabilities[0])
            prob_yes = float(probabilities[1]) if len(probabilities) > 1 else 1.0 - prob_no

        # Map binary target back to label string ("Yes" or "No")
        label = self.preprocessor.reverse_target_mapping.get(raw_pred, "Yes" if raw_pred == 1 else "No")

        return {
            "prediction": str(label),
            "probability_yes": round(prob_yes, 4),
            "probability_no": round(prob_no, 4)
        }

    def predict_batch(self, input_list: list[dict]) -> list[dict]:
        """
        Takes a list of dictionaries, transforms them, and returns a list of prediction dictionaries.
        """
        df_input = pd.DataFrame(input_list)
        X_processed = self.preprocessor.transform(df_input)

        raw_preds = self.model.predict(X_processed)
        probabilities = self.model.predict_proba(X_processed)

        classes = list(self.model.classes_)
        idx_0 = classes.index(0) if 0 in classes else 0
        idx_1 = classes.index(1) if 1 in classes else (1 if len(classes) > 1 else 0)

        results = []
        for i in range(len(input_list)):
            raw_p = raw_preds[i]
            prob_no = float(probabilities[i][idx_0])
            prob_yes = float(probabilities[i][idx_1])
            label = self.preprocessor.reverse_target_mapping.get(raw_p, "Yes" if raw_p == 1 else "No")

            results.append({
                "prediction": str(label),
                "probability_yes": round(prob_yes, 4),
                "probability_no": round(prob_no, 4)
            })

        return results

if __name__ == "__main__":
    predictor = Predictor()
    sample = {
        "gender": "Female",
        "SeniorCitizen": 0,
        "Partner": "Yes",
        "Dependents": "No",
        "tenure": 1,
        "PhoneService": "No",
        "MultipleLines": "No phone service",
        "InternetService": "DSL",
        "OnlineSecurity": "No",
        "OnlineBackup": "Yes",
        "DeviceProtection": "No",
        "TechSupport": "No",
        "StreamingTV": "No",
        "StreamingMovies": "No",
        "Contract": "Month-to-month",
        "PaperlessBilling": "Yes",
        "PaymentMethod": "Electronic check",
        "MonthlyCharges": 29.85,
        "TotalCharges": 29.85
    }
    result = predictor.predict_single(sample)
    print("Standalone Predictor Test Result:", result)
