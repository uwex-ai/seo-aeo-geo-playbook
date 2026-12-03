// 在瀏覽器 DevTools Console（或 Claude in Chrome 的 javascript 工具）執行。
// 用途：找出「整個網站連不上」的連結（DNS 失效、關站）。
//
// 重要：
// - 請在 https://example.com 這類沒有 CSP 的頁面執行。你自己的網站若有 connect-src CSP，
//   所有 fetch 都會被擋，結果會全部誤判成死連結。
// - http:// 網址在 https 頁面會被 mixed content 擋掉，結果不準，請另外開頁確認。
// - mode: 'no-cors' 只能分辨「連得上／連不上」，看不到 404 或被轉回首頁（那些用 browser-same-origin-check.js）。
//
// 用法：把 LINKS 換成要檢查的網址（可貼 extract-links.mjs 的輸出），執行後回傳連不上的清單。

const LINKS = [
  // 'https://example-shop.com/',
];

const TIMEOUT_MS = 15000;
const dead = [];
await Promise.all(LINKS.map(async (url) => {
  if (url.startsWith('http://')) return; // 另外確認
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try { await fetch(url, { mode: 'no-cors', signal: ctrl.signal }); }
  catch (e) { dead.push({ url, error: e.name }); }
  clearTimeout(t);
}));
JSON.stringify(dead, null, 1);
