# -----------------------------
# Uber Data Analysis Backend
# Flask REST API
# -----------------------------

from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Allow frontend to access backend

# -----------------------------
# Load Dataset
# -----------------------------

df = pd.read_csv("uber_trips.csv")

# Convert datetime column
df['START_DATE*'] = pd.to_datetime(df['START_DATE*'], errors='coerce')
df.dropna(subset=['START_DATE*'], inplace=True)

# Feature engineering
df['Hour'] = df['START_DATE*'].dt.hour
df['Weekday'] = df['START_DATE*'].dt.day_name()
df['Month'] = df['START_DATE*'].dt.month

df['PURPOSE*'].fillna("Unknown", inplace=True)

# -----------------------------
# API Routes
# -----------------------------

@app.route("/")
def home():
    return jsonify({"message": "Uber Data Analysis API is running"})

# Trips by hour
@app.route("/trips/hour")
def trips_by_hour():
    data = df['Hour'].value_counts().sort_index()
    return jsonify(data.to_dict())

# Trips by weekday
@app.route("/trips/weekday")
def trips_by_weekday():
    order = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
    data = df['Weekday'].value_counts().reindex(order)
    return jsonify(data.fillna(0).to_dict())

# Trips by purpose
@app.route("/trips/purpose")
def trips_by_purpose():
    data = df['PURPOSE*'].value_counts()
    return jsonify(data.to_dict())

# Average miles
@app.route("/trips/avg-distance")
def avg_distance():
    return jsonify({
        "average_miles": round(df['MILES*'].mean(), 2)
    })

# Data Preview
@app.route("/trips/preview")
def data_preview():
    # Return first 10 rows as a list of dicts
    preview = df.head(10).copy()
    preview['START_DATE*'] = preview['START_DATE*'].dt.strftime('%Y-%m-%d %H:%M')
    return jsonify(preview.to_dict(orient='records'))

# -----------------------------
# Run Server
# -----------------------------

if __name__ == "__main__":
    app.run(debug=True)
