# Section 5: Dataset Description

---

### Slide 6: Datasets Used

**1. Crop Recommendation Dataset**
- **Source:** Kaggle Agricultural Dataset
- **Size:** 2,200 samples
- **Features:** 7 parameters
  - N (Nitrogen content): 0-140
  - P (Phosphorus content): 5-145
  - K (Potassium content): 5-205
  - Temperature: 8-44°C
  - Humidity: 14-100%
  - pH: 3.5-9.9
  - Rainfall: 20-300mm
- **Target:** 22 crop types
- **Model:** Random Forest Classifier
- **Accuracy:** 99.3%

**2. Crop Yield Prediction Dataset**
- **Source:** Government of India Agricultural Statistics
- **Size:** 28,242 records
- **Features:** 7 parameters
  - Crop type (15 major crops)
  - Year (1997-2020)
  - Season (Kharif, Rabi, Summer)
  - State (28 states)
  - Area (hectares)
  - Production (tonnes)
  - Annual Rainfall (mm)
- **Target:** Yield (tonnes/hectare)
- **Model:** XGBoost Regressor
- **Accuracy:** R² = 0.89

**3. Weather Data**
- **Source:** WeatherAPI.com
- **Real-time data:** Current conditions
- **Forecast:** 10-day predictions
- **Parameters:** Temperature, humidity, rainfall, wind
