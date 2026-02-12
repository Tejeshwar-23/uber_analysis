# Uber Data Analysis Project

This project transforms a 2016 Uber trip dataset analysis from a Jupyter Notebook into a full-stack web application.

## Project Structure

```text
Uber_Project/
│
├── notebook/
│   └── Uber_Data_Analysis.ipynb (Original Analysis)
│
├── backend/
│   ├── app.py           (Flask API)
│   ├── uber_trips.csv   (Dataset)
│   └── requirements.txt (Dependencies)
│
└── frontend/
    ├── index.html       (Dashboard UI)
    ├── app.js           (Logic & Charts)
    └── styles.css       (Visual Styling)
```

## Setup Instructions

### Backend
1. Navigate to the `backend/` directory.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the Flask server:
   ```bash
   python app.py
   ```
   The API will be available at `http://127.0.0.1:5000`.

### Frontend
1. Open `frontend/index.html` in your browser.

## Backend Responsibilities
- **Data Loading**: Loads Uber trip dataset via Pandas.
- **Preprocessing**: Performs data cleaning and feature extraction (Hour, Weekday, Month).
- **REST APIs**: Exposes insights for frontend visualization.

## Frontend Features
- **Interactive Dashboards**: Bar charts powered by Chart.js.
- **Dynamic Fetching**: Uses Fetch API to retrieve insights from the backend.
