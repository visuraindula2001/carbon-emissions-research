const express = require("express");
const axios = require("axios");
const cpuWork = require("./cpuWork");

const app = express();
app.use(express.json());

app.post("/pay", async (req, res) => {
  // Step 2: payment (100k)
  cpuWork(100000);

  // Call Inventory Service
  await axios.post("http://inventory-service:4002/inventory");


  res.json({ status: "PAYMENT_COMPLETED" });
});

app.listen(4001, () => {
  console.log("Payment Service running on port 4001");
});
