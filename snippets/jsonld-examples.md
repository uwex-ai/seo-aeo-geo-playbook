# JSON-LD 範例

把 `example.com`、名字、帳號換成你的。全站共用的節點用 `@id` 串起來，文章只放 `@id` 參照。

## WebSite ＋ Person（全站，放在 `<head>`）

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      "url": "https://example.com",
      "name": "example",
      "alternateName": ["品牌英文名", "社群暱稱", "ig_handle"],
      "description": "一句話說明這個網站",
      "inLanguage": "zh-Hant-TW",
      "publisher": { "@id": "https://example.com/#person" }
    },
    {
      "@type": "Person",
      "@id": "https://example.com/#person",
      "name": "作者名",
      "alternateName": ["暱稱", "社群名"],
      "url": "https://example.com",
      "jobTitle": "職稱",
      "knowsAbout": ["主題一", "主題二"],
      "sameAs": [
        "https://www.instagram.com/ig_handle/",
        "https://www.threads.com/@ig_handle",
        "https://medium.com/@old_account"
      ]
    }
  ]
}
```

## BlogPosting（文章）

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "文章標題",
  "description": "一兩句、含品牌名與實測細節的摘要",
  "datePublished": "2023-11-28",
  "dateModified": "2026-12-04",
  "author": { "@id": "https://example.com/#person" },
  "publisher": { "@id": "https://example.com/#person" },
  "image": "https://example.com/og/article.jpg",
  "mainEntityOfPage": "https://example.com/blog/slug/"
}
```

## FAQPage（有常見問答的頁面）

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "可以混著玩嗎？",
      "acceptedAnswer": { "@type": "Answer", "text": "可以，三個牌子完全相容……" }
    }
  ]
}
```

問答內容必須同時顯示在頁面上（`snippets/FAQ.astro` 會一起輸出）。

## `<head>` 其他標籤

```html
<meta name="author" content="作者名">
<meta property="og:image" content="https://example.com/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:image" content="https://example.com/og.jpg">
<link rel="alternate" type="application/rss+xml" title="RSS" href="/rss.xml">
```
