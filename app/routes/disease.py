from fastapi import APIRouter
from pydantic import BaseModel

class DiseaseInput(BaseModel):
    image_name: str

router = APIRouter()

@router.post("/predict")
async def predict_disease(data: DiseaseInput):
    # Dummy response bypassing python-multipart crashes
    return {
        "filename": data.image_name,
        "disease": "Leaf Blight",
        "confidence": "0.87"
    }