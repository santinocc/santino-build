---
title: GeoLens
summary: "Un proyecto de aprendizaje: un explorador de imágenes satelitales de Chiba y la bahía de Tokio. Sirve imágenes reales de Sentinel-2 como teselas de mapa, guarda regiones y huellas de imágenes en PostGIS, responde preguntas espaciales con un backend en FastAPI y muestra las escenas en un mapa en color natural o como una vista de vegetación NDVI."
stack: [Python (FastAPI), PostgreSQL, PostGIS, Next.js, TypeScript, Redux Toolkit, MapLibre, Titiler, Docker Compose, GitHub Actions]
role: Desarrollador en solitario
date: "2026-11"
repo: https://github.com/santinocc/geolens
cover: ../../../assets/projects/geolens-true-colour.jpg
coverAlt: "La página de GeoLens: un panel lateral con selector de región, filtros de fechas y de nubosidad y una lista de escenas, junto a un mapa de Chiba y la bahía de Tokio con una imagen de Sentinel-2 y tres contornos de regiones encima."
coverCaption: "Elige una región, filtra sus escenas por fecha y nubosidad y haz clic en una: el mapa la muestra en color natural."
gallery:
  - image: ../../../assets/projects/geolens-ndvi.jpg
    alt: "La misma página en la vista NDVI: el mapa se colorea de naranja (agua y suelo desnudo) a verde oscuro (vegetación densa), con una leyenda de colores de -1 a 1 en el panel lateral."
    caption: "La misma escena como NDVI, calculado por tesela de mapa con Titiler: el naranja es agua y suelo desnudo, el verde es vegetación."
  - image: ../../../assets/projects/geolens-map-tiles-code.png
    alt: "Código en TypeScript: la función mapTilesUrl elige la imagen por defecto, el color natural de una escena o su NDVI, y ndviTileUrl construye la URL de Titiler con la fórmula de álgebra de bandas codificada para URL."
    caption: "Una sola función con pruebas decide qué teselas muestra el mapa: la imagen por defecto, el color natural de una escena o su NDVI."
translationStatus: draft
---

- **Teselas del mapa:** Titiler corta las teselas bajo demanda a partir de imágenes Sentinel-2 (Cloud Optimized GeoTIFF en AWS Open Data), así que no se guarda nada. PostGIS guarda las regiones y las huellas de las imágenes, con índices espaciales. Un script de carga trae unas 100 escenas reales del catálogo Earth Search.
- **PostGIS:** las coordenadas se guardan como longitud y latitud y se convierten a geography solo cuando una consulta necesita metros. Una consulta de distancia pasó de unos 716 ms a unos 10 ms con 50 000 escenas generadas, una vez indexada la conversión y usando `ST_DWithin`. Fue una comprobación puntual, no un benchmark.
- **API:** FastAPI con SQL simple (sin ORM) y todos los valores del cliente pasados como parámetros. La entrada se valida dos veces: con Pydantic y con restricciones CHECK de la base de datos.
- **Front end:** Next.js y TypeScript. RTK Query obtiene los datos de la API y un pequeño slice de Redux guarda lo que elige el usuario: la región, los filtros, la escena y la vista. El mapa de MapLibre vive fuera del estado de React y cambia sus teselas en el lugar. El NDVI se calcula por tesela a partir de las bandas roja e infrarroja cercana.
- **Pruebas y CI:** 12 pruebas contra una base de datos PostGIS real y 14 pruebas del front end sobre el estado de la búsqueda y las URL de las teselas. GitHub Actions ejecuta ambas y falla si falta la base de datos.
