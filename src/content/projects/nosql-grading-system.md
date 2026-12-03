---
order: 2
featured: false
category: selected
title: "NoSQL Assignment Grading System"
shortTitle: "NoSQL Grading System"
seoDescription: "Case study on a containerized NoSQL automated grading service built with FastAPI, MongoDB, Redis, and Docker for 40+ students at SAMK."
context: "Teaching Assistant Role — SAMK"
collaboration: "Individual engineering (course infrastructure)"
outcomeHighlight: "Automated, reproducible grading for 40+ students"
summary: "Built during my teaching assistant role at SAMK using Docker, FastAPI, MongoDB, and Redis to automate NoSQL coursework grading for 40+ students with per-student authentication, Redis request locking, and deterministic database resets."
stack:
  - "Python"
  - "FastAPI"
  - "MongoDB"
  - "Redis"
  - "Docker"
diagramId: "grading-system"
evidenceLinks: []
---

## Problem

Evaluating practical database assignments manually across dozens of students is slow and error-prone, especially when student queries mutate state, create indexes, or modify collections. In a shared grading environment, concurrent submissions or leftover documents from a previous run can corrupt test outcomes and produce inconsistent feedback for identical solutions.

## My Contribution

During my teaching assistant role at Satakunta University of Applied Sciences (SAMK), I designed and built the automated grading backend used to evaluate NoSQL coursework. I structured the API, authentication checks, concurrency control, state-reset lifecycle, and containerized deployment so students could submit work against a consistent evaluation harness.

## System & Technical Approach

The system is packaged with **Docker** around **FastAPI**, **MongoDB**, and **Redis**, with three core design choices focused on isolated and reproducible execution:

- **Per-student authentication:** Each grading request is authenticated at the **FastAPI** boundary using per-student credentials, ensuring submissions are attributed accurately and preventing unauthorized access to grading endpoints.
- **Request locking with Redis:** Because database grading exercises execute stateful read/write operations against target collections, concurrent runs could interfere with one another or overload constrained host resources. **Redis** coordinates request locking so active evaluations execute in controlled, serialized isolation rather than racing against shared database state.
- **Deterministic database resets:** Before evaluating a submission, the runner resets the **MongoDB** state to a known fixture baseline and tears down residual mutations afterward. Every submission is judged against the exact same starting documents and schema assumptions, making results reproducible across retries.

### Institutional Deployment Constraints

The service was designed to run within university infrastructure boundaries: compute and network exposure had to remain self-contained in Docker containers without relying on external cloud services, and student identifiers, credentials, and submission payloads were kept strictly internal to the course environment.

## What Was Demonstrated & Measured

- **Course adoption:** Supported automated NoSQL assignment grading for **40+ students** at SAMK.
- **Operational reliability:** Prevented cross-submission state contamination through the combination of per-student authentication, Redis-backed request locking, and automated MongoDB fixture resets.
