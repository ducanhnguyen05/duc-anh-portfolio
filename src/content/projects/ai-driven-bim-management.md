---
order: 3
featured: false
category: selected
title: "BIM Intelligence Platform"
shortTitle: "BIM Intelligence Platform"
seoDescription: "Case study: an open-source BIM platform connecting interactive IFC building models with construction tasks, material logistics and a locally hosted, permission-aware AI assistant."
context: "Independent continuation of a RoboAI Academy project"
status: "In progress"
summary: "Building a full-stack construction management platform connecting interactive 3D building models with task management, material logistics and a locally hosted AI assistant. Integrates permission-aware LLM tool calling, database-grounded answers and natural-language interaction with IFC models."
tags:
  - "LLM Tool Calling"
  - "LLM Evaluation"
  - "vLLM"
  - "AI Security & RBAC"
  - "CI/CD"
stack:
  - "Python"
  - "Django REST Framework"
  - "PostgreSQL"
  - "TypeScript"
  - "Vite"
  - "That Open Components + Fragments"
  - "ifc-lite (comparison adapter)"
  - "Web-IFC"
  - "IfcOpenShell"
  - "WebAssembly"
  - "Qwen3.5-9B"
  - "vLLM"
  - "Docker Compose"
  - "Nginx"
  - "GitHub Actions"
  - "Pytest"
  - "Playwright"
stackGroups:
  - label: "Backend & data"
    items: ["Python", "Django REST Framework", "PostgreSQL", "IfcOpenShell"]
  - label: "Viewer"
    items: ["TypeScript", "Vite", "That Open Components + Fragments", "Web-IFC", "WebAssembly", "ifc-lite (comparison adapter)"]
  - label: "AI"
    items: ["Qwen3.5-9B", "vLLM"]
  - label: "DevOps & testing"
    items: ["Docker Compose", "Nginx", "GitHub Actions", "Pytest", "Playwright"]
showSummaryInHeader: false
facts:
  - label: "Context"
    value: "Independent continuation of a RoboAI Academy project"
  - label: "Origin"
    value: "Team feasibility study · 2025"
  - label: "Releases"
    value: "v0.4.0 tagged · v0.5.0 (CP2) on a development branch"
  - label: "Evidence as of"
    value: "4 December 2026"
evidenceLinks:
  - label: "GitHub — source code"
    url: "https://github.com/ducanhnguyen05/bim-intelligence-platform"
  - label: "GitHub Actions — CI run"
    url: "https://github.com/ducanhnguyen05/bim-intelligence-platform/actions/runs/47404837520"
---

## Overview

An open-source Building Information Modeling (BIM) platform connecting 3D building information with construction management, material logistics and an integrated AI assistant.

Originally initiated as a team feasibility study at RoboAI Academy, I independently continued the project to explore how BIM data could support practical construction workflows and reliable AI-assisted decision-making.

## Problem & context

Building models, construction tasks, material records and project documentation are often managed separately. This makes it difficult to connect operational information with the physical building elements it concerns.

I wanted to explore how these workflows could be connected within one platform, where users could inspect building information, manage construction activities and retrieve relevant project data through natural-language questions.

## Project evolution

The project originated from a team feasibility study at RoboAI Academy in 2025, exploring how BIM could support construction management, logistics and AI-assisted workflows. Our initial prototype demonstrated browser-based IFC visualization and early operational interfaces.

In December 2026, I independently continued the concept in a new codebase, focusing on a more maintainable architecture, reliable data ingestion, measurable performance, role-based workflows and practical AI integration.

<div data-embed="bim-evolution"></div>

## My responsibilities

I defined the product requirements, evaluated technical alternatives, designed system workflows and directed the independent redevelopment using AI-assisted coding tools, iterative testing and code review.

The development process follows incremental milestones, with architectural decisions, implementation checkpoints, regression testing and release verification documented throughout the project.

<div data-embed="bim-milestones"></div>

## Solution & implementation

### 01 — IFC viewer and performance engineering

