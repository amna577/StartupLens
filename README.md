# StartupLens – Startup Idea Validator

A web-based platform to evaluate startup ideas through market indicators and validation insights.

## Features
- Startup idea validation
- Overall validation score
- Google Trends analysis when available
- Estimated competitor counts and Reddit mentions
- Strengths and weaknesses analysis
- Validation history

## Tech Stack
- React
- React Router
- Recharts
- Python
- FastAPI
- SQLite

## Project Structure
- frontend/ – React application
- backend/ – FastAPI application

## Run Locally

### Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

### Frontend
cd frontend
npm install
npm start

Frontend: http://localhost:3000
Backend: http://localhost:8000

## Data Note
Google Trends data is fetched when available. Reddit mentions and competitor counts are simulated estimates.

## Disclaimer
StartupLens provides preliminary insights for educational and informational purposes.
