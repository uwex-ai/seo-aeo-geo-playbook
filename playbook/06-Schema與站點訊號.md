# 06 Schema 與站點訊號

範例在 `snippets/`。

## 最小集合

| 節點 | 放哪 | 重點 |
|---|---|---|
| `WebSite` | 全站 | `@id: /#website`、`name`、**`alternateName`**（社群帳號名、暱稱、英文名）、`publisher → /#person` |
| `Person`（或 `Organization`） | 全站 | `@id: /#person`、`alternateName`、`jobTitle`、`knowsAbout`、`sameAs`（IG、Threads、YouTube、Medium…） |
| `BlogPosting` | 文章 | `author → /#person`、`datePublished`、**`dateModified`**、`image` |
| `FAQPage` | 有 FAQ 的頁 | 一頁一份；問答要顯示在畫面上 |
| `BreadcrumbList` | 列表與內頁 | — |

## 讓「帳號名」也搜得到你的網站

情境：IG 帳號比網站紅，使用者搜帳號名卻找不到官網。

- **不要**改網站名稱或標題（作者會反對）。
- `WebSite.alternateName` 與 `Person.alternateName` 放帳號名、暱稱。
- 首頁 meta description 開頭寫「<帳號名>（IG @帳號）的…」。
- 社群個人簡介連回網站（加 UTM），舊平台舊文開頭連回新站。

## 其他訊號

- `<meta name="author">`
- `og:image` 加 `og:image:width`／`height`、`twitter:image`
- RSS：`/rss.xml` ＋ `<link rel="alternate" type="application/rss+xml">`。若不想動 lockfile，手寫一個 endpoint 就好（見 `snippets/rss.xml.ts`）。
- Cloudflare Web Analytics 是自動注入，HTML 裡看不到，稽核時別誤判為「沒有分析」。

## 驗證

- 建置後 grep `dist`：`"@type":"FAQPage"`、`"dateModified"`
- Google Rich Results Test、Schema.org Validator
