<div align="center">

<a href="https://legendmiss-l.github.io/LEGEND-HUD/">
  <img src="./.github/assets/hero-banner.png" alt="LEGEND HUD" width="100%" />
</a>

<br />

<p>
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest">
    <img src="https://img.shields.io/badge/Version-V1.3.8.4-5282ff?style=flat-square&labelColor=0d1017" alt="V1.3.8.4" />
  </a>
  <img src="https://img.shields.io/badge/Assetto%20Corsa-CSP%200.2%2B-1e2433?style=flat-square&labelColor=0d1017" alt="Assetto Corsa CSP" />
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/releases">
    <img src="https://img.shields.io/github/downloads/LegendMiss-L/LEGEND-HUD/total?style=flat-square&label=Downloads&color=1e2433&labelColor=0d1017" alt="Downloads" />
  </a>
</p>

<p>
  <a href="https://legendmiss-l.github.io/LEGEND-HUD/">官方頁面</a>
  &nbsp;/&nbsp;
  <a href="https://space.bilibili.com/589112310">Bilibili 主頁</a>
  &nbsp;/&nbsp;
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip">下載 V1.3.8.4</a>
  &nbsp;/&nbsp;
  <a href="./CHANGELOG.md">更新日誌</a>
  &nbsp;/&nbsp;
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/issues">問題回報</a>
</p>

</div>

**LEGEND HUD** 是一款專為 **Assetto Corsa (CSP)** 打造的現代化自訂 HUD，由 **LegendMiss** 製作與維護。  
介面乾淨、操作直覺、效能輕量——**26 個獨立視窗**皆可自由開關、縮放與拖曳排版，並支援**遊戲內一鍵增量熱更新**。

