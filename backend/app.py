import os
from typing import Any, Dict, Optional
from fastapi import FastAPI, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field

from predict import Predictor

# Initialize FastAPI App
app = FastAPI(
    title="Subscription Cancellation Prediction API",
    description="Machine Learning Backend API for predicting customer subscription churn using Random Forest Classifier.",
    version="1.0.0"
)

# Enable CORS for Frontend Integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for development and deployment
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Predictor Instance
base_dir = os.path.dirname(os.path.abspath(__file__))
try:
    predictor = Predictor(base_dir)
except Exception as e:
    print(f"Warning: Predictor initialization deferred until model artifacts are trained. Details: {e}")
    predictor = None

# Pydantic Model for Customer Features Input Validation
class CustomerPredictionInput(BaseModel):
    gender: Optional[str] = Field(default="Female", description="Customer gender (e.g. Male, Female)")
    SeniorCitizen: Optional[int] = Field(default=0, description="Senior citizen indicator (0 or 1)")
    Partner: Optional[str] = Field(default="Yes", description="Whether customer has a partner (Yes, No)")
    Dependents: Optional[str] = Field(default="No", description="Whether customer has dependents (Yes, No)")
    tenure: Optional[int] = Field(default=1, description="Number of months customer has stayed with company")
    PhoneService: Optional[str] = Field(default="No", description="Whether customer has phone service (Yes, No)")
    MultipleLines: Optional[str] = Field(default="No phone service", description="Multiple lines status")
    InternetService: Optional[str] = Field(default="DSL", description="Internet service provider (DSL, Fiber optic, No)")
    OnlineSecurity: Optional[str] = Field(default="No", description="Online security feature (Yes, No, No internet service)")
    OnlineBackup: Optional[str] = Field(default="Yes", description="Online backup feature (Yes, No, No internet service)")
    DeviceProtection: Optional[str] = Field(default="No", description="Device protection feature (Yes, No, No internet service)")
    TechSupport: Optional[str] = Field(default="No", description="Tech support feature (Yes, No, No internet service)")
    StreamingTV: Optional[str] = Field(default="No", description="Streaming TV feature (Yes, No, No internet service)")
    StreamingMovies: Optional[str] = Field(default="No", description="Streaming movies feature (Yes, No, No internet service)")
    Contract: Optional[str] = Field(default="Month-to-month", description="Contract term (Month-to-month, One year, Two year)")
    PaperlessBilling: Optional[str] = Field(default="Yes", description="Paperless billing (Yes, No)")
    PaymentMethod: Optional[str] = Field(default="Electronic check", description="Payment method")
    MonthlyCharges: Optional[float] = Field(default=29.85, description="Monthly charges amount")
    TotalCharges: Optional[Any] = Field(default=29.85, description="Total charges amount (numeric or string)")

    model_config = ConfigDict(
        extra="allow",  # Allow dynamic additional dataset attributes
        json_schema_extra={
            "example": {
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
        }
    )

# Global Exception Handlers for Robust Error Responses
@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": True, "message": exc.detail, "status_code": exc.status_code}
    )

@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"error": True, "message": f"Internal Server Error: {str(exc)}", "status_code": 500}
    )

# Endpoints
@app.get("/", summary="Check System Status")
def root():
    """
    Returns backend service status and current machine learning model type.
    """
    return {
        "status": "running",
        "model": "Random Forest"
    }

@app.post("/predict", summary="Predict Subscription Cancellation")
def predict_churn(payload: CustomerPredictionInput):
    """
    Accepts customer profile JSON payload, preprocesses input matching training transformations,
    and returns prediction label ('Yes' or 'No') with class probabilities.
    """
    global predictor
    if predictor is None:
        try:
            predictor = Predictor(base_dir)
        except Exception as err:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail=f"Model artifacts not found or failed to load. Please train the model first using train_model.py. Details: {err}"
            )

    try:
        input_dict = payload.model_dump()
        result = predictor.predict_single(input_dict)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Prediction processing error: {str(e)}"
        )
