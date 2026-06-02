from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import pickle
import pandas as pd
import numpy as np
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = pickle.load(open("model/heart_model.pkl", "rb"))
scaler = pickle.load(open("model/scaler.pkl", "rb"))

# ['Age', 'RestingBP', 'Cholesterol', 'FastingBS', 'MaxHR', 'Oldpeak',
#        'HeartDisease', 'Sex_M', 'ChestPainType_ATA', 'ChestPainType_NAP',
#        'ChestPainType_TA', 'RestingECG_Normal', 'RestingECG_ST',
#        'ExerciseAngina_Y', 'ST_Slope_Flat', 'ST_Slope_Up']

class HeartData(BaseModel):
    Age: float
    RestingBP: float
    Cholesterol: float
    FastingBS: int
    MaxHR: float
    Oldpeak: float
    Sex_M: int
    ChestPainType_ATA: int
    ChestPainType_NAP: int
    ChestPainType_TA: int
    RestingECG_Normal: int
    RestingECG_ST: int
    ExerciseAngina_Y: int
    ST_Slope_Flat: int
    ST_Slope_Up: int


@app.get("/")
def home():
    return {"message": "Heart Disease Detection API"}

@app.post("/predict")
def predict(data: HeartData):

    input_data = pd.DataFrame([{
        "Age": data.Age,
        "RestingBP": data.RestingBP,
        "Cholesterol": data.Cholesterol,
        "FastingBS": data.FastingBS,
        "MaxHR": data.MaxHR,
        "Oldpeak": data.Oldpeak,
        "Sex_M": data.Sex_M,
        "ChestPainType_ATA": data.ChestPainType_ATA,
        "ChestPainType_NAP": data.ChestPainType_NAP,
        "ChestPainType_TA": data.ChestPainType_TA,
        "RestingECG_Normal": data.RestingECG_Normal,
        "RestingECG_ST": data.RestingECG_ST,
        "ExerciseAngina_Y": data.ExerciseAngina_Y,
        "ST_Slope_Flat": data.ST_Slope_Flat,
        "ST_Slope_Up": data.ST_Slope_Up
    }])

    numeric_cols = [
        "Age",
        "RestingBP",
        "Cholesterol",
        "MaxHR",
        "Oldpeak"
    ]
    
    input_data[numeric_cols] = scaler.transform(
        input_data[numeric_cols]
    )
    #print input data columns and values
    # for col in input_data.columns:
    #     print(f"{col}: {input_data[col].values[0]}")
    
    prediction = model.predict(input_data)[0]
    probability = float(model.predict_proba(input_data)[0][1])

    return {
        "prediction": int(prediction),
        "risk_probability": round(probability * 100, 2)
    }