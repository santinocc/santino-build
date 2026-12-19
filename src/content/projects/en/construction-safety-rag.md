---
title: Construction Safety Assistant RAG
summary: "A learning project: a RAG assistant for construction safety rules that cites the exact section. Ask in English or Spanish and it answers from the US OSHA rules; ask in Japanese and it answers from Japan's own rules (労働安全衛生規則). It is measured on a test set read only once."
stack: [Python, PostgreSQL, pgvector, BM25, sentence-transformers, Groq (gpt-oss), LangChain and LlamaIndex (compared), uv, pytest, GitHub Actions]
role: Solo developer
date: "2026-12"
repo: https://github.com/santinocc/construction-safety-rag
cover: ../../../assets/projects/construction-safety-rag-table.png
coverAlt: "The README table of results for the same questions asked in Spanish and in English. For example, on the dev questions it answered 7 of 8 when it should in both languages, and on the test questions it refused 4 of 4 when it should in both."
coverCaption: "The same questions asked in Spanish and in English, with the intervals of the Spanish results. The numbers come from the README; the test set was read once."
gallery:
  - image: ../../../assets/projects/construction-safety-rag-japanese.png
    alt: "A terminal: the command csrag ask --jurisdiction jp with a question in Japanese asking how many centimetres wide a scaffold's work floor must be, and the answer in Japanese: at least 40 centimetres, with the source 第563条第1項."
    caption: "A question in Japanese is answered from Japan's own rules (労働安全衛生規則), with the article it comes from. Real output, shown as text."
  - image: ../../../assets/projects/construction-safety-rag-agent.png
    alt: "A terminal: the command csrag agent --verbose asking how high the top rail of a guardrail must be, the answer 42 inches plus or minus 3 inches with the source 1926.502(b)(1), and a last line listing the tools used: search_rules, answer."
    caption: "The agent searches the rules with a tool, then answers through another; the citation counts only because the search showed that section. Real output, shown as text."
translationStatus: approved
---

- **Search:** four ways to find the right rule (BM25, vectors in pgvector, a hybrid of both, and a re-ranking model), measured against each other on hand-written questions. The same pipeline was also built with LangChain and LlamaIndex, only to compare them with my own code.
- **Answers you can check:** the model answers only from the excerpts it was given, as JSON, and every citation must be a section it was shown. "Not covered" checks stop off-topic questions before the model is called. On 14 test questions read once, it refused all 6 it should and answered 6 of 8, while finding every key fact in only 3 of 8. The README shows that too.
- **An agent:** with tool calling, the model searches the rules, opens sections, asks the user when a question is unclear, and builds checklists with a citation on every item. It rarely chose to ask, and the README says so.
- **Japanese, with Japan's rules:** 78 articles of 労働安全衛生規則 from e-Gov, searched with pairs of characters and kanji numbers read as digits, and answered in Japanese. I wrote the questions with an AI, and no native speaker has reviewed them yet.
- **Spanish, with the US rules:** a small model translates the question for the search over the English OSHA text, and the answer is in Spanish. One miss came from the translation.
- **Free to run:** local embeddings and Groq's free tier; 960 tests, run in GitHub Actions.