> [!NOTE]
> **開發預覽 · DEV PREVIEW**：目前處於持續迭代階段，偶發異常屬正常現象，歡迎透過 [Issues](https://github.com/LegendMiss-L/LEGEND-HUD/issues) 或 Bilibili 私訊回饋。

---

## 核心特色

- **26 個獨立視窗**：涵蓋駕駛遙測、賽況戰術、地圖警示與回放輔助，想開哪個就開哪個。
- **46 款品牌方向盤圖庫**：內建透明去背高清方向盤，按品牌分類挑選，也支援放入 `Custom/` 自行上傳。
- **遊戲內一鍵熱更新**：打開設定自動比對最新版本，可選擇立即更新或略過，**不會覆蓋你的自訂方向盤與路段資料**。
- **多語言 & 主題自由**：內建繁中 / 簡中 / English / Español / Português (BR)，支援深曜藍、純淨白等 7 套主題與配色碼分享。

---

## 方向盤圖庫

<div align="center">
  <a href="https://legendmiss-l.github.io/LEGEND-HUD/#wheels">
    <img src="./.github/assets/wheels-showcase.png" alt="方向盤圖庫" width="100%" />
  </a>
</div>

Moza (10) · Simagic (10) · Conspit (4) · PXN (5) · Fanatec (4) · Thrustmaster (3) · Logitech (2) · Asetek (3) · GSI (2) · Cube Controls (1) · 經典 (2)，另支援 `Custom/` 資料夾自由擴充。

---

## 26 個獨立視窗一覽

| 駕駛與遙測 (10) | 賽況與策略 (7) | 地圖與警示 (6) | 環境與輔助 (3) |
| :--- | :--- | :--- | :--- |
| 踏板遙測 | 排行榜 | 賽道地圖 | 天氣與耐力 |
| 獨立轉速燈 | 相對間距 | 局部小地圖 | 狀態膠囊條 |
| 獨立方向盤 | 進站 MFD | 盲區雷達 | 回放控制條 |
| 獨立油量 | 進站策略 | 快車提醒 | |
| 獨立煞車平衡 | 維修區限速 | 賽旗提示 | |
| 圈速計時 | 賽事提示 | 彎道提示 | |
| 即時時間差 | 發車燈 | | |
| 輪胎狀態 | | | |
| 車損示意圖 | | | |
| 燃油計算 | | | |

---

## 安裝與更新

### 新用戶首次安裝
1. 下載最新版 **[LEGEND-HUD-CN.zip](https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip)**（需安裝 CSP 0.2.0 或以上版本）。
2. 直接拖入 **Content Manager** 安裝，或解壓覆蓋至 Assetto Corsa 遊戲根目錄。
3. 進入賽道後，從右側應用欄開啟 **LEGEND Settings** 即可調整。

### 老用戶更新
- **V1.3.4 及以上版本**：直接在遊戲內 **「更新日誌」** 或 **「一般 → 關於」** 點擊 **「一鍵熱更新」** 即可完成升級。

> [!TIP]
> **更新前提醒**：建議先到遊戲內 **「一般 → 佈局方案」** 儲存或匯出目前佈局，避免更新後找不到原有排版。

---

## 近期更新摘要

### V1.3.8.4（最新 · 2027-01-01）
- 🔧 **修復右側欄切換閃退**：徹底解決「LEGEND 高級抽屜 ↔ 原生側邊列」切換崩潰與反覆重載問題。
- ⚡ **畫面與回放更流暢**：大幅降低回放時的 GPU 與 CPU 佔用，改善純白淺色主題文字與提示條對比度。
- ✨ **回放儲存按鈕**：回放控制條新增「儲存」按鈕，方便一鍵喚出原版儲存欄。

<details>
<summary><strong>V1.3.8</strong>（2027-01-01）— 原生回放控制、局部小地圖與踏板模組化</summary>

- 全面接入 AC 原生回放控制（暫停靜音無煙、多段倍速絲滑切換、聯動踏板方向盤）並修正聯機/進站回放排名。
- 新增獨立「局部小地圖」，徹底分開「跟隨車輛」與「局部放大」。
- 方向盤、油量、煞車平衡支援獨立拆分成浮動視窗，新增 3 套一鍵踏板預設。
- 輪胎新增「方式 E：外側中心擴散載荷倉」，天氣欄新增「豎向卡片」排版。
- 側欄重整為 4 大清晰分類，新增視窗預設居中開啟與越界一鍵找回。

</details>

<details>
<summary><strong>V1.3.7</strong>（2027-01-01）— 回放穩定性與性能最佳化</summary>

- 修復回放暫停畫面抖動、點擊繼續播放無反應及拖曳進度條異常。
- 修復回放模式下排行榜、相對間距、小地圖、天氣條與回放列排名錯亂。
- 降低回放縮略圖抓屏與毛玻璃模糊負載，穩固幀率。

</details>

<details>
<summary><strong>V1.3.6</strong>（2026-12-31）— 46 款方向盤與純淨白主題</summary>

- 方向盤圖庫由 33 款擴充至 **46 款**（新增 Conspit 全系、Asetek、GSI、Cube Controls 等）。
- 新增「純淨白 (淺色)」選單主題，官網同步支援深淺色聯動切換。

</details>

<details>
<summary><strong>V1.3.5</strong>（2026-12-31）— 更新卡片排版與交互修復</summary>

- 最佳化更新卡片排版，新增「暫不更新」選項；方向盤圖庫滾輪獨立不帶滾外層。
- 修復滑桿雙擊重設、自訂方向盤刪除按鈕、浮窗點擊穿透與多項排版問題。

</details>

<details>
<summary><strong>V1.3.4</strong>（2026-12-31）— 品牌方向盤圖庫與遊戲內熱更新首發</summary>

- 新增 33 款透明品牌方向盤圖庫，支援自訂資料夾擴充。
- 首發遊戲內自動檢查與一鍵增量熱更新功能。

</details>

完整紀錄請見 **[CHANGELOG.md](./CHANGELOG.md)**。

---

## 致謝 / Credits

- **CHN HUD** (by CH & CN) — https://www.overtake.gg/downloads/chn-hud.78851/
- **CMRT Essential / Complete HUD** (by CMRT Group)
