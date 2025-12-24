# fraud_detection_service.py

from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import numpy as np
import joblib
from sklearn.preprocessing import LabelEncoder
from typing import List

app = FastAPI()

# Load the model
model = joblib.load("fraud_model.pkl")

# Create the request schema
class TransactionData(BaseModel):
    amount: float
    balance: float
    hour: int
    weekday: int
    category: str
    ipAddress: str
    deviceId: str
    recipient_count: int
    previous_amounts: List[float]
    knownIPs: List[str]
    knownDevices: List[str]

@app.post("/predict")
def predict(transaction: TransactionData):
    # Convert incoming data to a DataFrame
    df = pd.DataFrame([transaction.model_dump()])

    # Add the same derived features your model was trained on
    df['amount_to_balance_ratio'] = df['amount'] / df['balance']
    df['is_night'] = df['hour'].apply(lambda x: 1 if x < 6 or x > 22 else 0)
    df['is_known_ip'] = df.apply(lambda row: 1 if row['ipAddress'] in row['knownIPs'] else 0, axis=1)
    df['is_known_device'] = df.apply(lambda row: 1 if row['deviceId'] in row['knownDevices'] else 0, axis=1)
    df['is_frequent_recipient'] = df['recipient_count'].apply(lambda x: 1 if x >= 3 else 0)
    df['avg_transaction_amount'] = df['previous_amounts'].apply(np.mean)
    df['std_transaction_amount'] = df['previous_amounts'].apply(np.std)

    # Encode the category as your model did
    le = LabelEncoder()
    df['category_encoded'] = le.fit_transform(df['category'])

    # Define features used by the model
    features = [
        'amount', 'balance', 'amount_to_balance_ratio',
        'hour', 'weekday', 'is_night', 'is_known_ip',
        'is_known_device', 'is_frequent_recipient',
        'avg_transaction_amount', 'std_transaction_amount',
        'category_encoded'
    ]

    # Create the feature matrix
    X = df[features]

    # Predict raw anomaly score
    raw_score = model.decision_function(X)[0]

    # Normalize the score to a 0–100 scale (higher = riskier)
    # Since we don't have the full training distribution anymore, assume min/max scaling
    # We'll use a fallback range if only one row is used
    min_score = -0.2  # Estimated typical min from training
    max_score = 0.2   # Estimated typical max from training

    normalized_score = 100 * (1 - (raw_score - min_score) / (max_score - min_score))
    normalized_score = np.clip(normalized_score, 0, 100)

    return {"risk_score": round(float(normalized_score), 2)}