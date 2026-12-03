# SEO / AEO / GEO Playbook

讓網站被 Google 找到（SEO）、被 AI 摘要直接拿來回答（AEO）、被 ChatGPT／Claude／Gemini／Grok 引用（GEO）的一套可重複流程。

從 wesleypaul.com（育兒部落格，Astro + Cloudflare Pages）2026-11～12 的實戰整理出來，專案專屬的設定都拿掉了，只留實例當範例，換一個網站也能照做。

## 怎麼用

**在 Claude Code 裡**：把 `.claude/skills/seo-aeo-geo/` 複製到你專案的 `.claude/skills/`，然後說「跑一次 SEO/AEO/GEO 檢測」或「這篇文章做 GEO 優化」。Skill 本身就含精簡規則；要用到腳本與範本時，把 `scripts/`、`templates/`（想看完整說明再加 `playbook/`）一起複製到專案根目錄。

**自己照著做**：從 `playbook/00-總覽.md` 開始。

## 內容

| 路徑 | 是什麼 |
|---|---|
| `playbook/00-總覽.md` | 整個循環、先後順序、每一步的產出 |
| `playbook/01-技術稽核.md` | 一次性技術檢查表（索引、sitemap、robots、schema、RSS、分析） |
| `playbook/02-AI引用檢測.md` | 用真實提問測五家 AI 有沒有引用你；每家 AI 的資料來源 |
| `playbook/03-Search-Console.md` | 索引報表怎麼判讀、要求建立索引的配額、生成式 AI 報表、IG 平台資源 |
| `playbook/04-內容GEO改寫.md` | FAQ、比較表、更新日期、摘要；什麼該改、什麼不要動 |
| `playbook/05-連結檢查.md` | 站外死連結怎麼抓（包含軟 404）、怎麼修而不碰原始稿 |
| `playbook/06-Schema與站點訊號.md` | WebSite／Person／FAQPage／dateModified／RSS／OG 的最小集合 |
| `playbook/07-每月監測.md` | 排程任務怎麼設、報告格式 |
| `playbook/08-踩過的坑.md` | 實戰中出錯、被使用者退回的做法 |
| `templates/` | 報告範本：AI 引用檢測、GSC 基準、連結檢查、排程提示詞、PR 描述 |
| `scripts/` | 抽站外連結、瀏覽器內檢查連結、套用死連結對照表 |
| `snippets/` | FAQ 元件（Astro）、JSON-LD 範例、RSS endpoint |

## 核心原則（每次都適用）

1. **先量再改。** 改任何東西前，先用真實提問測一輪五家 AI，記下誰引用了誰。改完過一陣子再測同樣的題目。
2. **只寫原文有的事實。** FAQ、比較表、摘要都從作者自己寫過的內容抽出來，不補數字、不推論。AI 引用的是「真的用過的人的細節」。
3. **用作者的口吻。** FAQ 答案要像作者在講話，不要像客服。
4. **不改標題、不加一堆問句小標。** 隱形的訊號（schema、description、FAQ 區塊）可以加，看得見的品牌與標題先問過作者。
5. **改內容走 PR、兩次 QE。** 建置＋檢查跑兩次（第二次清快取重建），ERROR 0 才給人審。
6. **改完送重新索引。** Google 舊標題會卡很久，不送就不會換。

## 授權

MIT，見 [LICENSE](LICENSE)。
