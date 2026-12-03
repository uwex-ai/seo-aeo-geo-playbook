// 在「該網域的首頁」開著的分頁裡執行（Chrome DevTools Console 或 Claude in Chrome 的 javascript 工具）。
// 同網域 fetch 不受 CORS 限制，看得到狀態碼、是否被轉回首頁、頁面標題。
// 把 L 換成 extract-links.mjs 輸出裡同一個網域的連結：[[編號, 網址], ...]
//
// 判讀：
// - 404／標題含「找不到、不存在、已下架」：頁面已移除
// - 轉回首頁：商品下架，店家把讀者丟回首頁（軟 404）
// - ERR：多半是轉到其他網域被 CORS 擋（例如整個網域改名、被轉賣），改用逐頁開啟確認
// 前端渲染的商店，fetch 拿到的 HTML 可能沒有商品資訊；看狀態碼與是否轉回首頁就好。
const L = [
  [0, 'https://shop.example.com/products/a'],
  [1, 'https://shop.example.com/products/b'],
];

const out = [];
await Promise.all(L.map(async ([i, u]) => {
  try {
    const r = await fetch(u, { credentials: 'omit' });
    const t = await r.text();
    const title = ((t.match(/<title[^>]*>([^<]*)/i) || [])[1] || '').trim().slice(0, 40);
    const home = r.redirected && new URL(r.url).pathname === '/';
    const notFound = r.status >= 400 || /頁面不存在|找不到|不存在|已下架|not found|404/i.test(title);
    out.push({ i, status: r.status, verdict: notFound ? '移除（404）' : home ? '轉回首頁（軟 404）' : r.redirected ? '轉址：' + r.url.slice(0, 60) : 'OK', title });
  } catch (e) {
    out.push({ i, status: 'ERR', verdict: '讀不到（可能轉到其他網域，改用逐頁開啟確認）' });
  }
}));
out.sort((a, b) => a.i - b.i);
console.table(out);
JSON.stringify(out.filter((x) => x.verdict !== 'OK'));
