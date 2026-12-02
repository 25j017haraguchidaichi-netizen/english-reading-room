# 英語の読書室

Chromeで `index.html` を直接開きます。作品一覧ではジャンルと難易度を組み合わせて絞り込めます。語数は英文本文から自動で数えます。短い作品から順に表示します。

## データファイル

- `works.js`、`translations.js`、`sentenceTranslations.js` は初期3作品の本文と翻訳です。
- `additionalWorks.js` は追加作品の登録先です。ジャンル別の `*Works.js` と長編の `keplerWork.js` に追加作品があります。
- `catalog.js` は両形式を読み取り、ジャンル・難易度・語数を一覧に渡します。
- `index.html`、`app.js`、`styles.css` は画面と操作を担当します。

## 作品を追加する

1. 該当ジャンルのファイルに `additionalWorks.push({ ... })` を追加します。別ファイルにする場合は、`index.html` で既存の作品データと同じ場所に `defer` 付きで読み込み、`catalog.js` より前に置きます。
2. 重複しない小文字の英数字とハイフンの `id`、英語の `title`、日本語の `description`、`genre`、`level` を設定します。選択できるジャンルと難易度は `catalog.js` にあります。
3. `paragraphs` に段落の配列を並べます。各段落には `[英文, 文の日本語訳, 語句訳の配列]` を文順に並べます。文末はピリオド・疑問符・感嘆符のいずれかにします。
4. 語句訳を `[開始位置, 終了位置, 原語, 日本語訳]` で登録します。位置は文頭を0とするJavaScriptの文字位置で、終了位置を含みません。熟語は空白を含めて1件で登録できます。

```js
additionalWorks.push({
  id: "example-id",
  title: "The Trail",
  description: "山道で進路を考える物語です。",
  genre: "冒険",
  level: "初級",
  paragraphs: [
    [
      ["Turn back.", "引き返してください。", [[0, 9, "Turn back", "引き返す"]]]
    ]
  ]
});
```

作品一覧への反映に `app.js` の変更は不要です。段落IDと文IDは各配列の並びから付与されます。一文訳と全文訳は同じ訳文を使います。英文を直した場合は語句訳の位置も確認し、Chromeの開発者コンソールに範囲不一致や未翻訳語の警告が出ていないことを確かめてください。
