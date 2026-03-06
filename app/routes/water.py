from fastapi import APIRouter, Request

router = APIRouter()

@router.post("/predict")
async def predict_water_scarcity(request: Request):
    data = await request.json()
    soil_moisture = float(data.get("soil_moisture", 0))
    temperature = float(data.get("temperature", 0))
    rainfall = float(data.get("rainfall", 0))

    if soil_moisture < 35 or (soil_moisture < 50 and temperature > 32 and rainfall < 20):
        status = "Irrigation Needed"
        
        # Calculate Required Water (Liters/hectare approximation)
        deficit = 60 - soil_moisture
        temp_factor = (temperature - 20) * 0.5 if temperature > 20 else 0
        rain_credit = rainfall * 2

        water_liters = round((deficit * 10) + (temp_factor * 5) - rain_credit, 1)
        if water_liters < 0:
            water_liters = 0
            # If rain covers the deficit entirely
            if soil_moisture + rainfall > 40:
                status = "Sufficient Water"
    else:
        status = "Sufficient Water"
        water_liters = 0

    return {
        "water_scarcity_status": status,
        "required_water_liters": max(0, water_liters)
    }