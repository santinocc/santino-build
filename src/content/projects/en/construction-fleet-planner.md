---
title: Construction Fleet Planner
summary: "A learning project, built with Claude Duet: collision-free path planning for a fleet of robots on a construction site, in C++17 with ROS 2 nodes. Robots that each take their own shortest path crash at doorways and between material stacks, so the fleet is planned together with Conflict-Based Search (CBS), and measured against a faster baseline."
stack: [C++17, CMake, GoogleTest, ROS 2 (Jazzy), RViz, GitHub Actions, Python (charts)]
role: Solo developer, built with Claude Duet
date: "2026-12"
repo: https://github.com/santinocc/construction-fleet-planner
cover: ../../../assets/projects/construction-fleet-planner-demo.gif
coverAlt: "Two small grid maps side by side with six numbered robots. On the left, each robot plans alone with A*, and the title says 6 collisions, 91 steps. On the right, Conflict-Based Search plans the fleet together, and the title says 0 collisions, 99 steps."
coverCaption: "The same six robots and goals on a small site: planning alone gives 6 collisions, and CBS gives none for 8 more steps."
gallery:
  - image: ../../../assets/projects/construction-fleet-planner-benchmark.png
    alt: "Three charts for 4 to 40 robots on a 32 by 32 site. Task sets solved: prioritized planning stays at 100 percent, while CBS falls from 100 percent at 8 robots to 0 at 40. Median planning time: CBS climbs to the 5 second limit from 28 robots, prioritized planning stays under 5 milliseconds. Extra travel in prioritized plans: from nearly 0 percent at 4 robots to about 8 percent at 36."
    caption: "CBS gives the shortest plans but increasingly misses the 5-second limit from about 20 robots; prioritized planning always finishes, with up to about 8% more steps."
  - image: ../../../assets/projects/construction-fleet-planner-rviz.png
    alt: "The RViz window showing the construction site map, with black wall and material-stack blocks, six coloured robot markers labelled r1 to r6 and a coloured line for each robot's path. A label at the top reads t equals 22 of 22, total 99 steps."
    caption: "The planner node publishes the site and the plan, a fleet simulator plays it back, and RViz shows the robots moving (ROS 2 Jazzy, in Docker)."
translationStatus: approved
---

- **The problem:** robots that each take their own shortest path collide at doorways and between material stacks. The planner plans the whole fleet together, so that no two robots are in the same cell, or swap cells, at the same time.
- **Planners:** A\* for one robot, then space-time A\*, which respects "not this cell at that time". On top of it, Conflict-Based Search (CBS), an optimal multi-robot planner: it finds the earliest collision, splits into two branches and searches the cheaper one first. Prioritized planning is the fast baseline.
- **Benchmarks:** a 32×32 construction site, 25 random sets of start and goal cells for each robot count, a 5-second limit. CBS solved 25 of 25 sets at 8 robots, 16 of 25 at 24 and 8 of 25 at 32. Prioritized planning solved every set, with a median under 5 ms even at 40 robots, but its plans cost about 2 to 8 percent more, and it fails on cases such as a robot parked in a corridor another needs.
- **ROS 2:** a planner node publishes the site map and the fleet plan, a fleet simulator plays the plan back, and RViz shows it. You can switch planners while it runs.
- **Tests and CI:** 54 GoogleTest tests, run in GitHub Actions on every push, also under AddressSanitizer and UBSan. Running them under the sanitizers showed that one test depended on machine speed; it now has a fixed node budget instead of a time limit.
- **Limits:** a grid world with unit moves and equal speeds, and plans computed once, with no task assignment. Part 2 (task allocation, a threaded fleet manager, behavior trees) is not started.
