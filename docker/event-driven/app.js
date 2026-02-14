const express = require("express");
const EventEmitter = require("events");
const cpuWork = require("./cpuWork");

const app = express();
app.use(express.json());

const bus = new EventEmitter();

const WORK_UNITS = 300000; // same total as monolith
const STEP_UNITS = WORK_UNITS / 3; // 100k each step

// ---- Event Handlers (Consumers) ----

// Step 1: Validate order
bus.on("order_received", (ctx) => {
  cpuWork(STEP_UNITS);

  // emit next event
  bus.emit("order_validated", ctx);
});

// Step 2: Payment
bus.on("order_validated", (ctx) => {
  cpuWork(STEP_UNITS);

  // emit next event
  bus.emit("payment_completed", ctx);
});

// Step 3: Inventory
bus.on("payment_completed", (ctx) => {
  cpuWork(STEP_UNITS);

  // final event
  bus.emit("inventory_updated", ctx);
});

// ---- API Endpoint ----
app.post("/order", (req, res) => {
  // Context object for event chain
  const ctx = { requestId: Date.now() };

  // When the final event happens, respond
  const onDone = (finalCtx) => {
    // Remove listener to avoid memory leak
    bus.removeListener("inventory_updated", onDone);

    res.json({
      status: "ORDER_COMPLETED",
      architecture: "EVENT_DRIVEN"
    });
  };

  bus.on("inventory_updated", onDone);

  // start event chain
  bus.emit("order_received", ctx);
});

app.listen(3001, () => {
  console.log("Event-driven app running on port 3001");
});
