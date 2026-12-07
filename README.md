# GENMU GAMES Official Website

インディーゲーム制作ブランド **GENMU GAMES（幻夢ゲームズ）** の公式サイト（GitHub Pages）です。

- **公開URL**：https://genmugames.github.io/
- **言語別直リンク**：
  - 日本語：https://genmugames.github.io/?lang=ja
  - English：https://genmugames.github.io/?lang=en
  - 한국어：https://genmugames.github.io/?lang=ko

---

## 今後の更新・運用メモ

### 1. Steam / Discord / itch.io / Press Kit のURLを追加するとき
`main.js` の先頭にある `SITE_CONFIG.links` の空欄（`""`）にURLを書き込むだけで、自動的に「準備中」からクリック可能なボタンへ切り替わります。

```javascript
const SITE_CONFIG = {
  email: "genmugames.official@gmail.com",
  links: {
    x: "https://x.com/Genmu_Games",
    youtube: "https://www.youtube.com/@Genmu_Games",
    steam: "https://store.steampowered.com/app/...",
    itch: "https://genmugames.itch.io/...",
    discord: "https://discord.gg/...",
    presskit: "https://drive.google.com/..."
  }
};
```

### 2. 第2作・第3作を追加するとき
1. 新しい作品のサムネイル画像を `assets/` フォルダへ入れます（横長 16:9・JPG推奨）。
2. `main.js` の `WORKS` 配列に作品データを1ブロック追加します。

---

## ライセンス・権利情報
- 本サイト内のロゴ・デザイン・オリジナル文章・ゲームスクリーンショットの権利は **GENMU GAMES** に帰属します。
- Webフォントは Google Fonts（`Cinzel` / `Noto Serif JP` / `Noto Sans JP` / `Noto Sans KR` — いずれも SIL Open Font License 1.1・商用利用可）を使用しています。

