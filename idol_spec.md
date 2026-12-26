# CUTIE STREET メンバー紹介システム 開発者向け仕様書

## 1. システムの概要

本システムは、CUTIE STREETのグループ概要とメンバー情報を紹介するWebアプリケーションである。一覧画面の上部にはグループの紹介文、特徴、代表曲を固定表示し、その下にメンバー一覧を表示する。メンバーごとの詳細表示、新規登録、編集・更新、削除ができる。

Node.jsとExpressでHTTPリクエストを処理する。新規登録画面はHTML、一覧・詳細・編集画面はEJSを使用する。メンバーデータは`app5.js`内の`idols`配列で管理し、データベースは使用しない。

## 2. データ構造

配列名：`idols`。1要素が1人のメンバーを表すオブジェクトである。具体的なメンバー情報は作成者が入力する。

| 項目名 | 型 | 内容 |
|---|---|---|
| `id` | Number | 管理番号 |
| `name` | String | メンバー名 |
| `image` | String | 写真のファイル名 |
| `color` | String | メンバーカラー |
| `birthday` | String | 生年月日 |
| `centerSong` | String | センター曲 |
| `profile` | String | 紹介文 |

写真はあらかじめ`public/images/`に保存する。`image`にはそのファイル名を記録する。グループ紹介文、特徴、代表曲は`idol.ejs`に固定記述し、`idols`配列には含めない。

なお、URLの`:number`は配列の添字（0から開始）であり、管理番号`id`とは異なる。

## 3. ファイル構成

| ファイル | 役割 |
|---|---|
| `app5.js` | 配列の管理とCRUD処理 |
| `views/idol.ejs` | グループ紹介とメンバー一覧 |
| `views/idol_detail.ejs` | メンバー詳細と写真の表示 |
| `views/idol_edit.ejs` | 既存メンバーの編集フォーム |
| `public/idol_new.html` | 新規登録フォーム |
| `public/images/` | 写真ファイルの保存先（スワローズと共用） |

## 4. ページ遷移図

```mermaid
stateDiagram-v2
    state "一覧・グループ紹介 /idol" as list
    state "詳細 /idol/:number" as detail
    state "新規登録画面 /public/idol_new.html" as create
    state "登録処理 POST /idol" as add
    state "編集画面 /idol/edit/:number" as edit
    state "更新処理 POST /idol/update/:number" as update
    state "削除処理 GET /idol/delete/:number" as del
    [*] --> list
    list --> detail: メンバー名をクリック
    list --> create: 追加（/idol/create経由）
    create --> add: 登録
    create --> list: 一覧に戻る
    add --> list: 一覧を表示
    detail --> edit: 編集
    edit --> update: 更新
    edit --> detail: 詳細に戻る
    update --> detail: リダイレクト
    detail --> del: 削除
    del --> list: リダイレクト
    detail --> list: 一覧に戻る
```

## 5. HTTPメソッドとリソース名

| メソッド | リソース名 | 機能 | 表示・遷移先 |
|---|---|---|---|
| GET | `/idol` | グループ紹介とメンバー一覧 | `idol.ejs` |
| GET | `/idol/:number` | メンバー詳細 | `idol_detail.ejs` |
| GET | `/idol/create` | 登録画面へ移動 | `/public/idol_new.html`へリダイレクト |
| GET | `/public/idol_new.html` | 登録フォーム表示 | 静的HTML |
| POST | `/idol` | メンバーを追加 | `idol.ejs` |
| GET | `/idol/edit/:number` | 編集フォーム表示 | `idol_edit.ejs` |
| POST | `/idol/update/:number` | データを更新 | `/idol/:number`へリダイレクト |
| GET | `/idol/delete/:number` | データを削除 | `/idol`へリダイレクト |

## 6. 各リソースの機能

### 6.1 一覧表示：GET `/idol`

`res.render("idol", { data: idols })`で配列をEJSへ渡す。画面上部にはCUTIE STREETの紹介文、特徴、代表曲を固定表示する。下部では`for...of`を使い、IDとメンバー名を一覧表示する。名前は`/idol/:number`へのリンク、「追加」は`/idol/create`へのリンクとする。

### 6.2 詳細表示：GET `/idol/:number`

`req.params.number`から添字を取得し、`idols[number]`を`idol_detail.ejs`へ渡す。管理番号、メンバー名、写真、メンバーカラー、生年月日、センター曲、紹介文を表示する。写真は`/public/images/<%= data.image %>`から読み込む。「編集」「削除」「一覧に戻る」のリンクを設ける。

### 6.3 新規登録画面：GET `/idol/create`

`res.redirect("/public/idol_new.html")`で固定HTMLフォームへ移動する。メンバー名、写真ファイル名、メンバーカラー、生年月日、センター曲、紹介文を入力し、`POST /idol`へ送信する。

### 6.4 新規登録：POST `/idol`

`req.body`で6項目を受け取り、`idols.length + 1`を管理番号として付け、`idols.push()`で追加する。追加後は`idol.ejs`で一覧を表示する。

### 6.5 編集画面：GET `/idol/edit/:number`

指定された`idols[number]`を`idol_edit.ejs`に渡し、現在の6項目を入力欄の`value`に表示する。更新ボタンから`POST /idol/update/:number`へ送信する。

### 6.6 更新：POST `/idol/update/:number`

`req.body`で受け取った6項目を`idols[number]`に代入する。管理番号`id`は変更しない。更新後は詳細画面`/idol/:number`へリダイレクトする。

### 6.7 削除：GET `/idol/delete/:number`

`idols.splice(req.params.number, 1)`で指定位置のメンバーを1件削除する。削除後は`/idol`へリダイレクトする。削除確認画面は設けていない。

## 7. 使用技術・制限事項

- JavaScript（ファイル先頭に`"use strict";`）、Node.js、Express、EJS、HTMLを使用する。
- POSTフォームの値は`express.urlencoded({ extended: true })`で解析し、`req.body`から取得する。
- 写真のアップロード機能はない。画像は事前に`public/images/`へ保存し、登録・編集時はファイル名を入力する。
- 画像ファイルが存在しない場合は写真が表示されない。
- データはメモリ上の配列で管理するため、サーバ再起動時に追加・更新・削除の結果は失われる。
- 削除後に`idols.length + 1`で新規IDを採番すると、既存IDと重複する場合がある。
- 現在の実装では、存在しない添字や不正な入力値に対する厳密な検証は行っていない。
- 写真を公開リポジトリへ置く際は、利用許諾・著作権を確認する。

## 8. ソースコード

GitHubリポジトリ：<https://github.com/citarata/webpro_06.git>

提出前に、実際のプログラムと仕様書が一致し、最新の変更がGitHubに反映されていることを確認する。
