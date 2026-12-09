---
title: RustのInvoice API
summary: "学習プロジェクト：GoのInvoice APIをRust（Axum、Tokio、SQLx、gRPC）に移植したもの。JWTのロール、Redisのキャッシュとレート制限、ログ・メトリクス・トレースを備え、Goのサービスとベンチマークで比較した。"
stack: [Rust, Axum, Tokio, SQLx, gRPC (Tonic), PostgreSQL, Redis, OpenTelemetry, Prometheus, Docker Compose, GitHub Actions]
role: 個人開発
date: "2026-12"
repo: https://github.com/santinocc/invoice-api-rust
cover: ../../../assets/projects/invoice-api-rust-trace.png
coverAlt: "1件のリクエストのJaegerのトレース画面：61ミリ秒のrequestスパンと、その中のstore.create_invoiceスパン。"
coverCaption: "JaegerでのPOST /invoicesリクエスト1件：リクエストのスパンと、その中のデータベース処理。"
gallery:
  - image: ../../../assets/projects/invoice-api-rust-metrics.png
    alt: "Prometheusのクエリ画面。http_requests_totalをルートとステータスごとに合計するクエリと、6行の結果。例えば /invoices/{id} のステータス200は120回数えられている。"
    caption: "ルートとステータスごとのリクエスト数。IDを含むパスはルート（/invoices/{id}）としてまとめて数えるので、系列の数が増えすぎません。"
  - image: ../../../assets/projects/invoice-api-rust-benchmark.png
    alt: "READMEの最大スループットの表：Goのサービス、Goの2つの変種、Rustのサービスについて、4つのワークロードごとの1秒あたりのリクエスト数。各セルは1秒あたりのリクエスト数で、括弧内がp95レイテンシ（ミリ秒）。例えば1件の請求書を取得するGoのサービスは、827リクエスト/秒、p95は306ミリ秒。"
    caption: "現状のGoのサービスと、修正した2つの変種との比較。元のサービスとの差の大半は、コネクションプールと、インデックスを使えない ORDER BY によるものでした。"
translationStatus: draft
---

- **Goのサービスと同じ動作：** テーブル、エンドポイント、エラーメッセージを同じにして、公平に比較できるようにしました。スクリプトが同じ72件のリクエストを両方に送り、回答が一致することを確認します。これでエラーメッセージの本物の違いが1件見つかりました。
- **Tokio：** 処理中のリクエストを終わらせてから止まるグレースフルシャットダウンと、期限超過の集計を更新するバックグラウンドワーカー。ワーカーへは容量が決まったチャネルで通知し、いっぱいならリクエストを待たせずにイベントを捨てます。gRPCのエンドポイント（Tonic）が1つあり、同じ停止シグナルを共有します。
- **セキュリティとRedis（既定ではオフ）：** 3つのロールを持つJWT（HS256）、1つの読み取りに対するキャッシュアサイド方式のキャッシュ、固定ウィンドウのレート制限。Redisに問題があってもリクエストは失敗しません。
- **オブザーバビリティ：** リクエストIDつきの構造化ログ、専用ポートのPrometheusメトリクス、JaegerへのOpenTelemetryトレース。
- **ベンチマーク：** 現状のGoのサービスに対してRustは2〜6倍速かったものの、その大半はGo側の2つの問題（上限のないDBプールと、インデックスを使えない `ORDER BY`）によるものです。両方を直すと、読み取りではGoが約35%速く、書き込みは同等でした。CPU負荷の高い照合（reconcile）ではRustのほうが速く、メモリは約3分の1でした。計測は30秒ずつ、ノートPCで行い、コンテナにCPU制限はありませんでした。
- **テストとCI：** 214件のテストを、GitHub Actions上の本物のPostgreSQLとRedisに対して実行します。
