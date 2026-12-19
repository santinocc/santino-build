---
title: Asistente RAG de seguridad en la construcción
summary: "Un proyecto de aprendizaje: un asistente RAG sobre las normas de seguridad en la construcción que cita la sección exacta. Si preguntas en inglés o en español, responde con las normas de OSHA de Estados Unidos; si preguntas en japonés, responde con las normas propias de Japón (労働安全衛生規則). Se midió con un conjunto de prueba leído una sola vez."
stack: [Python, PostgreSQL, pgvector, BM25, sentence-transformers, Groq (gpt-oss), LangChain y LlamaIndex (comparados), uv, pytest, GitHub Actions]
role: Desarrollador en solitario
date: "2026-12"
repo: https://github.com/santinocc/construction-safety-rag
cover: ../../../assets/projects/construction-safety-rag-table.png
coverAlt: "La tabla del README con los resultados de las mismas preguntas en español y en inglés. Por ejemplo, en las preguntas dev respondió 7 de 8 cuando debía en ambos idiomas, y en las preguntas test rechazó 4 de 4 cuando debía en ambos."
coverCaption: "Las mismas preguntas en español y en inglés, con los intervalos de los resultados en español. Los números vienen del README; el conjunto de prueba se leyó una sola vez."
gallery:
  - image: ../../../assets/projects/construction-safety-rag-japanese.png
    alt: "Una terminal: el comando csrag ask --jurisdiction jp con una pregunta en japonés sobre cuántos centímetros de ancho debe tener la plataforma de trabajo de un andamio, y la respuesta en japonés: al menos 40 centímetros, con la fuente 第563条第1項."
    caption: "Una pregunta en japonés se responde con las normas propias de Japón (労働安全衛生規則), con el artículo de donde viene. Salida real, mostrada como texto."
  - image: ../../../assets/projects/construction-safety-rag-agent.png
    alt: "Una terminal: el comando csrag agent --verbose preguntando a qué altura debe estar el pasamanos superior de una barandilla, la respuesta 42 pulgadas más o menos 3 con la fuente 1926.502(b)(1), y una última línea con las herramientas usadas: search_rules, answer."
    caption: "El agente busca en las normas con una herramienta y responde con otra; la cita cuenta solo porque la búsqueda mostró esa sección. Salida real, mostrada como texto."
translationStatus: draft
---

- **Búsqueda:** cuatro formas de encontrar la norma correcta (BM25, vectores en pgvector, un híbrido de ambos y un modelo de re-ranking), medidas entre sí con preguntas escritas a mano. El mismo pipeline también se construyó con LangChain y LlamaIndex, solo para compararlos con mi propio código.
- **Respuestas verificables:** el modelo responde solo con los fragmentos que recibió, en JSON, y cada cita debe ser una sección que se le mostró. Unas comprobaciones de "no cubierto" detienen las preguntas fuera de tema antes de llamar al modelo. En 14 preguntas de prueba leídas una sola vez, rechazó las 6 que debía y respondió 6 de 8, pero solo en 3 de 8 encontró todos los datos clave. El README también lo muestra.
- **Un agente:** con llamadas a herramientas, el modelo busca en las normas, abre secciones, pregunta al usuario cuando la pregunta no es clara y arma listas de verificación con una cita en cada punto. Casi nunca eligió preguntar, y el README lo dice.
- **Japonés, con las normas de Japón:** 78 artículos del 労働安全衛生規則 de e-Gov, buscados con pares de caracteres y con los números en kanji leídos como dígitos, y respondidos en japonés. Escribí las preguntas con ayuda de una IA, y ningún hablante nativo las ha revisado todavía.
- **Español, con las normas de EE. UU.:** un modelo pequeño traduce la pregunta para buscar en el texto de OSHA en inglés, y la respuesta es en español. Un error vino de la traducción.
- **Gratis de ejecutar:** embeddings locales y el plan gratuito de Groq; 960 pruebas, ejecutadas en GitHub Actions.
