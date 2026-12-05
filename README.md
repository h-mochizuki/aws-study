# AWS 資格学習ノート

AWS 認定試験の勉強用サイト（用語集・模試・成績管理）。現在は **SAA-C03** に対応。

## 使い方

`index.html` をブラウザで開くだけで使える（ビルドもサーバーも不要）。
成績や復習リストは、ブラウザの localStorage に保存される。

## 構成

```
index.html              画面の枠と script の読み込み
css/style.css           見た目
js/app.js               画面の切り替え・用語集・模試・成績
data/registry.js        試験の定義（試験名・試験時間・分野と配点）
data/saa/glossary.js    SAA 用語集
data/saa/questions.js   SAA 模擬問題
```

## 問題を追加する

`data/saa/questions.js` の配列に追加する。

```js
{
  id: "saa-031",            // 重複しない ID
  domain: 2,                // 分野番号（registry.js の domains）
  question: "問題文",
  choices: ["A", "B", "C", "D"],
  answer: [1],              // 正解の index（0 始まり）。2 つ以上なら複数選択問題になる
  explanation: "解説",
  related: ["rds"],         // 関連する用語の id（用語ページにリンクされる）
}
```

## 用語を追加する

`data/saa/glossary.js` の配列に追加する。

```js
{ id: "xxx", term: "名前", category: "カテゴリ", summary: "概要", points: ["ポイント"], related: ["id"] }
```

## 試験を追加する（SAA 合格後）

1. `data/registry.js` の `exams` にエントリを追加する（例: `dva`）
2. `data/dva/glossary.js` と `data/dva/questions.js` を作る（`window.AWS_STUDY.exams.dva.glossary = [...]`）
3. `index.html` に script タグを追加する

試験が 2 つ以上になると、トップページが試験を選ぶ画面に変わる。
