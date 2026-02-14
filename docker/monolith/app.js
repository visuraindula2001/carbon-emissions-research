const express = require("express");
const app = express();
app.use(express.json());

// Simulate CPU-heavy work
function cpuWork(units) {
  let sum = 0;
  for (let i = 0; i < units; i++) {
    sum += Math.sqrt(i % 1000);
  }
  return sum;
}

app.post("/order", (req, res) => {
  const workUnits = 300000;

  // Step 1: validate
  cpuWork(workUnits / 3);

  // Step 2: payment
  cpuWork(workUnits / 3);

  // Step 3: inventory
  cpuWork(workUnits / 3);

  res.json({ status: "ORDER_COMPLETED", architecture: "MONOLITH" });
});

app.listen(3000, () => console.log("Monolith running on port 3000"));
