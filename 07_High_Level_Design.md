# Section 7: High Level Design

---

### Slide 8: High Level Design

**System Workflow:**

```
User Request → Frontend → Backend Router → Service Layer → Response
```

**1. User Authentication Flow**
```
Login Request → Node.js Server → MongoDB → JWT Token → Client
```

**2. AI Chat Flow**
```
User Query → Flask Server → Ollama API → Llama3 Model → Response
```

**3. Crop Recommendation Flow**
```
Soil Data → Flask Server → ML Model → Prediction → Result Display
```

**4. Yield Prediction Flow**
```
Farm Data → Flask Server → XGBoost Model → Yield Forecast → Visualization
```

**Module Breakdown:**

**Frontend Modules:**
- Authentication Module
- Dashboard Module
- AI Chat Module
- Prediction Module
- Community Module
- Weather Module

**Backend Modules:**
- User Management
- AI Integration
- ML Prediction Engine
- Data Processing
- API Gateway

**Database Schema:**
- Users Collection
- Sessions Collection
- Predictions History
- Community Posts
