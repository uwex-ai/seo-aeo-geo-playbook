#!/usr/bin/env node
// 依 dead-links.yaml（或 .json）改寫 Markdown／MDX 裡的失效連結。
// 用法：
//   node scripts/apply-dead-links.mjs <對照表> <內容資料夾> [--dry]
//   例：node scripts/apply-dead-links.mjs dead-links.yaml src/content/blog --dry
//
// 對照表格式（YAML 只支援這種簡單的「網址: 值」一行一條；複雜 YAML 請先轉 JSON）：
//   https://old.example.com/a: https://new.example.com/a   # 換網址
//   https://old.example.com/b: /brands/foo/                # 換成站內頁
//   https://old.example.com/c: ~                           # 拿掉連結、只留文字
//
// 規則：
// - 網域不分大小寫比對
// - 支援 [文字](網址) 與 [文字](網址 "標題")；不動圖片 ![]()
// - 換成站內品牌頁、而連結文字本身是舊網址時，文字改成「品牌頁」
// - 對照表裡沒有比對到的條目會印警告（原文可能已改）
//
// 如果你的文章是由腳本從原始稿產生的，請把同樣的邏輯放進產生腳本，
// 而不是直接改產出檔（重跑會被覆蓋）。
import fs from 'node:fs';
import path from 'node:path';

const [mapFile, contentDir, flag] = process.argv.slice(2);
if (!mapFile || !contentDir) { console.error('用法：node scripts/apply-dead-links.mjs <對照表> <內容資料夾> [--dry]'); process.exit(1); }
const dry = flag === '--dry';

const norm = (u) => { try { const x = new URL(u); x.hostname = x.hostname.toLowerCase(); return x.href; } catch { return u; } };

function loadMap(file) {
  const raw = fs.readFileSync(file, 'utf8');
  if (file.endsWith('.json')) return Object.entries(JSON.parse(raw));
  const out = [];
  for (const line of raw.split('\n')) {
    const s = line.replace(/\s+#.*$/, '').trim();
    if (!s || s.startsWith('#')) continue;
    const m = s.match(/^(https?:\/\/\S+?):\s+(.*)$/);
    if (!m) { console.error(`⚠ 看不懂這行：${line}`); continue; }
    const v = m[2].trim();
    out.push([m[1], v === '~' || v === 'null' || v === '' ? null : v]);
  }
  return out;
}

const MAP = new Map(loadMap(mapFile).map(([k, v]) => [norm(k), v]));
const used = new Set();
let fixed = 0;

const looksLikeUrl = (t) => /^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(t);
const rewrite = (text, url) => {
  const k = norm(url);
  if (!MAP.has(k)) return null;
  used.add(k); fixed++;
  const to = MAP.get(k);
  if (!to) return text;
  const label = to.startsWith('/') && looksLikeUrl(text) ? '品牌頁' : text;
  return `[${label}](${to})`;
};

function processFile(p) {
  const src = fs.readFileSync(p, 'utf8');
  const out = src.replace(/(?<!!)\[([^\]]*)\]\((\S+?)(?: "[^"]*")?\)/g, (m, text, url) => rewrite(text, url) ?? m);
  if (out !== src) {
    console.log(`${dry ? '[dry] ' : ''}改寫 ${p}`);
    if (!dry) fs.writeFileSync(p, out);
  }
}

function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(md|mdx)$/.test(f)) processFile(p);
  }
}
walk(contentDir);

const unused = [...MAP.keys()].filter((k) => !used.has(k));
console.log(`改寫 ${fixed} 處`);
if (unused.length) console.error(`⚠ 對照表有 ${unused.length} 條沒有比對到：\n  ${unused.join('\n  ')}`);
