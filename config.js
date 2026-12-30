// ===== サイト設定 =====
window.SITE_CONFIG = {
  siteName: "HTMMゲーム館",
  tagline: "ブラウザですぐ遊べる自作ゲーム集",
  githubUser: "32miya",

  // GitHub Pages を有効にしたリポジトリを自動で一覧に追加する（新しく見つかったものは「準備中」で表示）
  autoDiscover: true,
  // 自動追加しないリポジトリ名
  exclude: ["32miya.github.io", "GRQBGM", "game-portal", "prague-castle-sanpo"],

  // シリーズ（トップページで1枚のカードにまとめる）。name は games.json のジャンルの先頭、hub は入口ページのID
  series: [
    { name: "お城さんぽ", hub: "oshiro", unit: "城" },
    { name: "世界さんぽ", hub: "sekai", unit: "か所" }
  ],

  // ゲームを新しいタブで開く（false にすると同じタブで開く）
  openInNewTab: true,

  // ===== プレイ回数・コメント・管理設定の保存先（Google Apps Script のウェブアプリURL）=====
  // 例: "https://script.google.com/macros/s/XXXXXXXX/exec"
  // 空のままだと「デモモード」（この端末の中だけで数える・管理画面は使えない）になります。
  apiUrl: "https://script.google.com/macros/s/AKfycbxaN6ja1H9Qhnat72fOF8yjHkKmw8X_fkdwrt_E8rYD81Fo6xgzXdZSo3fE1bZo8Wz9Pg/exec"
};
