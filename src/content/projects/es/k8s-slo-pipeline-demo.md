---
title: k8s SLO Pipeline Demo
summary: "Un proyecto de aprendizaje que corre un servicio en FastAPI, un pipeline de datos programado y monitoreo basado en SLOs en un clúster local de Kubernetes (kind). Todo corre en una laptop, sin recursos en la nube."
stack: [Python (FastAPI), PostgreSQL, Docker, Kubernetes (kind), Kustomize, Helm, Prometheus, Grafana, Terraform, GitHub Actions]
role: Desarrollador en solitario
date: "2026-11"
repo: https://github.com/santinocc/k8s-slo-pipeline-demo
cover: ../../../assets/projects/k8s-grafana-dashboard.png
coverAlt: "Dashboard de Grafana del SLO: disponibilidad del 100%, presupuesto de errores completo, burn rate en cero y sin alertas activas, con gráficas de solicitudes, latencia y réplicas de la API."
coverCaption: "El dashboard del SLO en estado sano: disponibilidad completa, presupuesto de errores completo y sin alertas."
gallery:
  - image: ../../../assets/projects/k8s-alert-firing.png
    alt: "El mismo dashboard de Grafana durante una falla: disponibilidad del 75.4%, presupuesto de errores restante por debajo de cero, burn rate de 24.6 veces, una alerta de SLO activa y gráficas de errores, latencia y réplicas."
    caption: "El mismo dashboard con errores inyectados: el presupuesto de errores se agotó, el burn rate es 24.6 veces el permitido y la alerta se activa."
  - image: ../../../assets/projects/k8s-slo-rules-code.png
    alt: "Reglas de alerta de Prometheus en YAML: una alerta de quema rápida sobre las tasas de error de 1 hora y 5 minutos a 14.4 veces el ritmo del presupuesto, y una lenta sobre las de 6 horas y 30 minutos a 6 veces."
    caption: "Dos alertas de burn rate, cada una exige que coincidan una ventana larga y una corta: 14.4 veces en 1 hora y 5 minutos avisa de inmediato (page), 6 veces en 6 horas y 30 minutos abre un ticket."
translationStatus: draft
---

- **Kubernetes:** la API corre como un Deployment con probes de salud y disponibilidad, actualizaciones progresivas sin tiempo de inactividad y un HorizontalPodAutoscaler que la escala de 2 a 6 pods.
- **Pipeline de datos:** un CronJob inserta o actualiza datos de sensores generados en PostgreSQL cada 5 minutos. Se puede volver a ejecutar sin riesgo, y las ejecuciones fallidas se reintentan.
- **SLO:** el 99% de las solicitudes debe responder sin error 5xx en 28 días, con alertas de burn rate de ventana múltiple, rápidas y lentas. Las reglas de alerta tienen pruebas unitarias con promtool, y una demo grabada muestra cómo se disparan y se resuelven.
- **Calidad:** GitHub Actions ejecuta lint, pruebas unitarias y de integración, revisión de imágenes y validación de manifiestos en cada push. El repositorio también incluye registros de decisiones de arquitectura y un runbook de alertas.
