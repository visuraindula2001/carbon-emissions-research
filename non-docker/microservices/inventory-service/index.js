const express = require("express");
const cpuWork = require("../cpuWork");

const app = express();
app.use(express.json());

app.post("/inventory", (req, res) => {
  // Step 3: inventory (100k)
  cpuWork(100000);

  res.json({ status: "INVENTORY_UPDATED" });
});

app.listen(4002, () => {
  console.log("Inventory Service running on port 4002");
});
