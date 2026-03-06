import sys
import os
# Allow execution from the app directory by adding the parent project root to sys.path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import crop, water, disease, crop_yield

app = FastAPI(
    title="Smart Agriculture AI System",
    description="Crop Recommendation, Disease Detection & Water Scarcity Prediction",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization", "Accept"],
)

app.include_router(crop.router, prefix="/crop", tags=["Crop"])
app.include_router(water.router, prefix="/water", tags=["Water"])
app.include_router(disease.router, prefix="/disease", tags=["Disease"])
app.include_router(crop_yield.router, prefix="/yield", tags=["Yield"])

@app.get("/")
def root():
    return {"message": "Smart Agriculture AI API is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.app:app", host="127.0.0.1", port=8000, reload=True)