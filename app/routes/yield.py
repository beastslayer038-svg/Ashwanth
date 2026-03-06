from fastapi import APIRouter, Request
import pickle
import os

router = APIRouter()

# Try to load the pre-trained model, fall back to rule-based logic if not available
MODEL_PATH = "models/yield_prediction_model.pkl"
yield_model = None

if os.path.exists(MODEL_PATH):
    try:
        with open(MODEL_PATH, 'rb') as f:
            yield_model = pickle.load(f)
    except Exception as e:
        print(f"Warning: Could not load yield model from {MODEL_PATH}: {e}")
        yield_model = None


def predict_yield_rule_based(crop: str, temperature: float, rainfall: float, 
                              humidity: float, soil_moisture: float, 
                              nitrogen: float, phosphorus: float, potassium: float) -> dict:
    """
    Rule-based yield prediction fallback system
    Returns predicted yield in kg/hectare and confidence level
    """
    
    base_yield = 3000  # Default base yield in kg/hectare
    confidence = "Medium"
    
    # Adjust yield based on crop type
    crop_lower = crop.lower()
    if crop_lower == "rice":
        base_yield = 4500
    elif crop_lower == "wheat":
        base_yield = 4000
    elif crop_lower == "maize":
        base_yield = 5000
    elif crop_lower == "cotton":
        base_yield = 1500
    elif crop_lower == "sugarcane":
        base_yield = 60000
    elif crop_lower == "potato":
        base_yield = 20000
    elif crop_lower == "tomato":
        base_yield = 40000
    else:
        base_yield = 3000
        confidence = "Low"
    
    # Temperature adjustment
    if 20 <= temperature <= 30:
        temp_factor = 1.0
    elif 15 <= temperature < 20 or 30 < temperature <= 35:
        temp_factor = 0.85
    else:
        temp_factor = 0.6
        confidence = "Low"
    
    # Rainfall adjustment (optimal varies by crop)
    if 40 <= rainfall <= 200:
        rain_factor = 1.0
    elif 20 <= rainfall < 40 or 200 < rainfall <= 250:
        rain_factor = 0.8
    else:
        rain_factor = 0.5
        confidence = "Low"
    
    # Humidity adjustment
    if 50 <= humidity <= 80:
        humidity_factor = 1.0
    elif 40 <= humidity < 50 or 80 < humidity <= 90:
        humidity_factor = 0.9
    else:
        humidity_factor = 0.7
    
    # Soil moisture adjustment
    if 40 <= soil_moisture <= 70:
        moisture_factor = 1.0
    elif 30 <= soil_moisture < 40 or 70 < soil_moisture <= 80:
        moisture_factor = 0.85
    else:
        moisture_factor = 0.6
        confidence = "Low"
    
    # Nutrient adjustment (N-P-K ratio)
    nutrient_sum = nitrogen + phosphorus + potassium
    if nutrient_sum < 50:
        nutrient_factor = 0.6
        confidence = "Low"
    elif 50 <= nutrient_sum <= 200:
        nutrient_factor = 1.0
    else:
        nutrient_factor = 0.85
    
    # Calculate final yield
    predicted_yield = base_yield * temp_factor * rain_factor * humidity_factor * moisture_factor * nutrient_factor
    
    # Set confidence based on input quality
    if confidence != "Low":
        if 20 <= temperature <= 28 and 60 <= rainfall <= 180 and 50 <= humidity <= 75 and 40 <= soil_moisture <= 70:
            confidence = "High"
        else:
            confidence = "Medium"
    
    return {
        "predicted_yield_kg_per_hectare": round(predicted_yield, 2),
        "confidence": confidence
    }


@router.post("/predict-yield")
async def predict_yield(request: Request):
    """
    Predict crop yield based on environmental and soil parameters
    """
    try:
        data = await request.json()
        
        # Extract and validate input parameters
        crop = str(data.get("crop", "")).strip()
        temperature = float(data.get("temperature", 0))
        rainfall = float(data.get("rainfall", 0))
        humidity = float(data.get("humidity", 0))
        soil_moisture = float(data.get("soil_moisture", 0))
        nitrogen = float(data.get("nitrogen", 0))
        phosphorus = float(data.get("phosphorus", 0))
        potassium = float(data.get("potassium", 0))
        
        # Validate crop name
        if not crop:
            return {
                "error": "Crop name is required",
                "predicted_yield_kg_per_hectare": 0,
                "confidence": "Low"
            }
        
        # Use ML model if available, otherwise use rule-based prediction
        if yield_model is not None:
            try:
                # Prepare features for ML model (order matters)
                features = [[temperature, rainfall, humidity, soil_moisture, nitrogen, phosphorus, potassium]]
                predicted_yield = float(yield_model.predict(features)[0])
                
                # Estimate confidence based on prediction range
                if 1000 <= predicted_yield <= 60000:
                    confidence = "High"
                else:
                    confidence = "Medium"
                
                return {
                    "predicted_yield_kg_per_hectare": round(predicted_yield, 2),
                    "confidence": confidence
                }
            except Exception as e:
                print(f"ML model prediction failed: {e}, falling back to rule-based")
                # Fall back to rule-based if ML prediction fails
                return predict_yield_rule_based(crop, temperature, rainfall, humidity, 
                                               soil_moisture, nitrogen, phosphorus, potassium)
        else:
            # Use rule-based prediction
            return predict_yield_rule_based(crop, temperature, rainfall, humidity, 
                                           soil_moisture, nitrogen, phosphorus, potassium)
    
    except ValueError as e:
        return {
            "error": f"Invalid input: {str(e)}",
            "predicted_yield_kg_per_hectare": 0,
            "confidence": "Low"
        }
    except Exception as e:
        return {
            "error": f"Server error: {str(e)}",
            "predicted_yield_kg_per_hectare": 0,
            "confidence": "Low"
        }
