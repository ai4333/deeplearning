# Land Authority Conflict Risk Platform (Phase-1)

🛡️ **GovTech Risk Intelligence Platform**

This is a research-grade system designed for institutional decision-support in land risk assessment. It forecasts risk probabilities based on multi-authority legal signals (Bhoomi, Kaveri, Gazette, Khata) without certifying ownership or title.

## ✨ Key Features

- **3D Geospatial Visuals**: Immersive Three.js background for a high-tech data feel.
- **Cinematic UI**: Framer Motion animations and premium Glassmorphism design.
- **Deterministic Rules Engine**: Automated "FAIL" status for high-risk legal keywords (e.g., Acquisition, Government Land).
- **Authority Conflict Comparison**: Side-by-side view highlighting contradictions between government records.
- **Explainable Metrics**: Per-signal attribution scores explaining the risk forecast.

## 🏗️ Architecture

- **Backend**: FastAPI (Python) - Heuristic inference & Rules engine.
- **Frontend**: React (Vite, TS) - Premium dashboard UI.
- **Governance**: Configurable weights and thresholds in `policy_config.py`.

## 🚀 Getting Started

1. **Install Dependencies**:
   - Backend: `pip install fastapi uvicorn pydantic`
   - Frontend: `npm install`
2. **Run the Platform**:
   - Run `python start.py` from the root directory.
3. **Access**:
   - Dashboard: `http://localhost:5173`
   - API Docs: `http://localhost:8000/docs`

---
*Disclaimer: This system is advisory-only and for research purposes. It does not certify land ownership or verify legal title.*
