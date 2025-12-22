# 🌾 AgriTech Web Application

AgriTech is an innovative web platform designed to empower farmers and agricultural communities with AI-powered tools, real-time insights, and interactive collaboration features powered by local Ollama AI models.

---

## 🖼️ Preview

![AgriTech Dashboard](https://github.com/Shekhar582-cyber/AgriTech-/blob/master/image/Screenshot%202025-06-03%20111019.png)

---
 
## 🌟 Features

### 🤖 **AI-Powered Tools**
- **Ollama AI Chat Assistant**  
  Local AI-powered agricultural assistant using Llama3 models for instant farming advice.

- **Advanced AI Predictions**  
  6 specialized prediction categories including crop recommendations, weather impact analysis, and market insights.

- **Smart Loan Guide**  
  AI-powered financial advice for agricultural loans and subsidies.

### 📊 **Agricultural Analytics**
- **Crop Recommendation**  
  Get AI-powered suggestions for the best crops based on soil and weather conditions.

- **Yield Prediction**  
  Predict expected yields using advanced XGBoost machine learning models.

- **Weather Integration**  
  Real-time weather data and farming impact analysis.

### 🌐 **Community & Tools**
- **Farmer Network**  
  Connect with fellow farmers to share experiences, resources, and advice.

- **Shopkeeper Listings**  
  Discover local agricultural product and service providers.

- **Community Forum**  
  Collaborate and discuss challenges, share solutions, and agricultural best practices.

- **Plantation Guidance**  
  Access expert plantation techniques and sustainable farming strategies.

- **Intercropping Guide**  
  Intelligent crop combinations and companion planting for maximum productivity.

- **Crop Planning**  
  Strategic seasonal planning for profitable and sustainable farming.

- **Labour Alerts**  
  Workforce management and government subsidy notifications.



---

## 🚀 Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Flask 3.1.0 (Python 3.10+) + Node.js 18+ + Express 4.21.2
- **AI/ML:** Ollama (Llama3.2:1b, Llama3:latest), XGBoost 2.1.2, Scikit-learn 1.5.2
- **Database:** MongoDB 7.0+ (Local: gecnargund)
- **Authentication:** JWT, bcrypt 5.1.1
- **APIs:** OpenWeather API, Real-time data integration
- **Security:** Helmet, Flask-Talisman, Rate Limiting, CORS
- **Deployment:** Local development server (Production ready)
  
---

## �️ eInstallation & Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- MongoDB (Local installation)
- Ollama (Local AI models)

### Quick Start
```bash
# Clone the repository
git clone https://github.com/Shekhar582-cyber/AgriTech-.git
cd AgriTech-

# Set up environment variables FIRST
cp .env.example .env
cp server/.env.example server/.env
# Edit .env and server/.env with your actual credentials

# Install Python dependencies
pip install -r requirements.txt

# Install Node.js dependencies
cd server
npm install
cd ..

# Start MongoDB (ensure it's running on port 27017)

# Start the Node.js backend
cd server
npm start  # Runs on port 5001

# Start the Flask application (in a new terminal)
python app.py  # Runs on port 5000
```

### Ollama Setup
```bash
# Install Ollama models
ollama pull llama3.2:1b
ollama pull llama3:latest

# Verify Ollama is running
ollama list
```

### 🔒 Security Setup

#### Environment Variables

1. **Copy example files:**
```bash
cp .env.example .env
cp server/.env.example server/.env
```

2. **Generate secure secrets:**
```bash
# Generate JWT and Session secrets
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

3. **Update `.env` with:**
   - Your OpenWeather API key
   - Generated JWT and session secrets
   - Your Firebase credentials (if using Firebase features)

4. **Update `server/.env` with:**
   - Generated JWT and session secrets
   - MongoDB connection string (if different from default)

#### Security Checklist

- [ ] Replace all placeholder credentials in `.env` files
- [ ] Generate strong JWT and session secrets
- [ ] Configure CORS allowed origins for your domain
- [ ] Review rate limiting settings
- [ ] **NEVER commit `.env` files to version control**

For detailed security information, see [SECURITY_UPDATE_2025.md](SECURITY_UPDATE_2025.md)

---

## 🌐 Usage

1. **Main Application**: http://127.0.0.1:5000
2. **API Backend**: http://127.0.0.1:5001
3. **MongoDB**: mongodb://localhost:27017/gecnargund

### Key Features Access:
- 🌱 **Crop Tools**: `/crop-yield-prediction`, `/Crop Recommendation/templates/index.html`
- 🤖 **AI Chat**: `/chat.html`, `/ollama-predictions.html`
- 👤 **Authentication**: `/api/auth/register`, `/api/auth/login`
- 🌦️ **Weather**: `/weather.html`

---

## 👥 Team Members & Roles

- **[Veeresh](https://github.com/veeresh)** – Project Lead & Web Developer & Machine Learning Engineer
- **[Shekhar](https://github.com/Shekhar582-cyber)** – Machine Learning Engineer & Backend Developer
- **[Samarth](https://github.com/samarth)** – Machine Learning Engineer & Backend Developer
- **[Sachin](https://github.com/sachin)** – Machine Learning Engineer & Backend Developer

---

## 🔮 Future Enhancements

- ☁️ **Cloud Deployment** (AWS, Azure, Vercel)
- 📱 **Mobile Application** (React Native/Flutter)
- 🌍 **Multi-language Support** (Regional languages)
- 🔗 **IoT Integration** (Sensor data, automated farming)
- 📈 **Advanced Analytics** (Predictive modeling, market trends)
- 🤝 **API Marketplace** (Third-party integrations)

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Ollama Team** for local AI model support
- **MongoDB** for database solutions
- **Open Source Community** for various libraries and tools
- **Agricultural Experts** for domain knowledge and validation

---

**🌱 Empowering India's Farming Future with AI Technology 🇮🇳**

