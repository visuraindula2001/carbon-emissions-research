# Carbon Emissions Analysis Across Software Architectures

This repository contains the complete experimental setup used to evaluate energy consumption and carbon emissions across different software architectures and deployment environments.

Architectures studied:

- Monolithic architecture
- Microservices architecture
- Event-driven architecture

Deployment environments:

- Docker
- Non-Docker

Workload levels:

- Low
- Medium
- High

Hardware-level measurements are collected using HWiNFO64 while workloads are generated using k6 load testing.

This repository serves as the experimental artifact for the research study and enables full reproduction of results.

---

# Research Objective

The objective of this study is to evaluate how software architectural style and containerization influence energy consumption and carbon emissions under controlled workloads.

---

# System Requirements

- Node.js (v18 or later)
- Docker Desktop installed and running
- k6 load testing tool installed
- HWiNFO64 installed
- Python or Google Colab for analysis
- Stable hardware environment

---

# Port Mapping

| Architecture | Endpoint |
|-------------|---------|
| Monolith | http://localhost:3000/order |
| Event-driven | http://localhost:3001/order |
| Microservices | http://localhost:4000/order |

---

# Experiment Timing Procedure

Each experimental run must follow this sequence:

1. Start HWiNFO logging
2. Wait 10 seconds (baseline idle)
3. Run workload for 20 seconds
4. Wait 10 seconds (post workload idle)
5. Stop HWiNFO logging
6. Wait 20 seconds (cool-down period)
7. Repeat for 10 iterations

---

# HWiNFO Setup

1. Open HWiNFO64
2. Launch Sensors-only mode
3. Open Settings → Logging

Configure:

- Log format: CSV
- Polling interval: 1000 ms (1 second)

Enable sensors:

- Total CPU Usage [%]
- CPU Package Power [W]
- Physical Memory Used [MB]

Save logs under:

logs/hwinfo/<architecture>/<deployment>/<load>/

Start logging before workload execution.

---

# Running Systems

## Non-Docker — Monolith

cd non-docker/monolith  
npm install  
node app.js  

Endpoint:

http://localhost:3000/order

---

## Non-Docker — Event-driven

cd non-docker/event-driven  
npm install  
node app.js  

Endpoint:

http://localhost:3001/order

---

## Non-Docker — Microservices

Start services in order:

inventory-service  
payment-service  
order-service  

Endpoint:

http://localhost:4000/order

---

## Docker — Monolith

cd docker/monolith  
docker build -t monolith-app .  
docker run -p 3000:3000 monolith-app  

---

## Docker — Event-driven

cd docker/event-driven  
docker build -t event-driven-app .  
docker run -p 3001:3001 event-driven-app  

---

## Docker — Microservices

cd docker/microservices  
docker compose up --build  

Endpoint:

http://localhost:4000/order

---

# Running Load Tests (k6)

Scripts located in:

k6/

## Using explicit TARGET_URL (recommended)

Low load:

TARGET_URL=http://localhost:3000/order k6 run k6/low.js

Medium load:

TARGET_URL=http://localhost:3000/order k6 run k6/medium.js

High load:

TARGET_URL=http://localhost:3000/order k6 run k6/high.js

Change port depending on architecture:

Monolith → 3000  
Event-driven → 3001  
Microservices → 4000  

Example:

TARGET_URL=http://localhost:4000/order k6 run k6/low.js

---

## Running without environment variable

k6 run k6/low.js  
k6 run k6/medium.js  
k6 run k6/high.js  

---

# Data Collection Procedure

For each configuration:

1. Start server
2. Start HWiNFO logging
3. Run k6 test
4. Stop logging
5. Save CSV file
6. Repeat 10 times

Rename logs:

run_01.csv  
run_02.csv  
...  
run_10.csv  

These files form the raw experimental dataset.

---

# What Generates Measurement Data

| Component | Role |
|----------|------|
| Node services | Execute workload |
| cpuWork.js | Simulated CPU activity |
| k6 scripts | Generate load |
| HWiNFO | Power measurement |
| CSV logs | Raw data |

Only HWiNFO provides energy measurements.

---

# Carbon Calculation Pipeline

Open:

carbon_analysis.ipynb

Pipeline performs:

- Idle removal
- Active window extraction
- Energy calculation
- Carbon conversion
- Aggregation
- Graph generation

---

# Folder Structure

non-docker/  
docker/  
k6/  
logs/  
analysis/  

---

# Step-by-Step Example Run (Monolith Non-Docker Low)

1. Start server
2. Start HWiNFO logging
3. Run:

TARGET_URL=http://localhost:3000/order k6 run k6/low.js

4. Wait until test completes
5. Stop logging
6. Save CSV
7. Repeat 10 times

---

# Reproducibility Checklist

- Close all background applications
- Maintain consistent environment
- Follow timing strictly
- Allow cool-down
- Use identical scripts
- Do not modify hardware settings

---

# Threats to Validity

- Hardware variability
- Background process interference
- Sensor precision limitations
- Environmental temperature changes
- Carbon factor assumptions

---

# Limitations

- Results depend on system configuration
- Measurements reflect local hardware conditions
- External noise cannot be fully eliminated

---

# Troubleshooting

Server not responding → Check port conflicts  
k6 fails → Verify URL  
Docker issues → Restart Docker  
Missing CSV → Ensure logging started  
High noise → Close background apps  

---

# Expected Results

The experiment produces:

- HWiNFO CSV logs
- Energy consumption metrics
- Carbon emission calculations
- Comparative graphs

---

# Research Context

This artifact supports analysis of environmental impacts of software design choices, focusing on energy efficiency across deployment strategies.

---

# Contact

For questions regarding experiment reproduction, contact the project author.