Compared That Open Components + Fragments and ifc-lite across ten IFC models ranging from 0.4 to 73 MB, evaluating loading performance, memory consumption, rendering efficiency and property extraction against IfcOpenShell.

Selected That Open for its large-model performance and geometry batching. In the 73 MB benchmark, the implemented adapter achieved approximately 59% lower loading time, 74% lower reported browser memory and 99% fewer draw calls compared with the ifc-lite implementation.

<div data-embed="bim-benchmark"></div>

The platform supports local IFC processing, interactive element selection, spatial hierarchy navigation and property inspection. Authenticated users can also upload and manage versioned building models.

<div data-embed="bim-viewer"></div>

### 02 — Backend architecture and data engineering

Built a Django and PostgreSQL backend with a separate IFC ingestion worker, validated file imports, model versioning and stable building-element references.

The architecture separates browser visualization from persistent project data, allowing construction tasks and material records to remain linked to building elements while accounting for model revisions and identity changes.

<div data-embed="bim-architecture"></div>

<div data-embed="bim-import-preview"></div>

### 03 — Construction management and logistics

Developed role-specific workflows connecting project owners, managers, workers and logistics personnel.

Managers can create tasks directly from 3D building elements, assign workers and monitor progress. Logistics workflows support material requirements, approval, stock reservation, delivery receipt and inventory movements.

<div data-embed="bim-construction"></div>

Material readiness is calculated from operational records rather than estimated by the language model, allowing workers and managers to understand which tasks are ready or at risk.

<div data-embed="bim-logistics"></div>

### 04 — Local AI assistant

Integrated Qwen3.5-9B using vLLM as a locally served language model, with a bounded tool-calling architecture connecting the assistant to existing backend services.

The assistant uses nine typed retrieval tools to access authorized building elements, tasks, materials and delivery information. Responses include database-backed references, enabling users to inspect supporting records and highlight or isolate relevant elements in the 3D viewer.

<div data-embed="bim-ai-assistant"></div>

Rather than allowing unrestricted SQL generation, the model requests predefined tools while deterministic backend services enforce permissions, validate arguments and calculate business information. Viewer actions require user interaction; operational records are read-only at this checkpoint.

<div data-embed="bim-ai-permissions"></div>

## Engineering challenges

- **Data integrity across model versions:** Implemented stable building-element references and version-aware validation to reduce the risk of construction tasks being silently associated with incorrect or removed geometry.
- **Authorization and transactional reliability:** Applied role-scoped backend services, transaction locking, idempotent operations and audited inventory movements to address unauthorized access, concurrent updates and inconsistent stock records.
- **Reliable LLM tool calling:** Initial experiments revealed hallucinated records, malformed tool arguments and non-terminating tool sequences. Introduced structured schemas, deterministic validation, bounded execution, server-side filtering and forced termination to improve reliability.
- **AI evaluation and reproducibility:** Developed separate deterministic software tests and real-model evaluation workflows, using synthetic project data, versioned prompts and evaluation cases to investigate factual correctness, grounding, authorization and response latency.

## AI evaluation

Real-model evaluation runs separately from the automated software tests in CI. The results below come from the selected development run at checkpoint CP2, using synthetic project data.

<div data-embed="bim-evaluation"></div>

## Results & current status

- **10 IFC models benchmarked** (0.4–73 MB)
- **1,158 passing automated tests** across distinct CP2 suites: 1,072 backend, 46 viewer unit, 4 comparator and 36 browser end-to-end. One browser test is skipped and three backend tests are deselected in CI.
- **9 typed read-only AI retrieval tools**
- **6.1 s median local-model response latency** in the selected CP2 development run

The construction and logistics platform is released as the v0.4.0 Git tag, with Docker Compose deployment verified through GitHub Actions. The AI assistant is implemented on the published v0.5.0 development branch, with locally demonstrated workflows and ongoing evaluation.

Future development focuses on human-confirmed AI operations, held-out model evaluation, document retrieval and public deployment.
