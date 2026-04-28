require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// ===== Rule Engine (same logic as your Java) =====
function isViolation(event) {
  return event.speed > 80 && !event.isEmergencyVehicle;
}

function calculateFine(speed) {
  if (speed > 120) return 5000;
  if (speed > 100) return 2000;
  return 1000;
}

// ===== API: Create Violation =====
app.post("/api/violation", async (req, res) => {
  try {
    const { vehicleId, speed, zone, isEmergencyVehicle } = req.body;

    if (!vehicleId || !speed || !zone) {
      return res.status(400).json({ message: "All fields required" });
    }

    const event = {
      vehicleId,
      speed: Number(speed),
      zone,
      isEmergencyVehicle: Boolean(isEmergencyVehicle),
      timestamp: Date.now(),
    };

    if (!isViolation(event)) {
      return res.json({ message: "No violation detected" });
    }

    const fine = calculateFine(event.speed);

    await db.execute(
      "INSERT INTO violations (vehicle_id, speed, zone, fine, timestamp) VALUES (?, ?, ?, ?, ?)",
      [event.vehicleId, event.speed, event.zone, fine, event.timestamp]
    );

    res.json({
      message: "Violation recorded",
      data: { ...event, fine },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===== API: Get All Violations =====
app.get("/api/violations", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM violations ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching data" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);