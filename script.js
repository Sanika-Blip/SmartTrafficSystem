const API = "http://localhost:5000/api";

async function submitData() {
  const data = {
    vehicleId: document.getElementById("vehicleId").value,
    speed: document.getElementById("speed").value,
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
}

async function loadData() {
  const res = await fetch(`${API}/violations`);
  const data = await res.json();

  document.getElementById("data").innerText =
    JSON.stringify(data, null, 2);
}