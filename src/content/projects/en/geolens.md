---
title: GeoLens
summary: "A learning project: a satellite imagery explorer for Chiba and Tokyo Bay. It serves real Sentinel-2 images as map tiles, keeps regions and image footprints in PostGIS, answers spatial questions through a FastAPI backend, and shows the scenes on a map in true colour or as an NDVI vegetation view."
stack: [Python (FastAPI), PostgreSQL, PostGIS, Next.js, TypeScript, Redux Toolkit, MapLibre, Titiler, Docker Compose, GitHub Actions]
role: Solo developer
date: "2026-11"
repo: https://github.com/santinocc/geolens
cover: ../../../assets/projects/geolens-true-colour.jpg
coverAlt: "The GeoLens page: a side panel with a region picker, date and cloud-cover filters and a list of scenes, next to a map of Chiba and Tokyo Bay from a Sentinel-2 image with three region outlines drawn on top."
coverCaption: "Pick a region, filter its scenes by date and cloud cover, and click one: the map shows it in true colour."
gallery:
  - image: ../../../assets/projects/geolens-ndvi.jpg
    alt: "The same page in the NDVI view: the map is coloured from orange (water and bare ground) to dark green (dense vegetation), with a colour legend from -1 to 1 in the side panel."
    caption: "The same scene as NDVI, computed per map tile by Titiler: orange is water and bare ground, green is vegetation."
  - image: ../../../assets/projects/geolens-map-tiles-code.png
    alt: "TypeScript code: the mapTilesUrl function chooses the default image, a scene's true colour or its NDVI, and ndviTileUrl builds the Titiler URL with the URL-encoded band-math formula."
    caption: "One tested function decides which tiles the map shows: the default image, a scene's true colour, or its NDVI."
translationStatus: approved
---

- **Map tiles:** Titiler cuts tiles on request from Sentinel-2 images (Cloud Optimized GeoTIFFs on AWS Open Data), so nothing is stored. PostGIS holds the regions and the image footprints, with spatial indexes. A seed script loads about 100 real scenes from the Earth Search catalog.
- **PostGIS:** coordinates are stored as longitude and latitude and cast to geography only when a query needs metres. A distance query went from about 716 ms to about 10 ms on 50,000 generated scenes once the cast was indexed and the query used `ST_DWithin`. This was a one-off check, not a benchmark.
- **API:** FastAPI with plain SQL (no ORM) and every client value passed as a parameter. Input is validated twice, by Pydantic and again by database CHECK constraints.
- **Front end:** Next.js and TypeScript. RTK Query fetches the API data, and a small Redux slice keeps what the user chose: the region, the filters, the scene and the view. The MapLibre map lives outside React state and swaps its tiles in place. NDVI is computed per tile from the red and near-infrared bands.
- **Tests and CI:** 12 tests run against a real PostGIS database, and 14 front-end tests cover the search state and the tile URLs. GitHub Actions runs both, and fails if the database is missing.
