---
title: GeoLens
summary: "千葉と東京湾を対象にした衛星画像エクスプローラーの学習プロジェクト。実際のSentinel-2画像を地図タイルとして配信し、対象地域と画像の範囲をPostGISに保存し、FastAPIのバックエンドで空間的な問い合わせに答え、シーンを地図上に自然色またはNDVI（植生）のビューで表示する。"
stack: [Python (FastAPI), PostgreSQL, PostGIS, Next.js, TypeScript, Redux Toolkit, MapLibre, Titiler, Docker Compose, GitHub Actions]
role: 個人開発
date: "2026-11"
repo: https://github.com/santinocc/geolens
cover: ../../../assets/projects/geolens-true-colour.jpg
coverAlt: "GeoLensの画面：地域の選択、日付と雲量の絞り込み、シーン一覧を備えたサイドパネルと、Sentinel-2画像による千葉と東京湾の地図。地図の上に3つの地域の輪郭が重なっている。"
coverCaption: "地域を選び、日付と雲量でシーンを絞り込み、1つクリックすると、地図にそのシーンが自然色で表示されます。"
gallery:
  - image: ../../../assets/projects/geolens-ndvi.jpg
    alt: "NDVIビューに切り替えた同じ画面：地図は、水域と裸地のオレンジから、密な植生の濃い緑まで色分けされ、サイドパネルに-1から1までの凡例がある。"
    caption: "同じシーンのNDVI表示。Titilerが地図タイルごとに計算します。オレンジは水域と裸地、緑は植生です。"
  - image: ../../../assets/projects/geolens-map-tiles-code.png
    alt: "TypeScriptのコード：mapTilesUrl関数が、既定の画像、シーンの自然色、またはそのNDVIのどれを使うかを選び、ndviTileUrlがURLエンコードしたバンド演算の式を含むTitilerのURLを組み立てている。"
    caption: "地図に表示するタイルを、テスト済みの1つの関数が決めます。既定の画像、シーンの自然色、またはそのNDVIのいずれかです。"
translationStatus: draft
---

- **地図タイル：** TitilerがSentinel-2の画像（AWSオープンデータ上のCloud Optimized GeoTIFF）から、リクエストのたびにタイルを切り出すため、何も保存しません。PostGISは地域と画像の範囲を空間インデックス付きで保持します。シードスクリプトがEarth Searchカタログから実在するシーンを約100件読み込みます。
- **PostGIS：** 座標は経度・緯度で保存し、メートル単位が必要なクエリのときだけgeographyにキャストします。キャストにインデックスを張り、クエリで `ST_DWithin` を使うと、5万件の生成シーンでの距離検索が約716msから約10msになりました。ベンチマークではなく、1回限りの確認です。
- **API：** ORMを使わず、プレーンなSQLで書いたFastAPI。クライアントからの値はすべてパラメータとして渡します。入力はPydanticとデータベースのCHECK制約で二重に検証します。
- **フロントエンド：** Next.jsとTypeScript。RTK QueryでAPIのデータを取得し、小さなReduxスライスにユーザーの選択（地域、フィルター、シーン、ビュー）を保持します。MapLibreの地図はReactのstateの外に置き、タイルをその場で差し替えます。NDVIは赤と近赤外のバンドからタイルごとに計算します。
- **テストとCI：** 実際のPostGISデータベースに対する12件のテストと、検索の状態とタイルURLを対象にしたフロントエンドの14件のテストがあります。GitHub Actionsで両方を実行し、データベースがなければ失敗します。
