# おぼんdeごはんメニュー紹介システム 開発者向け仕様書

## 1. システムの概要

おぼんdeごはんのメニューをカテゴリー別に紹介するWebアプリケーションである。カテゴリー一覧から商品一覧、商品詳細へ移動でき、商品の新規登録、編集・更新、削除もできる。商品データは`app5.js`内の`menus`配列で保持する。

本システムはヤクルトスワローズ紹介システム、CUTIE STREET紹介システムと同じExpressアプリケーション内で動作する。CRUDのURL構造は他の2システムと統一する。

## 2. データ構造

配列名：`menus`。1要素が1商品を表すオブジェクトである。初期データは公式メニューに個別の税込価格が掲載された47商品を使用する。

| 項目 | 型 | 内容 |
|---|---|---|
| `id` | Number | 商品の管理番号 |
| `name` | String | 商品名 |
| `category` | String | 商品カテゴリー |
| `price` | Number | 税込価格（円） |
| `description` | String | 商品の紹介文 |

`description`は現在カテゴリー名を仮入力しているが、今後各商品の紹介文に変更する予定である。**項目名と型を変えず、文章の内容のみ変更するため、データ構造や処理方式は変更しない。**

カテゴリー一覧は別の配列`categories`で管理する。各要素はURL用の`key`と表示用の`name`を持つ。商品データの`category`は、`categories`の`name`と一致させる。

URLの`:number`は配列の添字（0から開始）であり、管理番号`id`とは異なる。

## 3. ファイル構成

| ファイル | 役割 |
|---|---|
| `app5.js` | 商品・カテゴリー配列とCRUD処理、カテゴリー別抽出 |
| `views/menu.ejs` | カテゴリー一覧 |
| `views/menu_category.ejs` | 選択カテゴリーの商品一覧 |
| `views/menu_detail.ejs` | 商品詳細 |
| `views/menu_edit.ejs` | 編集画面 |
| `public/menu_new.html` | 新規登録画面 |

## 4. ページ遷移図

```mermaid
stateDiagram-v2
    state "カテゴリー一覧 /menu" as list
    state "カテゴリー別一覧 /menu/category/:category" as category
    state "商品詳細 /menu/:number" as detail
    state "新規登録 /public/menu_new.html" as create
    state "登録処理 POST /menu" as add
    state "編集 /menu/edit/:number" as edit
    state "更新処理 POST /menu/update/:number" as update
    state "削除処理 GET /menu/delete/:number" as del
    [*] --> list
    list --> category: カテゴリー名をクリック
    category --> detail: 商品名をクリック
    category --> list: カテゴリー一覧に戻る
    list --> create: 追加（/menu/create経由）
    create --> add: 登録
    create --> list: 一覧に戻る
    add --> list: リダイレクト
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
| GET | `/menu` | カテゴリー一覧 | `menu.ejs` |
| GET | `/menu/category/:category` | カテゴリー別商品一覧 | `menu_category.ejs` |
| GET | `/menu/:number` | 商品詳細 | `menu_detail.ejs` |
| GET | `/menu/create` | 登録画面への移動 | `/public/menu_new.html`へリダイレクト |
| GET | `/public/menu_new.html` | 登録フォーム | 静的HTML |
| POST | `/menu` | 商品登録 | `/menu`へリダイレクト |
| GET | `/menu/edit/:number` | 編集画面 | `menu_edit.ejs` |
| POST | `/menu/update/:number` | 商品更新 | `/menu/:number`へリダイレクト |
| GET | `/menu/delete/:number` | 商品削除 | `/menu`へリダイレクト |

## 6. リソースごとの機能

### 6.1 カテゴリー一覧：GET `/menu`

`categories`配列を`menu.ejs`に渡し、カテゴリー名を一覧表示する。各カテゴリー名は`/menu/category/:category`へのリンクである。新規登録用の「追加」リンクはこの画面に置く。公式サイトへのリンクは画面には表示しない。

### 6.2 カテゴリー別一覧：GET `/menu/category/:category`

`req.params.category`からカテゴリーのキーを取得する。`categories`配列で対応する名称を求め、`menus`配列から同じカテゴリーの商品を取り出して`menu_category.ejs`へ渡す。商品名は詳細画面へのリンクとする。元の`menus`配列の添字を保持するため、カテゴリー抽出後も正しい商品詳細へ移動できる。

### 6.3 商品詳細：GET `/menu/:number`

`menus[number]`を`menu_detail.ejs`へ渡し、ID、商品名、カテゴリー、税込価格、紹介文を表示する。編集・削除・一覧へ戻るリンクを設ける。

### 6.4 新規登録画面：GET `/menu/create`

`/public/menu_new.html`へリダイレクトする。商品名、カテゴリー、価格、紹介文を入力して`POST /menu`へ送信する。

### 6.5 商品登録：POST `/menu`

`req.body`で入力値を受け取り、価格を`Number()`で数値化し、`menus.push()`で追加する。登録後はカテゴリー一覧へ戻る。既存カテゴリーに表示するにはカテゴリー名を`categories`の表示名と一致させる必要がある。

### 6.6 編集画面：GET `/menu/edit/:number`

`menus[number]`を`menu_edit.ejs`に渡し、現在の値をフォームに表示する。

### 6.7 商品更新：POST `/menu/update/:number`

`req.body`の値で対象商品の名前、カテゴリー、価格、紹介文を更新する。更新後は商品詳細へリダイレクトする。

### 6.8 商品削除：GET `/menu/delete/:number`

`menus.splice(req.params.number, 1)`で指定位置の商品を削除する。削除後はカテゴリー一覧へリダイレクトする。削除確認画面は設けていない。

## 7. ほかの2システムとの統一性

CRUDの基本リソース名は`/対象名`、`/対象名/:number`、`/対象名/create`、`/対象名/edit/:number`、`/対象名/update/:number`、`/対象名/delete/:number`で統一している。

本システムのみ、商品数が多くカテゴリーが複数あるため、`/menu/category/:category`という中間の一覧画面を設けた。これにより一覧から詳細への遷移が1段階増えるが、商品登録・編集・更新・削除の操作構造はほかの2システムと共通である。

## 8. 使用技術と制限事項

- Node.js、Express、EJS、HTML、JavaScriptを使用する。`app5.js`の先頭には`"use strict";`を置く。
- POSTデータは`express.urlencoded({ extended: true })`で受け取り、`req.body`を使用する。
- データはメモリ上の配列で管理するため、サーバ再起動時には追加・変更・削除の結果が失われる。
- 商品カテゴリーは文字列の完全一致で判定する。カテゴリー名を誤入力すると既存のカテゴリー一覧から商品を見つけられない。
- 削除後に配列長を利用して新規IDを採番すると、IDが重複する場合がある。
- 存在しない商品番号や不正な入力値について厳密な検証は行っていない。
- 公式ページには店舗ごとの提供差や価格変更の可能性がある。初期データはトッピング、セット追加料金、テイクアウト等を含まない。

## 9. ソースコードと参考資料

- ソースコード：[GitHubリポジトリ](https://github.com/citarata/webpro_06.git)
- メニュー名・価格の参考：[おぼんdeごはん公式サイト「メニュー紹介」](https://byo.co.jp/obon-de-gohan/menu.html)

提出前に、最新のソースコードがGitHubに登録されていることと、仕様書が実際の動作と一致していることを確認する。
