import joblib
import pandas as pd
import numpy as np
import os
from sklearn.ensemble import RandomForestClassifier

# Paths
base_dir = os.path.dirname(os.path.abspath(__file__))
models_dir = os.path.join(base_dir, "models")
os.makedirs(models_dir, exist_ok=True)

print("Training synthetic Crop Model...")
# 1. Crop Model (N, P, K, Temp, Humidity, pH, Rainfall) -> Crop Name
# Create dummy data favoring certain crop types under certain conditions
data_crop = []
labels_crop = []

# High rain, High Temp, Mod NPK -> Rice
for _ in range(50):
    data_crop.append([np.random.randint(60, 100), np.random.randint(30, 60), np.random.randint(30, 60),
                      np.random.uniform(25, 35), np.random.uniform(70, 90), np.random.uniform(5.5, 7.5), np.random.uniform(150, 250)])
    labels_crop.append("Rice")

# Low rain, High Temp -> Maize
for _ in range(50):
    data_crop.append([np.random.randint(40, 80), np.random.randint(30, 60), np.random.randint(30, 60),
                      np.random.uniform(25, 35), np.random.uniform(40, 60), np.random.uniform(5.5, 7.5), np.random.uniform(50, 100)])
    labels_crop.append("Maize")

# Moderate everything -> Wheat
for _ in range(50):
    data_crop.append([np.random.randint(40, 80), np.random.randint(30, 60), np.random.randint(30, 60),
                      np.random.uniform(15, 25), np.random.uniform(40, 60), np.random.uniform(5.5, 7.5), np.random.uniform(80, 150)])
    labels_crop.append("Wheat")

clf_crop = RandomForestClassifier(n_estimators=10)
clf_crop.fit(data_crop, labels_crop)
joblib.dump(clf_crop, os.path.join(models_dir, "crop_model.pkl"))
print("Crop model saved.")


print("Training synthetic Irrigation Model...")
# 2. Irrigation Model (Temp, Humidity, Soil Moisture, Rainfall) -> 0 or 1 (Needs water?)
data_irr = []
labels_irr = []

for _ in range(150):
    t = np.random.uniform(20, 40)
    h = np.random.uniform(30, 90)
    sm = np.random.uniform(10, 80)
    r = np.random.uniform(0, 100)
    
    # Needs irrigation if soil moisture is low, temp is high, rain is low
    if sm < 35 or (sm < 50 and t > 32 and r < 20):
        labels_irr.append(1)
    else:
        labels_irr.append(0)
    data_irr.append([t, h, sm, r])

clf_irr = RandomForestClassifier(n_estimators=10)
clf_irr.fit(data_irr, labels_irr)
joblib.dump(clf_irr, os.path.join(models_dir, "irrigation_model.pkl"))
print("Irrigation model saved.")

print("All models successfully synthesized.")
