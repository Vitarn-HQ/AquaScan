from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uvicorn
import random

app = FastAPI(title="AquaScan API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Sensor(BaseModel):
    id: int
    name: str
    location: str
    depth: float
    coverage_area: float
    battery_level: float
    status: str
    last_reading: str

class Detection(BaseModel):
    id: int
    location: str
    x: float
    y: float
    plastic_type: str
    estimated_weight: float
    severity: str
    depth: float
    timestamp: str

# Sample sensor data
sensors_db = [
    Sensor(
        id=1,
        name="Sensor Alpha",
        location="Pacific Ocean - Zone A",
        depth=25.0,
        coverage_area=15.0,
        battery_level=87,
        status="active",
        last_reading=datetime.now().isoformat()
    ),
    Sensor(
        id=2,
        name="Sensor Beta",
        location="Atlantic Ocean - Zone B",
        depth=45.0,
        coverage_area=20.0,
        battery_level=92,
        status="active",
        last_reading=datetime.now().isoformat()
    ),
    Sensor(
        id=3,
        name="Sensor Gamma",
        location="Indian Ocean - Zone C",
        depth=60.0,
        coverage_area=18.0,
        battery_level=78,
        status="warning",
        last_reading=datetime.now().isoformat()
    ),
    Sensor(
        id=4,
        name="Sensor Delta",
        location="Mediterranean - Zone D",
        depth=15.0,
        coverage_area=12.0,
        battery_level=95,
        status="active",
        last_reading=datetime.now().isoformat()
    ),
]

# Sample detection data
detections_db = [
    Detection(
        id=1,
        location="Pacific Ocean - Zone A",
        x=35,
        y=40,
        plastic_type="Microplastics",
        estimated_weight=450,
        severity="high",
        depth=25.0,
        timestamp=datetime.now().isoformat()
    ),
    Detection(
        id=2,
        location="Atlantic Ocean - Zone B",
        x=55,
        y=30,
        plastic_type="Bottles",
        estimated_weight=280,
        severity="medium",
        depth=45.0,
        timestamp=datetime.now().isoformat()
    ),
    Detection(
        id=3,
        location="Indian Ocean - Zone C",
        x=70,
        y=60,
        plastic_type="Bags",
        estimated_weight=180,
        severity="low",
        depth=60.0,
        timestamp=datetime.now().isoformat()
    ),
    Detection(
        id=4,
        location="Mediterranean - Zone D",
        x=25,
        y=55,
        plastic_type="Fishing Gear",
        estimated_weight=520,
        severity="high",
        depth=15.0,
        timestamp=datetime.now().isoformat()
    ),
    Detection(
        id=5,
        location="Pacific Ocean - Zone A",
        x=40,
        y=45,
        plastic_type="Microplastics",
        estimated_weight=320,
        severity="medium",
        depth=30.0,
        timestamp=datetime.now().isoformat()
    ),
]

@app.get("/")
async def root():
    return {"message": "AquaScan API - Underwater Plastic Detection System"}

@app.get("/api/sensors", response_model=List[Sensor])
async def get_sensors():
    # Simulate battery drain
    for sensor in sensors_db:
        sensor.battery_level = max(0, sensor.battery_level - random.uniform(0, 0.1))
        sensor.last_reading = datetime.now().isoformat()
    return sensors_db

@app.get("/api/sensors/{sensor_id}", response_model=Sensor)
async def get_sensor(sensor_id: int):
    sensor = next((s for s in sensors_db if s.id == sensor_id), None)
    if not sensor:
        raise HTTPException(status_code=404, detail="Sensor not found")
    return sensor

@app.get("/api/detections", response_model=List[Detection])
async def get_detections():
    # Simulate new detections
    if random.random() > 0.7:
        new_detection = Detection(
            id=len(detections_db) + 1,
            location=random.choice(["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Mediterranean"]),
            x=random.uniform(10, 90),
            y=random.uniform(10, 90),
            plastic_type=random.choice(["Microplastics", "Bottles", "Bags", "Fishing Gear"]),
            estimated_weight=random.uniform(100, 600),
            severity=random.choice(["low", "medium", "high"]),
            depth=random.uniform(10, 100),
            timestamp=datetime.now().isoformat()
        )
        detections_db.insert(0, new_detection)
        if len(detections_db) > 20:
            detections_db.pop()
    return detections_db

@app.get("/api/detections/location/{location}", response_model=List[Detection])
async def get_detections_by_location(location: str):
    return [d for d in detections_db if location.lower() in d.location.lower()]

@app.get("/api/stats/summary")
async def get_stats_summary():
    total_plastic = sum(d.estimated_weight for d in detections_db)
    area_covered = sum(s.coverage_area for s in sensors_db)
    active_sensors = len([s for s in sensors_db if s.status == "active"])
    
    return {
        "total_plastic_kg": total_plastic,
        "area_covered_km2": area_covered,
        "active_sensors": active_sensors,
        "total_detections": len(detections_db),
        "cleanup_rate": (total_plastic / area_covered * 100) if area_covered > 0 else 0
    }

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "sensors_count": len(sensors_db),
        "active_sensors": len([s for s in sensors_db if s.status == "active"]),
        "detections_count": len(detections_db)
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8003)
