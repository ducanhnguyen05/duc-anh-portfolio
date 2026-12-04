---
order: 1
featured: false
category: selected
title: "NoSQL Integration with Moodle CodeRunner"
shortTitle: "NoSQL Integration with Moodle CodeRunner"
seoDescription: "Case study: extending Moodle CodeRunner with a Dockerized FastAPI execution service for automated grading of MongoDB and Redis coursework at SAMK."
context: "Satakunta University of Applied Sciences (SAMK)"
status: "Shipped"
summary: "Extended Moodle CodeRunner to support MongoDB and Redis through a Dockerized execution service, enabling automated grading of NoSQL coursework at SAMK. Built reusable assessment templates and database command handlers, supporting two academic cohorts."
tags:
  - "Python"
  - "FastAPI"
  - "MongoDB"
  - "Redis"
  - "Docker"
stack:
  - "Python"
  - "FastAPI"
  - "MongoDB"
  - "Redis"
  - "Docker"
  - "Linux"
  - "systemd"
  - "Azure"
  - "Moodle CodeRunner"
showSummaryInHeader: false
facts:
  - label: "Timeline"
    value: "May–September 2025 · SAMK"
  - label: "Role"
    value: "Backend Developer"
  - label: "Team"
    value: "Individual project with instructor guidance"
# Source repository link withheld until credential remediation and publication permission.
evidenceLinks: []
---

## Overview

An educational software integration that enables automated execution and grading of MongoDB and Redis assignments within Moodle CodeRunner, developed for SAMK's NoSQL database course.

## Problem & context

The existing CodeRunner setup supported programming and SQL exercises but lacked MongoDB and Redis integration. Students had to submit database commands and outputs for manual assessment, requiring the instructor to review individual submissions. The goal was to automate this workflow while supporting practical, multi-command database exercises.

## My responsibilities

Working with the course instructor, I developed the backend execution service, implemented database command handlers, created reusable CodeRunner templates and coursework exercises, and handled integration testing and deployment configuration.

## Solution & implementation

I built a Dockerized FastAPI service connecting Moodle CodeRunner to MongoDB and Redis through an authenticated HTTP API. The service processes database commands and returns execution results for automated assessment, while systemd manages service startup within the container.

<div data-embed="nosql-architecture"></div>

## Engineering challenges

- **Database command parsing:** Developed Python parsers and execution handlers using PyMongo and the Redis client to translate supported shell-style commands into database operations, including multi-command submissions and selected chained MongoDB queries.
- **Concurrency and database state:** Used Python threading locks to serialize execution within the backend process. After encountering failed submissions that left residual data, I improved error-path cleanup using `try/finally` mechanisms to support consistent database state between attempts.
- **Deployment and network integration:** Developed and tested the service on an Azure Linux VM. Investigated Moodle connectivity failures through HTTP testing, Docker port mappings and systemd configuration, adapting the service to institutional network constraints.
- **Maintainability and reusability:** Created parameterized CodeRunner templates combining instructor-defined setup commands, student answers and verification steps. Later refactored the backend into dedicated routing, parsing, execution and database modules for further testing.

## Results & impact

- **Two supported databases:** MongoDB and Redis
- **Two academic cohorts:** 2025 and 2026

The integration was deployed on university infrastructure and introduced into SAMK's NoSQL coursework, enabling students to receive automated grading feedback directly within Moodle. Future improvements include stronger execution isolation, expanded command validation and automated regression testing.

### From fixed answers to executable assignments

The integration enables students to write complete database commands and receive automated feedback directly within Moodle.

#### Redis assignment

<div data-embed="nosql-redis-comparison"></div>

#### MongoDB assignment

<div data-embed="nosql-mongodb-comparison"></div>

<p class="prose-note">Architectural reference: kulttuuri/databases-in-docker.</p>
