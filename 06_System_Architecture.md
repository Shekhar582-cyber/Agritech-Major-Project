# Section 6: System Architecture

---

### Slide 7: System Architecture Overview

**Three-Tier Architecture:**

```
┌─────────────────────────────────────────┐
│     Presentation Layer (Frontend)       │
│  HTML5, CSS3, JavaScript, Responsive    │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│      Application Layer (Backend)        │
│  ┌──────────────┬──────────────────┐   │
│  │ Flask Server │ Node.js Server   │   │
│  │ (Port 5000)  │ (Port 5001)      │   │
│  │ - ML Models  │ - Authentication │   │
│  │ - Ollama AI  │ - User Mgmt      │   │
│  └──────────────┴──────────────────┘   │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│        Data Layer (Storage)             │
│  ┌──────────┬──────────┬─────────────┐ │
│  │ MongoDB  │ Ollama   │ ML Models   │ │
│  │ (27017)  │ (11434)  │ (.pkl files)│ │
│  └──────────┴──────────┴─────────────┘ │
└─────────────────────────────────────────┘
```

**Key Components:**

**1. Frontend Layer**
- Responsive web interface
- Dark/Light theme support
- Mobile-first design
- Real-time updates

**2. Backend Services**
- Flask: Main application logic
- Node.js: Authentication & user management
- RESTful API architecture
- Microservices pattern

**3. AI/ML Layer**
- Ollama: Local LLM inference
- Scikit-learn: Crop recommendation
- XGBoost: Yield prediction
- Model optimization

**4. Data Storage**
- MongoDB: User data, sessions
- File system: ML models
- Cache: Frequent queries
