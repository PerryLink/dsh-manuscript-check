# dsh-manuscript-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**面向 DeepSeek Harness 的投稿前稿件與材料包檢查清單：章節、聲明、CONSORT／STROBE／PRISMA 起步覆蓋率與目錄掃描。**

![dsh-manuscript-check 工具結果卡片](docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png)

### 先試這一句

> 使用規範 `"auto"` 對 `./manuscript.md` 執行 `manuscript_check`，再對 `./submission/` 執行 `submission_pack`。

## 概述

`dsh-manuscript-check` 針對稿件草稿與投稿目錄執行確定性投稿前自查。外掛能以精確字元範圍定位標準 IMRaD 章節與各類聲明，檢查 **CONSORT**、**STROBE** 與 **PRISMA** 起步條目覆蓋率（14–18 項），掃描投稿資料夾中的投稿信、編號圖表（標記跳號缺口）、表格與補充材料，並支援選用的 REP v1 證據留存。

## 快速開始

在 DeepSeek Harness 設定檔中安裝 `dsh-research-core` 與 `dsh-manuscript-check`：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

可在對話中直接嘗試：`Run manuscript_check on ./manuscript.md with guideline "auto", then run submission_pack on ./submission/`。如需一次核查多套報告規範，請使用 `reporting_check`。

## 核心能力

- **稿件與單一規範檢查（`manuscript_check`）**：偵測標準章節（標題、摘要、引言、方法、結果、討論、結論）與聲明（倫理、同意書、基金、利益衝突、資料可用性、作者貢獻、註冊號），並評估 `manuscript`（14 項，目標 80%）、`consort`（18 項，75%）、`strobe`（16 項，75%）、`prisma`（17 項，75%）或 `auto`。
- **多規範扁平缺項清單（`reporting_check`）**：同時篩查多套報告規範，輸出可直接貼入投稿清單的扁平缺項與補齊建議。
- **投稿目錄稽核（`submission_pack`）**：掃描投稿資料夾中的稿件、投稿信、編號圖片（捕捉如 Figure 1 → Figure 3 的跳號）、表格、補充材料與聲明，匯出 JSON 與 Markdown 報告。

## 運作流程

![dsh-manuscript-check 分析與材料包掃描流程](docs/assets/dsh-manuscript-check-flow-v5-light.svg)

1. `manuscript_check` 驗證路徑位於 `workspaceRoot` 內並在讀取前強制檢查位元組上限，再拆分章節並匹配規範樣式。
2. 命中條目會記錄精確字元偏移，缺漏條目附帶具體補齊建議並支援選用 REP v1 證據留存。
3. `submission_pack` 僅檢視目標目錄中的檔名而不移動或重新命名任何檔案，並於 `<root>` 下輸出 JSON 與 Markdown 報告。

## 指令、工具與介面

| 工具 | 用途 |
| --- | --- |
| `manuscript_check` | 檢查稿件章節、聲明與單一規範（`manuscript`、`consort`、`strobe`、`prisma` 或 `auto`） |
| `reporting_check` | 同時評估多套報告規範並輸出扁平缺項清單 |
| `submission_pack` | 掃描投稿目錄中的稿件、投稿信、編號圖片、表格、補充材料與聲明 |

## 設定

覆蓋率目標、字元上限、留存選項與錯誤碼詳見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **稿件唯讀與讀前位元組上限**：絕不修改、轉換或重新命名投稿檔案；強制 `realpath` 邊界並在載入記憶體前拒絕超大檔案。
- **關鍵字存在而非合規裁定**：起步清單（14–18 項）僅檢查關鍵字出現而非方法學充分性，不能取代官方 CONSORT／STROBE／PRISMA 清單或期刊格式規範。
- **僅支援純文字格式**：接受 `.md`、`.txt` 與 `.tex`；PDF 請先以 `dsh-doc-anchor` 擷取，DOCX 請先轉換。

## 相容性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node.js `^24.22.3 || >=26.13.1` · 作業系統：Windows / macOS / Linux · 授權：Apache-2.0

## 擴充與進階用法

- **合成基準測試**：針對配套的 `dsh-research-bench` 稿件資料集執行 `pnpm run bench:manuscripts`，可離線重現精確率與召回率指標。

## 常見問題

**覆蓋率低於 75% 或 80% 會被視為報錯嗎？**
不會。系統只會標示為「低於目標」，方便你逐項確認哪些缺項實際適用於你的研究設計。

**`submission_pack` 會重新命名或整理我的圖片檔案嗎？**
不會。它嚴格唯讀，僅回報缺失檔案或圖片編號缺口。

## 生態與互通

`dsh-manuscript-check` 已收錄於 `dsh-research-pack`，並可與 `dsh-research-core`、`dsh-doc-anchor`、`dsh-cite-verify`、`dsh-claim-verify` 及 `dsh-academic-workbench` 搭配使用。完整外掛家族見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm build
```

採用 [Apache-2.0 License](LICENSE) 授權。社群外掛，與 DeepSeek 無官方隸屬關係。
