from pydantic import BaseModel

class CropInput(BaseModel):
    nitrogen: int
    phosphorus: int
    potassium: int
    temperature: float
    humidity: float
    ph: float
    rainfall: float

class WaterInput(BaseModel):
    temperature: float
    humidity: float
    soil_moisture: float
    rainfall: float

class YieldInput(BaseModel):
    crop: str
    temperature: float
    rainfall: float
    humidity: float
    soil_moisture: float
    nitrogen: float
    phosphorus: float
    potassium: float