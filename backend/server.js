const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./db");
const Traffic = require("./models/Traffic");

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   GET all violations
========================= */
app.get("/api/violations", async (req, res) => {
  try {
    const data = await Traffic.find();
    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching data" });
  }
});

/* =========================
   POST violation
========================= */
app.post("/api/violation", async (req, res) => {
  try {
    const { vehicleId, speed, zone, isEmergencyVehicle } = req.body;

    if (speed > 80 && !isEmergencyVehicle) {

      let fine = 1000;
      if (speed > 120) fine = 5000;
      else if (speed > 100) fine = 2000;

      const record = new Traffic({
        vehicleId,
        speed,
        zone,
        fine,
        timestamp: Date.now()
      });

      await record.save();

      res.json({
        message: "Violation recorded",
        data: record
      });

    } else {
      res.json({ message: "No violation detected" });
    }

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error processing data" });
  }
});

/* ========================= */
app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);