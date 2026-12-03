---
order: 1
featured: true
category: selected
title: "Smart Production Challenge — Industrial ML & Monitoring"
shortTitle: "Smart Production Challenge"
seoDescription: "Case study on a first-place real-time steam-engine monitoring and Dockerized HTTP ML inference pipeline built with Beckhoff PLC, MQTT, and Node-RED at PXL (Feb 2025)."
context: "BIP Challenge at PXL University of Applied Sciences and Arts"
timeline: "February 2025"
collaboration: "Team project (1st place)"
outcomeHighlight: "1st place at PXL BIP Challenge · 67% measured OEE on live steam-engine pipeline"
summary: "Our team built a real-time steam-engine monitoring pipeline connecting physical sensors, a Beckhoff PLC, MQTT messaging, and a Node-RED dashboard, while integrating a Dockerized machine learning model over HTTP that published JSON predictions back to MQTT."
stack:
  - "Beckhoff PLC"
  - "MQTT"
  - "Node-RED"
  - "Docker"
  - "HTTP / JSON ML Inference"
diagramId: "smart-production"
evidenceLinks: []
---

## Problem

Industrial equipment monitoring often stops at raw telemetry visualization: operators can watch live signals, but integrating machine learning inference directly into operational control-room views introduces protocol mismatches between industrial field hardware and modern containerized ML runtimes. During the Blended Intensive Programme (BIP) Smart Production Challenge at PXL in February 2025, the objective was to connect a physical steam-engine setup to a live monitoring pipeline and close the loop with automated model predictions without disrupting telemetry flow.

## Team Contribution & Scope

Working as part of an interdisciplinary challenge team, we designed and integrated the end-to-end data path from PLC acquisition through live visualization and containerized inference. Rather than coupling model execution directly inside industrial control logic, the team separated real-time telemetry transport from model serving so the dashboard and messaging layer remained responsive while predictions were requested and returned asynchronously as structured JSON.

## System & Technical Approach

The architecture separates continuous equipment telemetry from model inference into two explicit paths:

- **Main telemetry path:** Physical sensors on the steam engine feed signals into a **Beckhoff PLC**, which publishes operational readings to **MQTT**. A **Node-RED dashboard** subscribes to the telemetry stream to display live operating state and compute operational indicators.
- **HTTP inference path:** To run machine learning inference without embedding Python/ML dependencies into the PLC or dashboard runtime, the team packaged the model inside a **Docker** container exposing an **HTTP** endpoint. Inference requests are sent over HTTP to the containerized model, and the resulting prediction payload is returned to **MQTT** formatted as **JSON**, making predictions available alongside live telemetry on the Node-RED dashboard.

Keeping inference behind a stateless HTTP boundary inside Docker allowed model updates and container restarts to occur independently of PLC acquisition and MQTT message routing.

## What Was Demonstrated & Measured

- **Competition result:** Awarded **first place** at the BIP Smart Production Challenge at PXL (February 2025).
- **Live end-to-end integration:** Demonstrated continuous sensor-to-PLC-to-MQTT telemetry into Node-RED alongside live round-trip HTTP calls to the Dockerized ML service returning JSON prediction messages to MQTT.
- **Measured OEE:** The monitoring pipeline reported a **67% measured Overall Equipment Effectiveness (OEE)** during operation. *(Note: 67% reflects measured OEE from the monitoring setup; no separate ML model accuracy score, baseline comparison, or percentage uplift was recorded.)*
