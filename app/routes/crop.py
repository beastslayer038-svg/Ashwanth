from fastapi import APIRouter, Request

router = APIRouter()

@router.post("/predict")
async def predict_crop(request: Request):
    data = await request.json()
    
    # Rule-based fallback system since ML libraries crash on this system
    crop = "Unknown"
    
    rainfall = float(data.get("rainfall", 0))
    temperature = float(data.get("temperature", 0))
    nitrogen = float(data.get("nitrogen", 0))
    phosphorus = float(data.get("phosphorus", 0))
    potassium = float(data.get("potassium", 0))
    ph = float(data.get("ph", 0))
    humidity = float(data.get("humidity", 0))

    if rainfall > 150 and temperature > 22:
        crop = "Rice"
    elif rainfall < 70 and temperature > 26:
         crop = "Maize"
    elif 80 <= rainfall <= 150 and temperature < 25:
         crop = "Wheat"
    elif nitrogen > 80 and phosphorus < 50 and potassium < 50:
         crop = "Cotton"
    elif nitrogen < 50 and phosphorus > 60:
         crop = "Sugarcane"
    elif ph < 6.0 and rainfall > 100:
         crop = "Tea"
    elif ph > 7.0 and humidity < 50:
         crop = "Millet"
    else:
         # Default reasonable guess for general parameters
         crop = "Soybeans"

    return {
        "recommended_crop": crop
    }