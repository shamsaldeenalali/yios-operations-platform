# YIOS — Internal Operations Platform
[![YIOS Operations Tests](https://github.com/shamsaldeenalali/yios-operations-platform/actions/workflows/tests.yml/badge.svg)](https://github.com/shamsaldeenalali/yios-operations-platform/actions/workflows/tests.yml)
**Business Systems Analysis | Role-Based Access Control | Application Support**

A sanitized case study of my work designing and maintaining an internal operations platform for a travel services company. The original system uses WordPress and PHP and serves more than 10 internal users. This repository contains an independent JavaScript simulation of selected access-control and ticketing rules, not production source code.

## Business challenge
Multiple departments needed organized workflows, clearly assigned responsibilities, role-specific dashboards and traceable service requests.

## My contribution
- Gathered operational requirements and translated them into system workflows.
- Designed role-specific dashboards for agents, suppliers, employees and management.
- Implemented and maintained role-based access and audit logging in the internal platform.
- Supported users, investigated issues and validated changes.

## Illustrative architecture

```mermaid
flowchart TD
 A[Agent] --> B[Role-specific interface]
 S[Supplier] --> B
 E[Employee] --> B
 M[Manager] --> B
 B --> C[Application authorization]
 C --> D[Ticket service]
 D --> F[Ticket records]
 D --> G[Audit events]
```

## Repository contents
- [Business and functional requirements](requirements.md)
- [Access-control matrix](role-matrix.md)
- [Acceptance tests](test-cases.md)
- [Local JavaScript simulation](operations.js)
- [Automated tests](operations.test.js)

## Run locally
Node.js 22+ (no external dependencies).

```bash
node --test operations.test.js
```

## Scope and confidentiality
The illustrative permissions and ticket rules are proposed for this public demonstration, not a disclosure of the employer's actual permission configuration. Data is fictional; no company code, customer records or secrets are included. The demo is an in-memory model, not a deployed application, authentication mechanism, production authorization service or tamper-proof audit system.
