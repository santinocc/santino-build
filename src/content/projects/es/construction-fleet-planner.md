---
title: Planificador de flota para obras
summary: "Un proyecto de aprendizaje, hecho con Claude Duet: planificación de rutas sin colisiones para una flota de robots en una obra, en C++17 con nodos de ROS 2. Si cada robot toma su ruta más corta, chocan en las puertas y entre las pilas de material; por eso la flota se planifica junta con Conflict-Based Search (CBS) y se compara con una alternativa más rápida."
stack: [C++17, CMake, GoogleTest, ROS 2 (Jazzy), RViz, GitHub Actions, Python (gráficas)]
role: Desarrollador en solitario, hecho con Claude Duet
date: "2026-12"
repo: https://github.com/santinocc/construction-fleet-planner
cover: ../../../assets/projects/construction-fleet-planner-demo.gif
coverAlt: "Dos mapas pequeños de cuadrícula, uno junto al otro, con seis robots numerados. A la izquierda, cada robot planifica solo con A*, y el título dice 6 colisiones, 91 pasos. A la derecha, Conflict-Based Search planifica la flota junta, y el título dice 0 colisiones, 99 pasos."
coverCaption: "Los mismos seis robots y metas en una obra pequeña: planificando por separado hay 6 colisiones, y con CBS ninguna, por 8 pasos más."
gallery:
  - image: ../../../assets/projects/construction-fleet-planner-benchmark.png
    alt: "Tres gráficas para 4 a 40 robots en una obra de 32 por 32. Conjuntos de tareas resueltos: la planificación priorizada se mantiene en 100 por ciento, y CBS baja de 100 por ciento con 8 robots a 0 con 40. Tiempo mediano de planificación: CBS llega al límite de 5 segundos desde 28 robots, y la priorizada se queda bajo 5 milisegundos. Recorrido extra de la priorizada: de casi 0 por ciento con 4 robots a cerca de 8 por ciento con 36."
    caption: "CBS da los planes más cortos pero cada vez más veces no llega al límite de 5 segundos desde unos 20 robots; la planificación priorizada siempre termina, con hasta un 8% más de pasos."
  - image: ../../../assets/projects/construction-fleet-planner-rviz.png
    alt: "La ventana de RViz con el mapa de la obra, bloques negros de muros y pilas de material, seis marcadores de colores de r1 a r6 y una línea de color con la ruta de cada robot. Una etiqueta arriba dice t = 22 / 22, total 99 pasos."
    caption: "El nodo planificador publica la obra y el plan, un simulador de flota lo reproduce y RViz muestra a los robots moviéndose (ROS 2 Jazzy, en Docker)."
translationStatus: draft
---

- **El problema:** si cada robot toma su ruta más corta, chocan en las puertas y entre las pilas de material. El planificador planifica toda la flota junta, de modo que dos robots nunca estén en la misma celda, ni intercambien celdas, al mismo tiempo.
- **Planificadores:** A\* para un robot y luego A\* espacio-tiempo, que respeta "esta celda no, en ese momento". Encima, Conflict-Based Search (CBS), un planificador óptimo para varios robots: encuentra la primera colisión, se divide en dos ramas y busca primero la más barata. La planificación priorizada es la alternativa rápida.
- **Benchmarks:** una obra de 32×32, 25 conjuntos aleatorios de celdas de inicio y meta por cada cantidad de robots, con un límite de 5 segundos. CBS resolvió 25 de 25 con 8 robots, 16 de 25 con 24 y 8 de 25 con 32. La planificación priorizada resolvió todos, con una mediana menor de 5 ms incluso con 40 robots, pero sus planes cuestan de un 2 a un 8 por ciento más, y falla en casos como un robot estacionado en un pasillo que otro necesita.
- **ROS 2:** un nodo planificador publica el mapa de la obra y el plan de la flota, un simulador de flota reproduce el plan y RViz lo muestra. Se puede cambiar de planificador mientras funciona.
- **Pruebas y CI:** 54 pruebas de GoogleTest, ejecutadas en GitHub Actions en cada push, también con AddressSanitizer y UBSan. Al ejecutarlas con los sanitizers se vio que una prueba dependía de la velocidad de la máquina; ahora tiene un presupuesto fijo de nodos en lugar de un límite de tiempo.
- **Límites:** un mundo de cuadrícula con movimientos unitarios y velocidades iguales, y planes calculados una sola vez, sin asignación de tareas. La parte 2 (asignación de tareas, un gestor de flota con hilos, árboles de comportamiento) no está empezada.
