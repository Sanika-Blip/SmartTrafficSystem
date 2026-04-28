const API = "https://smarttrafficsystem-zczj.onrender.com/api";

// =======================
// Submit Data
// =======================
async function submitData() {
try {
const data = {
vehicleId: document.getElementById("vehicleId").value,
speed: Number(document.getElementById("speed").value),
zone: document.getElementById("zone").value,
isEmergencyVehicle: document.getElementById("emergency").checked,
};


const res = await fetch(`${API}/violation`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});

const result = await res.json();

document.getElementById("output").innerText =
  JSON.stringify(result, null, 2);


} catch (error) {
document.getElementById("output").innerText =
"❌ Error submitting data";
console.error(error);
}
}

// =======================
// Load Data
// =======================
async function loadData() {
try {
const res = await fetch(`${API}/violations`);
const data = await res.json();

```
document.getElementById("data").innerText =
  JSON.stringify(data, null, 2);
```

} catch (error) {
document.getElementById("data").innerText =
"❌ Error loading data";
console.error(error);
}
}
