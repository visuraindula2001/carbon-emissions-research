const express = require("express");
const axios = require("axios");
const cpuWork = require("./cpuWork");

const app = express();
app.use(express.json());

app.post("/order", async (req, res) => {
  // Step 1: validate order (100k)
  cpuWork(100000);

  // Call Payment Service
  await axios.post("http://payment-service:4001/pay");


  res.json({
    status: "ORDER_COMPLETED",
    architecture: "MICROSERVICES"
  });
});

app.listen(4000, () => {
  console.log("Order Service running on port 4000");
});
