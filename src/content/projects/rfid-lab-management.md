---
order: 2
featured: false
category: selected
title: "RFID Lab Management Platform"
shortTitle: "RFID Lab Management Platform"
seoDescription: "Case study: an RFID-based laboratory asset management platform for RoboAI Academy, combining a live tag-tracking demonstrator with a modernized label printing and registration application."
context: "RoboAI Academy"
status: "Delivered"
summary: "Developed an RFID-based asset management platform for RoboAI Academy, combining live tag tracking, inventory management, and a session-based label registration system. Delivered a functional tracking demonstrator and a printing application used to label 100+ laboratory items."
tags:
  - "Python"
  - "Django"
  - "MariaDB"
  - "React"
  - "TypeScript"
  - "RFID"
stack:
  - "Python"
  - "Django"
  - "REST APIs"
  - "MariaDB"
  - "React"
  - "TypeScript"
  - "Linux"
  - "Gunicorn"
  - "systemd"
  - "RFID"
showSummaryInHeader: false
facts:
  - label: "Timeline"
    value: "October 2025 – March 2026 · RoboAI Academy"
  - label: "Role"
    value: "Backend Developer"
  - label: "Team"
    value: "Two-person team"
  - label: "Customer"
    value: "RoboAI Laboratory"
  - label: "Collaborator"
    value: "Le Viet Lan Chi"
phases:
  - name: "RFID-2 — Tracking System"
    period: "October–December 2025"
    status: "Functional prototype"
  - name: "RFID-1 — Printer Modernization"
    period: "January–March 2026"
    status: "Shipped"
# Repository links are hidden (verified: false) until the repositories are checked for
# ownership and credentials and publication is approved.
evidenceLinks:
  - label: "GitHub — RFID-1 (label printing & registration)"
    url: "https://github.com/ducanhnguyen05/RFID-1"
    verified: false
  - label: "GitHub — RFID-2 (tracking system)"
    url: "https://github.com/ducanhnguyen05/RFID-2"
    verified: false
---

## Overview

An RFID-based laboratory asset management solution developed across two projects: a live tracking demonstrator and the modernization of an existing RFID label printing and item registration application.

<div data-embed="project-phases"></div>

## Problem & context

The RoboAI laboratory lacked a structured inventory management system. Equipment and components were stored in labeled boxes, but their contents, ownership and movement were not consistently documented. The goal was to connect physical laboratory assets with digital records using RFID technology, improving inventory visibility and simplifying item registration.

## My responsibilities

Working in a two-person team, I contributed to system architecture, database design and feature planning. My primary responsibilities included backend development, REST API implementation, MariaDB database creation, RFID data processing, frontend integration and deployment. My teammate focused on frontend development, while we jointly refined the user experience based on feedback from laboratory staff.

## Solution & implementation

### RFID-2 — Live asset tracking

Developed a Django backend that receives RFID detections from an Impinj Speedway R420 reader through HTTP POST requests. The system processes EPC identifiers, signal strength, antenna information and timestamps, storing detection events in MariaDB. The backend APIs support a React and TypeScript dashboard with live tag activity, item search, movement history and reader monitoring.

<div data-embed="rfid-tracking-architecture"></div>

<div data-embed="rfid-tracking-screenshots"></div>

### RFID-1 — Label printing and registration

Modernized the existing RFID printing application with a controlled, session-based registration workflow. Our team introduced a component-based React interface with bilingual support, improved label printing and clearer workflow states.

<div data-embed="rfid-printer-comparison"></div>

<div data-embed="rfid-registration-workflow"></div>

<div data-embed="rfid-printing-demo"></div>

## Engineering challenges

- **Synchronizing physical events with software state:** Implemented a session-based backend that reserves a barcode, waits for printing confirmation and captures a new EPC before permitting the final database save. This reduces the risk of associating an item with an outdated or incorrect RFID reading.
- **Deployment and service reliability:** Configured Gunicorn and systemd services for automatic startup and restart on an Ubuntu VM. Resolved static-file serving and Node.js environment issues encountered when transitioning from manual development startup to managed services.

## Results & impact

- **100+ items labeled**
- **Four RFID antennas** connected to one reader
- **Printing application shipped** and used by lab staff
- **Tracking system demonstrated** with live detection and movement history

The tracking system was demonstrated using physical RFID-tagged items in the laboratory. The modernized printing application was delivered for operational use, accompanied by English and Finnish user guides to support independent operation by laboratory staff.

## Future improvements

Beyond the original project scope, I see potential to extend the platform with natural-language inventory search through database tool calling and RAG-based retrieval of equipment documentation, helping laboratory users find both assets and relevant instructions more easily.
