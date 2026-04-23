# AquaScan - Underwater Plastic Detection

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green)](https://fastapi.tiangolo.com/)
[![Eco/IoT](https://img.shields.io/badge/Eco%2FIoT-Marine%20Conservation-teal)](https://un.org/sustainabledevelopment/oceans/)

An AI-powered underwater detection system for identifying and analyzing plastic pollution in marine environments.

## 🌟 Features

- **Real-time Detection**: Live monitoring of underwater plastic debris using AI-powered sensors
- **Interactive Mapping**: Visualize detection locations and severity on dynamic maps
- **Sensor Network**: Monitor battery levels, coverage areas, and sensor health
- **Type Classification**: Identify plastic types (microplastics, bottles, bags, fishing gear)
- **Depth Analysis**: Track pollution distribution across different ocean depths
- **Trend Analytics**: Historical data analysis for pollution patterns and trends
- **Glassmorphism UI**: Premium dark mode design with smooth animations
- **Scalable Deployment**: Support for coastal to deep-ocean monitoring networks

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **TailwindCSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

## 📦 Installation

### Prerequisites
- Node.js 18+
- Python 3.9+

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3003`

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8003`

## 🚀 Usage

1. **Deploy Sensors**: Place underwater sensors in target monitoring zones
2. **Configure Detection**: Set up detection parameters and classification models
3. **Monitor Live**: View real-time detection data on the interactive map
4. **Analyze Trends**: Review historical data and pollution patterns
5. **Coordinate Cleanup**: Use detection data to guide cleanup operations

## 📁 Project Structure

```
AquaScan/
├── code/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── DetectionMap.jsx
│   │   │   │   ├── SensorGrid.jsx
│   │   │   │   └── Analytics.jsx
│   │   │   ├── App.jsx
│   │   │   ├── main.jsx
│   │   │   └── index.css
│   │   ├── package.json
│   │   └── vite.config.js
│   └── backend/
│       ├── main.py
│       └── requirements.txt
├── docs/
│   └── Abstract.md
└── README.md
```

## 🔧 API Endpoints

- `GET /api/sensors` - List all sensors
- `GET /api/sensors/{id}` - Get specific sensor details
- `GET /api/detections` - List all plastic detections
- `GET /api/detections/location/{location}` - Filter detections by location
- `GET /api/stats/summary` - Get summary statistics
- `GET /api/health` - Health check

## 🔬 Detection Capabilities

- **Microplastics**: Particles smaller than 5mm
- **Bottles**: Plastic bottles and containers
- **Bags**: Plastic bags and packaging
- **Fishing Gear**: Abandoned nets, lines, and traps
- **Other**: Miscellaneous plastic debris

## 📊 Analytics

- Detection trends over time
- Plastic type distribution
- Depth-based analysis
- Geographic hotspots
- Sensor coverage mapping
- Cleanup rate tracking

## 🌊 Environmental Impact

- Supports UN Sustainable Development Goal 14 (Life Below Water)
- Enables data-driven cleanup operations
- Reduces marine wildlife harm
- Informs policy and regulation
- Tracks pollution reduction progress

## 🌐 Roadmap

- [ ] Integration with actual underwater sensors
- [ ] Advanced ML model training
- [ ] Autonomous cleanup vessel integration
- [ ] Mobile app for field teams
- [ ] Global sensor network
- [ ] Real-time alert system for high-severity detections

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📧 Contact

For inquiries, contact the Vitarn development team.
