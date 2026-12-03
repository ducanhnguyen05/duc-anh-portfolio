---
order: 3
featured: false
category: selected
title: "RFID Lab Management Platform"
shortTitle: "RFID Lab Management"
seoDescription: "Case study on a full-stack RFID laboratory inventory platform built for RoboAI Academy with Django, MariaDB, React, TypeScript, Linux, and systemd."
context: "RoboAI Academy"
collaboration: "Lab platform engineering"
outcomeHighlight: "100+ tracked lab items across three lab engineers"
summary: "Full-stack laboratory asset management platform built for RoboAI Academy with Django, MariaDB, React, TypeScript, Linux, and systemd—streamlining RFID EPC capture, a print–scan–save tagging workflow, and auditable item activity history."
stack:
  - "Django"
  - "MariaDB"
  - "React"
  - "TypeScript"
  - "Linux"
  - "systemd"
diagramId: "rfid-platform"
evidenceLinks: []
---

## Problem

Shared robotics and engineering laboratories accumulate tools, sensors, and development hardware that move frequently between benches and projects. Manual spreadsheet logs drift out of date quickly when registering new tags or checking equipment in and out requires multi-step manual entry, leaving engineers without reliable visibility into who last handled an item or its current status.

## Contribution & Scope

Built for **RoboAI Academy**, this platform brought tag enrollment, item lookup, and state tracking into a unified web application backed by relational storage and persistent Linux service management. Coverage spanned the **React** and **TypeScript** operator interface, the **Django** REST backend and **MariaDB** schema, and host-level deployment on **Linux** supervised by **systemd**.

## System & Technical Approach

The platform centers on practical laboratory ergonomics so engineers can tag and track hardware without friction:

- **EPC capture:** Each physical asset is associated with an RFID Electronic Product Code (**EPC**). Rather than typing long hexadecimal identifiers by hand, the interface captures scanned tag identifiers directly into structured form fields, eliminating transcription mistakes.
- **Print–scan–save workflow:** Enrolling equipment follows a streamlined **print–scan–save** sequence—generating/printing the physical RFID label, scanning the tag to bind its unique EPC to the item metadata in the **React + TypeScript** UI, and persisting the record through **Django** into **MariaDB** in a single continuous flow.
- **Activity history:** Every registration, status change, and check-in/check-out action appends an auditable event to the item's **activity history**, giving lab staff a chronological trail of custody and usage over time.
- **Linux & systemd operations:** Application processes run on **Linux** under **systemd** unit supervision for automatic startup on boot, structured logging, and predictable restarts in an on-premises lab environment.

## What Was Demonstrated & Measured

- **Active laboratory inventory:** Tracked **100+ items** in **MariaDB** through the EPC print–scan–save workflow.
- **Multi-engineer adoption:** Used in day-to-day laboratory operations across **three lab engineers** at RoboAI Academy with persistent activity history per item.
