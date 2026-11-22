---
title: k8s SLO Pipeline Demo
summary: "A learning project that runs a FastAPI service, a scheduled data pipeline, and SLO-based monitoring on a local Kubernetes (kind) cluster. Everything runs on a laptop, with no cloud resources."
stack: [Python (FastAPI), PostgreSQL, Docker, Kubernetes (kind), Kustomize, Helm, Prometheus, Grafana, Terraform, GitHub Actions]
role: Solo developer
date: "2026-11"
repo: https://github.com/santinocc/k8s-slo-pipeline-demo
cover: ../../../assets/projects/k8s-grafana-dashboard.png
coverAlt: "Grafana dashboard for the SLO: 100% availability, full error budget, zero burn rate and no alerts firing, with charts of request rate, latency, and API replicas."
coverCaption: "The SLO dashboard when healthy: full availability, full error budget, no alerts."
gallery:
  - image: ../../../assets/projects/k8s-alert-firing.png
    alt: "The same Grafana dashboard during a failure: availability 75.4%, error budget remaining below zero, burn rate 24.6 times, one SLO alert firing, and charts of errors, latency and replicas."
    caption: "The same dashboard with errors injected: the error budget is gone, the burn rate is 24.6 times the allowed, and the alert fires."
  - image: ../../../assets/projects/k8s-slo-rules-code.png
    alt: "Prometheus alert rules in YAML: a fast burn alert on the 1 hour and 5 minute error ratios at 14.4 times the budget rate, and a slow one on the 6 hour and 30 minute ratios at 6 times."
    caption: "Two burn-rate alerts, each needing a long and a short window to agree: 14.4 times over 1 hour and 5 minutes pages, 6 times over 6 hours and 30 minutes opens a ticket."
translationStatus: approved
---

- **Kubernetes:** the API runs as a Deployment with health and readiness probes, zero-downtime rolling updates, and a HorizontalPodAutoscaler that scales it from 2 to 6 pods.
- **Data pipeline:** a CronJob upserts generated sensor data into PostgreSQL every 5 minutes. It is safe to re-run, and failed runs retry.
- **SLO:** 99% of requests succeed (non-5xx) over 28 days, with fast and slow multi-window burn-rate alerts. The alert rules are unit-tested with promtool, and a recorded demo shows them firing and clearing.
- **Quality:** GitHub Actions runs lint, unit and integration tests, image checks, and manifest validation on every push. The repository also has architecture decision records and an alert runbook.
