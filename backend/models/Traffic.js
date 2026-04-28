const mongoose = require("mongoose");

const trafficSchema = new mongoose.Schema({
  vehicleId: String,
  speed: Number,
  zone: String,
  fine: Number,
  timestamp: Number
});

module.exports = mongoose.model("Traffic", trafficSchema);