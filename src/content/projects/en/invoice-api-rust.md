---
title: Invoice API in Rust
summary: "A learning project: a port of my Go invoice API to Rust (Axum, Tokio, SQLx, gRPC), with JWT roles, a Redis cache and rate limiter, logs, metrics and traces, then benchmarked against the Go service."
stack: [Rust, Axum, Tokio, SQLx, gRPC (Tonic), PostgreSQL, Redis, OpenTelemetry, Prometheus, Docker Compose, GitHub Actions]
role: Solo developer
date: "2026-12"
repo: https://github.com/santinocc/invoice-api-rust
cover: ../../../assets/projects/invoice-api-rust-trace.png
coverAlt: "A Jaeger trace view of one request: a request span of 61 milliseconds with a store.create_invoice span inside it."
coverCaption: "One POST /invoices request in Jaeger: the request span, and the database work inside it."
gallery:
  - image: ../../../assets/projects/invoice-api-rust-metrics.png
    alt: "The Prometheus query page with the query sum by route and status of http_requests_total, and six result rows, one per route and status; for example /invoices/{id} with status 200 was counted 120 times."
    caption: "Request counts by route and status. A path with an id is counted under its route, /invoices/{id}, so the number of series stays small."
  - image: ../../../assets/projects/invoice-api-rust-benchmark.png
    alt: "The README table of maximum throughput for four workloads on the Go service, two Go variants and the Rust service. Each cell is requests per second, with the p95 latency in milliseconds in brackets: for example the Go service on reading one invoice shows 827 requests per second and a p95 latency of 306 milliseconds."
    caption: "Rust against the Go service as written and two fixed variants. Most of the gap to the original came from its connection pool and an ORDER BY that skipped an index."
translationStatus: approved
---

- **Same behaviour as the Go service:** the same tables, endpoints and error messages, so the two can be compared fairly. A script sends the same 72 requests to both and requires identical answers; it found one real difference in an error message.
- **Tokio:** graceful shutdown that finishes requests in flight, and a background worker that refreshes the overdue figures, told through a bounded channel that drops an event instead of making a request wait. One gRPC endpoint (Tonic) shares the same stop signal.
- **Security and Redis (off by default):** JWT (HS256) with three roles, a cache-aside cache for one read, and a fixed-window rate limiter. Redis trouble never fails a request.
- **Observability:** structured logs with request ids, Prometheus metrics on their own port, and OpenTelemetry traces to Jaeger.
- **Benchmark:** against the Go service as written, Rust was 2 to 6 times faster, but most of that came from two problems in the Go service: an unlimited database pool and an `ORDER BY` that skipped an index. With both fixed, Go was about 35% faster on reads and tied on writes, while Rust was faster on the CPU-heavy reconcile and used about a third of the memory. These are 30-second runs on a laptop, and the containers had no CPU limit.
- **Tests and CI:** 214 tests, run against real PostgreSQL and Redis in GitHub Actions.
