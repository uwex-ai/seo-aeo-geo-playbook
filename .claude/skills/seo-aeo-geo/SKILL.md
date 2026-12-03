---
name: seo-aeo-geo
description: 網站 SEO／AEO／GEO 優化：技術稽核、五家 AI 引用檢測、Search Console 索引與送索引、FAQ 與比較表改寫、站外死連結檢查、每月監測。使用者說「SEO 檢測」「AI 有沒有引用我」「GEO 優化這篇」「連結檢查」「送索引」時使用。
---

# SEO / AEO / GEO 優化

完整說明在這個 repo 的 `playbook/`。這份是執行時的精簡版。若專案裡沒有 `playbook/`，以下內容就是全部規則。

## 先判斷使用者要哪一段

| 使用者說 | 做 | 對應 |
|---|---|---|
| 「跑一次 SEO 檢測」「網站健檢」 | 技術稽核 → 出分數與待辦 | playbook/01 |
| 「AI 有沒有引用我」「用 ○○ 測各家 AI」 | AI 引用檢測 | playbook/02 |
| 「為什麼沒被索引」「送索引」 | GSC 索引報表拆解、要求建立索引 | playbook/03 |
| 「優化這篇」「補 FAQ」 | 診斷 → FAQ／比較表／更新日期 → PR | playbook/04 |
| 「檢查連結」 | 抽站外連結 → 瀏覽器檢查 → 對照表 PR | playbook/05 |
| 「每月追蹤」 | 建排程任務（綁使用者電腦） | playbook/07、templates/排程提示詞.md |

## 鐵則

1. **先量再改。** 改內容前先測五家 AI，記下誰引用了誰；報告用 `templates/AI引用檢測.md`。
2. **只用原文已有的事實。** FAQ、比較表、摘要不補數字、不推論；作者沒寫的就不寫。
3. **FAQ 用作者口吻**，4–6 題，一定有一題正面回答 AI 卡住的落差（例如官方年齡標示 vs 實際使用）；最後一題「哪裡買」寫清楚過去活動已結束、導站內頁。
4. **不改標題、不加問句小標、不改網站名稱。** 要被搜到用 `alternateName`、meta description。
5. **改內容走分支＋PR。** 建置＋QE 跑兩次（第二次清快取），ERROR 0 才開 PR；不 commit lockfile 的平台差異。
6. **回覆使用者時附上完整新增內容**（每一題問答全文、整張表），不要只說「加了 N 題」。
7. **merge 後送重新索引**，每天約 10 頁；PR 還沒部署前不要送。

## 五家 AI 怎麼測

- 題目不能出現網域或帳號名。每個關鍵字：原字一次＋真實語氣版本一次。
- Google：`google.com/search?q=…&hl=zh-TW&gl=tw&pws=0`；AI 模式加 `&udm=50`
- ChatGPT：`chatgpt.com/?temporary-chat=true`，**要登入**（未登入會卡死）
- Claude：`claude.ai/new?incognito`
- Gemini：`gemini.google.com/app` → 「開啟臨時對話」，可能要等 2 分鐘以上
- Grok：`grok.com` → 「切換到私人對話」，展開「N 個來源」
- 來源對照：Google AI／Gemini ← Google 索引；ChatGPT ← Bing＋Reddit；Claude ← Brave；Grok ← 大量部落格與電商
- 讀結果用 JS 抓連結與文字，不要一直截圖。遇到 Cloudflare 真人驗證、登入：停下來請使用者處理。

## Search Console 送索引（Claude in Chrome）

每頁都重新載入 GSC 首頁 → 點搜尋框 → 輸入網址 → Enter → 等 10 秒 → JS 點「要求建立索引」→ 等約 40 秒確認「已要求建立索引」。一個批次 2–3 頁，避免逾時。不要用 `inspect?id=` 直接開（會 404）。

## 連結檢查

1. `node scripts/extract-links.mjs <dist> <網域> links.json`
2. 雲端沙盒多半連不到外站 → 用使用者瀏覽器：
   - 同網域 ≥2 個：開該網域首頁，跑 `scripts/browser-same-origin-check.js`
   - 其他：在 `https://example.com` 上跑 `scripts/browser-probe.js`（自己網站的 CSP 會誤判）
3. 寫 `dead-links.yaml`：網域被轉走／關站 → `~`；商品改版 → 新網址；其他下架 → 站內品牌頁
4. 套用：`node scripts/apply-dead-links.mjs dead-links.yaml <內容資料夾>`；若文章由腳本產生，把邏輯放進產生腳本

## 交付

- 稽核、檢測、連結檢查的結果存成專案文件（範本在 `templates/`）
- 每個內容改動一個 PR，描述用 `templates/PR描述.md`
- 最後告訴使用者：結果一句話、PR 連結、需要他親自做的事
