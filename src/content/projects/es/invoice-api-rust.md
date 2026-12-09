---
title: Invoice API en Rust
summary: "Un proyecto de aprendizaje: un port de mi API de facturas en Go a Rust (Axum, Tokio, SQLx, gRPC), con roles JWT, una caché y un limitador de tasa en Redis, logs, métricas y trazas, comparado después con el servicio en Go mediante benchmarks."
stack: [Rust, Axum, Tokio, SQLx, gRPC (Tonic), PostgreSQL, Redis, OpenTelemetry, Prometheus, Docker Compose, GitHub Actions]
role: Desarrollador en solitario
date: "2026-12"
repo: https://github.com/santinocc/invoice-api-rust
cover: ../../../assets/projects/invoice-api-rust-trace.png
coverAlt: "Vista de una traza en Jaeger de una petición: un span request de 61 milisegundos con un span store.create_invoice dentro."
coverCaption: "Una petición POST /invoices en Jaeger: el span de la petición y el trabajo de base de datos dentro de él."
gallery:
  - image: ../../../assets/projects/invoice-api-rust-metrics.png
    alt: "La página de consultas de Prometheus con la consulta sum by route y status de http_requests_total y seis filas de resultado, una por ruta y estado; por ejemplo, /invoices/{id} con estado 200 se contó 120 veces."
    caption: "Peticiones contadas por ruta y estado. Una ruta con un id se cuenta bajo su plantilla, /invoices/{id}, así que el número de series se mantiene pequeño."
  - image: ../../../assets/projects/invoice-api-rust-benchmark.png
    alt: "La tabla del README de rendimiento máximo: peticiones por segundo, y entre paréntesis la latencia p95 en milisegundos, para cuatro cargas de trabajo en el servicio en Go, dos variantes de Go y el servicio en Rust. Por ejemplo, el servicio en Go leyendo una factura muestra 827 peticiones por segundo y una latencia p95 de 306 milisegundos."
    caption: "Rust frente al servicio en Go original y dos variantes corregidas. Casi toda la diferencia con el original venía de su pool de conexiones y de un ORDER BY que no usaba un índice."
translationStatus: draft
---

- **Mismo comportamiento que el servicio en Go:** las mismas tablas, endpoints y mensajes de error, para poder compararlos con justicia. Un script envía las mismas 72 peticiones a ambos y exige respuestas idénticas; encontró una diferencia real en un mensaje de error.
- **Tokio:** apagado ordenado que termina las peticiones en curso, y un worker en segundo plano que actualiza las cifras de facturas vencidas, avisado mediante un canal acotado que descarta el evento en vez de hacer esperar a una petición. Un endpoint gRPC (Tonic) comparte la misma señal de parada.
- **Seguridad y Redis (desactivados por defecto):** JWT (HS256) con tres roles, una caché cache-aside para una lectura y un limitador de tasa de ventana fija. Un problema de Redis nunca hace fallar una petición.
- **Observabilidad:** logs estructurados con ids de petición, métricas de Prometheus en su propio puerto y trazas de OpenTelemetry a Jaeger.
- **Benchmark:** frente al servicio en Go tal como estaba, Rust fue de 2 a 6 veces más rápido, pero la mayor parte vino de dos problemas del servicio en Go: un pool de base de datos sin límite y un `ORDER BY` que no usaba un índice. Con ambos corregidos, Go fue cerca de un 35% más rápido en lecturas y quedó empatado en escrituras, mientras que Rust fue más rápido en la conciliación, que consume mucha CPU, y usó cerca de un tercio de la memoria. Son ejecuciones de 30 segundos en un portátil, y los contenedores no tenían límite de CPU.
- **Pruebas y CI:** 214 pruebas, ejecutadas contra PostgreSQL y Redis reales en GitHub Actions.
