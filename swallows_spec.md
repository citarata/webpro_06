# ヤクルトスワローズ紹介システム 開発者向け仕様書

## 1. システムの概要

ヤクルトスワローズの「個人的ベストナイン＋α」に選んだ選手を一覧表示し、各選手の詳細情報を閲覧できるWebアプリケーションである。選手情報の新規登録、編集、削除にも対応し、詳細画面には選手の写真を表示する。

Node.jsとExpressでHTTPリクエストを処理し、固定の新規登録フォームはHTML、データに応じて変わる一覧・詳細・編集画面はEJSで表示する。データはデータベースではなく、`app5.js`内の配列`swallows`に保存する。

## 2. データ構造

配列名：`swallows`。各要素は選手1人分のオブジェクトである。初期状態では10人分のデータを持つ。写真は`public/images/`に事前配置し、配列には画像ファイル名を記録する。

| 項目名 | 型 | 内容 |
|---|---|---|
| `id` | Number | 選手データの管理番号 |
| `name` | String | 選手名 |
| `number` | String | 背番号 |
| `position` | String | ポジション |
| `profile` | String | 選手の紹介文 |
| `image` | String | `public/images/`内の画像ファイル名（例：`yamano.jpg`） |

`id`はデータ中の管理番号であり、URLの`:number`は配列の添字（0から開始）を示す。両者は同じ値とは限らない。

## 3. ファイル構成

| ファイル | 役割 |
|---|---|
| `app5.js` | データ保持、URLごとの処理、CRUD処理 |
| `views/swallows.ejs` | 選手一覧画面 |
| `views/swallows_detail.ejs` | 選手詳細画面 |
| `views/swallows_edit.ejs` | 選手編集画面 |
| `public/swallows_new.html` | 新規登録フォーム |
| `public/images/` | 選手写真の保存場所 |

## 4. ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> list: GET /swallows
    state "一覧 /swallows" as list
    state "詳細 /swallows/:number" as detail
    state "登録画面 /public/swallows_new.html" as create
    state "登録処理 POST /swallows" as postCreate
    state "編集 /swallows/edit/:number" as edit
    state "更新処理 POST /swallows/update/:number" as update
    state "削除処理 GET /swallows/delete/:number" as del
    list --> detail: 選手名をクリック
    list --> create: 追加をクリック（/swallows/create経由）
    create --> postCreate: 登録
    create --> list: 一覧に戻る
    postCreate --> list: 一覧を描画
    detail --> edit: 編集
    edit --> update: 更新
    edit --> detail: 詳細に戻る
    update --> detail: リダイレクト
    detail --> del: 削除
    del --> list: リダイレクト
    detail --> list: 一覧に戻る
```

## 5. HTTPメソッドとリソース名

| メソッド | リソース名 | 機能 | 応答・遷移先 |
|---|---|---|---|
| GET | `/swallows` | 一覧表示 | `swallows.ejs` |
| GET | `/swallows/:number` | 詳細表示 | `swallows_detail.ejs` |
| GET | `/swallows/create` | 新規登録画面へ移動 | `/public/swallows_new.html`へリダイレクト |
| GET | `/public/swallows_new.html` | 新規登録フォームを表示 | 静的HTML |
| POST | `/swallows` | 新規登録 | `swallows.ejs` |
| GET | `/swallows/edit/:number` | 編集画面表示 | `swallows_edit.ejs` |
| POST | `/swallows/update/:number` | 更新 | `/swallows/:number`へリダイレクト |
| GET | `/swallows/delete/:number` | 削除 | `/swallows`へリダイレクト |

## 6. 各リソースの機能

### 6.1 一覧表示：GET `/swallows`

`swallows`配列を`data`として`swallows.ejs`に渡す。EJSの`for...of`で各選手のIDと名前を表示し、名前を配列の添字に対応した詳細ページへのリンクにする。「追加」リンクは`/swallows/create`へ移動する。

### 6.2 詳細表示：GET `/swallows/:number`

`req.params.number`で配列の添字を受け取り、`swallows[number]`を取得する。`swallows_detail.ejs`でID、名前、背番号、ポジション、紹介文、写真を表示する。写真は`<img src="/public/images/<%= data.image %>">`で参照する。「編集」「削除」「一覧に戻る」のリンクを設ける。

### 6.3 新規登録画面：GET `/swallows/create`

`res.redirect()`により`/public/swallows_new.html`へ移動する。フォームには名前、背番号、ポジション、紹介文、写真ファイル名の入力欄があり、`method="POST"`で`/swallows`へ送信する。各入力欄は`required`で必須入力となっている。

### 6.4 新規登録：POST `/swallows`

`req.body`から5項目（`name`、`number`、`position`、`profile`、`image`）を取得し、`id`に`swallows.length + 1`を設定したオブジェクトを`swallows.push()`で追加する。その後、`swallows.ejs`で一覧を表示する。

### 6.5 編集画面：GET `/swallows/edit/:number`

`swallows[number]`を`swallows_edit.ejs`へ渡し、現在の名前、背番号、ポジション、紹介文、写真ファイル名をフォームの初期値として表示する。フォームの送信先は`POST /swallows/update/:number`である。

### 6.6 更新：POST `/swallows/update/:number`

`req.body`から受け取った5項目で`swallows[number]`の各プロパティを更新する。`id`は変更しない。更新後は`/swallows/:number`へリダイレクトする。

### 6.7 削除：GET `/swallows/delete/:number`

`swallows.splice(req.params.number, 1)`で指定位置のデータを1件削除する。削除後は`/swallows`へリダイレクトする。現在の実装では削除確認画面はない。

## 7. 使用技術と制限事項

- JavaScript（`"use strict";`）、Node.js、Express、EJS、HTMLを使用する。
- `express.urlencoded({ extended: true })`によりPOSTフォームの値を`req.body`で取得する。
- 写真のアップロード機能はなく、画像ファイルをあらかじめ`public/images/`に置き、登録・編集画面ではそのファイル名を入力する。存在しないファイル名を指定すると画像は表示されない。
- 写真を公開・GitHubへ登録する際は、画像の利用許諾や著作権を確認する。
- データはメモリ上の配列に保存するため、サーバを再起動すると登録・編集・削除の結果は失われ、初期データに戻る。
- 現在の実装では、存在しない添字へのアクセスや入力値の妥当性を厳密に検査していない。
- 新規登録のIDは配列長から決めるため、削除後の追加で既存IDと重複する場合がある。

## 8. ソースコード

GitHubリポジトリ：<https://github.com/citarata/webpro_06.git>

※提出前に、このリポジトリに最新のソースコードと仕様書が反映されていることを確認する。

※写真機能は、`image`項目を追加し、登録・更新フォームから画像ファイル名を扱う実装に基づく。実際の画像ファイル名は配置した写真に合わせる。
