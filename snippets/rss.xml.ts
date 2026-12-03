// RSS 訂閱檔（Astro endpoint）：讓 AI 爬蟲與 RSS 閱讀器更快發現新文章
// 不用 @astrojs/rss：不必新增套件、不動 lockfile。SITE／getPosts／postHref 換成你專案的
import { SITE } from '../config';
import { getPosts, postHref } from '../lib/posts';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const posts = await getPosts();
  const items = posts.map((p) => {
    const url = new URL(postHref(p), SITE.domain).href;
    return [
      '    <item>',
      `      <title>${esc(p.data.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${p.data.date.toUTCString()}</pubDate>`,
      p.data.summary ? `      <description>${esc(p.data.summary)}</description>` : '',
      p.data.category ? `      <category>${esc(p.data.category)}</category>` : '',
      '    </item>',
    ].filter(Boolean).join('\n');
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE.name)}｜${esc(SITE.tagline)}</title>
    <link>${SITE.domain}/</link>
    <atom:link href="${SITE.domain}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${esc(SITE.tagline)}</description>
    <language>zh-TW</language>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
