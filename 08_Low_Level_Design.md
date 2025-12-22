# Section 8: Low Level Design

---

### Slide 9: Low Level Design - Component Details

**1. Ollama AI Integration**

```python
# Ollama Configuration
OLLAMA_BASE_URL = "http://localhost:11434"
OLLAMA_MODEL = "llama3.2:1b"  # Fast model

# Request Structure
payload = {
    "model": OLLAMA_MODEL,
    "prompt": user_query,
    "stream": False,
    "options": {
        "temperature": 0.7,
        "num_predict": 300,
        "num_ctx": 2048
    }
}

# Fallback Mechanism
try:
    response = requests.post(url, json=payload, timeout=60)
except Timeout:
    # Fallback to llama3:latest
    payload["model"] = "llama3:latest"
    response = requests.post(url, json=payload, timeout=120)
```

**2. Crop Recommendation Algorithm**

```python
# Feature Engineering
features = [N, P, K, temperature, humidity, ph, rainfall]

# Model Loading
model = joblib.load('rf_model.pkl')
encoder = joblib.load('label_encoder.pkl')

# Prediction
prediction = model.predict([features])
crop = encoder.inverse_transform(prediction)
```

**3. Yield Prediction Algorithm**

```python
# Feature Encoding
crop_encoded = crop_encoder.transform([crop])
season_encoded = season_encoder.transform([season])
state_encoded = state_encoder.transform([state])

# XGBoost Prediction
features = [crop_encoded, year, season_encoded, 
            state_encoded, area, rainfall, production]
yield_prediction = xgb_model.predict([features])
```
