#!/usr/bin/env node
// 從建置後的 HTML 抽出所有站外連結，依網域分組。
// 用法：node scripts/extract-links.mjs <dist 資料夾> <你的網域> [輸出.json]
//   例：node scripts/extract-links.mjs site/dist example.com links.json
// 排除：自己的網域、社群、舊平台、App Store、導購轉址頁（/go/，依專案調整 SKIP_PAGE）。
// 輸出：{ links: [{ i, url, host, pages }], byHost: { host: [i, ...] } }
import fs from 'node:fs';
import path from 'node:path';

const [dist, ownDomain, out = 'external-links.json'] = process.argv.slice(2);
if (!dist || !ownDomain) {
  console.error('用法：node scripts/extract-links.mjs <dist> <你的網域> [輸出.json]');
  process.exit(1);
}

const SKIP_HOST = /(^|\.)(instagram\.com|facebook\.com|youtube\.com|youtu\.be|threads\.(net|com)|medium\.com|apps\.apple\.com|play\.google\.com|line\.me)$/i;
const SKIP_PAGE = /^\/go\//;   // 導購轉址頁，依專案調整

const found = new Map();   // url -> Set(pages)
function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) { walk(p); continue; }
    if (!f.endsWith('.html')) continue;
    const rel = path.relative(dist, path.dirname(p)).split(path.sep).join('/');
    const page = rel ? `/${rel}/` : '/';
    if (SKIP_PAGE.test(page)) continue;
    const html = fs.readFileSync(p, 'utf8');
    for (const m of html.matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"]+)"/g)) {
      const url = m[1].replace(/&amp;/g, '&');
      let host;
      try { host = new URL(url).hostname.toLowerCase(); } catch { continue; }
      if (host === ownDomain || host.endsWith('.' + ownDomain) || SKIP_HOST.test(host)) continue;
      if (!found.has(url)) found.set(url, new Set());
      found.get(url).add(page);
    }
  }
}
walk(dist);

const list = [...found].map(([url, pages], i) => ({ i, url, host: new URL(url).hostname.toLowerCase(), pages: [...pages].sort() }));
const byHost = {};
for (const l of list) (byHost[l.host] ||= []).push(l.i);
fs.writeFileSync(out, JSON.stringify({ links: list, byHost }, null, 1));

const multi = Object.entries(byHost).filter(([, ids]) => ids.length >= 2).length;
console.log(`站外連結 ${list.length} 個、網域 ${Object.keys(byHost).length} 個（${multi} 個網域有 2 個以上連結）→ ${out}`);
console.log('下一步：同網域 ≥2 個用 browser-same-origin-check.js，其餘先用 browser-probe.js 篩出連不上的網站');
