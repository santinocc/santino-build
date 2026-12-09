---
title: GoのInvoice API
summary: "PostgreSQLを使ったGoの請求書APIの学習プロジェクト。消費税を計算し、絞り込みとカーソルによるページングで請求書を一覧表示し、どの入金がどの請求書の支払いかを提案する。"
stack: [Go, PostgreSQL, Docker Compose, GitHub Actions]
role: 個人開発
date: "2026-11"
repo: https://github.com/santinocc/invoice-api
cover: ../../../assets/projects/invoice-api-reconcile.png
coverAlt: "稼働中のサービスのターミナル出力：小計・税額・合計（円）付きの請求書3件と、4件の入金を「一致」「曖昧」「不一致」に分類した照合（reconcile）の結果。"
coverCaption: "稼働中のサービス：税額を円単位で示した請求書3件と、4件の入金を分類した照合（reconcile）の結果。"
gallery:
  - image: ../../../assets/projects/invoice-api-tax-code.png
    alt: "GoのCalculateTotalsのコード：明細の金額を税率ごとに合計し、税率ごとに1回だけ整数の割り算で税額を計算している。"
    caption: "税額は、適格請求書の要件どおり、明細ごとではなく請求書ごとに税率ごとに1回だけ切り捨てます。"
  - image: ../../../assets/projects/invoice-api-reconcile-code.png
    alt: "GoのSuggest関数の2回目の処理のコード：候補の請求書の数による switch で、各入金を「不一致」「一致」「曖昧」に振り分けている。"
    caption: "各入金は「一致」「不一致」「曖昧」のいずれかになります。2件の入金が同じ請求書を指す場合は、推測せず「曖昧」として返します。"
translationStatus: draft
---

- **税計算：** 金額は円単位の整数で保持。消費税（8%と10%）は、適格請求書の要件どおり明細ごとではなく、請求書ごとに税率ごとに1回だけ端数を切り捨てます。
- **照合：** `POST /reconcile` はハッシュマップを使い、O(n + m) で入金と請求書を金額の完全一致で照合します。振込名義は候補が複数ある場合の絞り込みにのみ使います。2件の入金が同じ請求書を指す場合など、確定できないときは推測せず「曖昧」として返します。提案するだけで、何も保存しません。
- **PostgreSQL：** 請求書と明細は1つのトランザクションで保存。一覧は期日とIDによるカーソル（キーセット）ページングで、`EXPLAIN` で確認したインデックスを使います。すべてのクエリで値はプレースホルダーとして渡します。
- **テストとCI：** ドメイン、2つのストレージ、HTTPハンドラーのテーブル駆動テストを、レースディテクター付きで実行。CIではサービスコンテナのPostgreSQLに対してテストを実行し、スキップされたテストが1つでもあれば失敗します。
