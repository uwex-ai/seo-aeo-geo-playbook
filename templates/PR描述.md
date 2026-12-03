## 改了什麼
- `<頁面>`：
  - 加「<比較表小標>」表（欄位：…）
  - 「<段落>」前加 N 題 FAQ（FAQPage schema）：<題目一句帶過>
- `updated: YYYY-MM-DD`
- 內容只用原文已有的事實；標題、小標沒動

## 為什麼
YYYY-MM-DD 檢測「<關鍵字>」：<平台> 沒引用；<AI 說了什麼值得注意的話>。

## 驗證
- 產生腳本重跑後，diff 只有本 PR 的檔案
- 建置 ×2（第二次清快取）＋ QE：ERROR 0
- dist：FAQPage、dateModified、table 都在

## 待確認
- <需要作者確認的事實>
