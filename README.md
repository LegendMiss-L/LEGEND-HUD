<div align="center">

<a href="https://legendmiss-l.github.io/LEGEND-HUD/">
  <img src="./.github/assets/hero-banner.png" alt="LEGEND HUD" width="100%" />
</a>

<br />

<p>
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest">
    <img src="https://img.shields.io/badge/Version-V1.4.1-4c76f5?style=flat-square&labelColor=0a0b0f" alt="V1.4.1" />
  </a>
  <img src="https://img.shields.io/badge/Assetto%20Corsa-CSP%200.2%2B-171b26?style=flat-square&labelColor=0a0b0f" alt="Assetto Corsa CSP" />
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/releases">
    <img src="https://img.shields.io/github/downloads/LegendMiss-L/LEGEND-HUD/total?style=flat-square&label=Downloads&color=171b26&labelColor=0a0b0f" alt="Downloads" />
  </a>
</p>

<p>
  <a href="https://legendmiss-l.github.io/LEGEND-HUD/">官方網站</a>
  &nbsp;&middot;&nbsp;
  <a href="https://space.bilibili.com/589112310">Bilibili</a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip">下載 V1.4.1</a>
  &nbsp;&middot;&nbsp;
  <a href="./CHANGELOG.md">更新紀錄</a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/issues">問題回報</a>
</p>

<p>專為 <strong>Assetto Corsa (CSP)</strong> 打造的現代化自訂遙測 HUD。<br />26 個獨立視窗自由組合，支援 46 款品牌方向盤與遊戲內增量熱更新。</p>

</div>

---

## 核心架構

| **26 個獨立視窗** | **46 款品牌方向盤** |
| :--- | :--- |
| 涵蓋駕駛遙測、賽況策略、地圖警示與回放輔助，所有視窗皆支援獨立開關、縮放與拖曳排版。 | 內建 512×512 透明去背高清方向盤，按品牌分類瀏覽，並支援 `Custom/` 資料夾自行擴充。 |
| **遊戲內增量熱更新** | **6 語言與 7 套選單主題** |
| 開啟設定自動比對版本，可選擇立即更新或略過，保留自訂方向盤與路段資料。 | 支援繁體中文、簡體中文、English、Español、Português (BR)、Русский，內建深曜藍與純淨白等主題及配色分享。 |

---

## 方向盤圖庫

<div align="center">
  <a href="https://legendmiss-l.github.io/LEGEND-HUD/#wheels">
    <img src="./.github/assets/wheels-showcase.png" alt="方向盤圖庫" width="100%" />
  </a>
</div>

`Moza (10)` · `Simagic (10)` · `Conspit (4)` · `PXN (5)` · `Fanatec (4)` · `Thrustmaster (3)` · `Logitech (2)` · `Asetek (3)` · `GSI (2)` · `Cube Controls (1)` · `經典 (2)`

---

## 模組清單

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

1. **首次安裝**：下載最新版 [LEGEND-HUD-CN.zip](https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip)（需安裝 CSP 0.2.0 或以上），拖入 **Content Manager** 安裝，或解壓覆蓋至 Assetto Corsa 根目錄。
2. **進入遊戲**：於賽道右側應用欄開啟 **LEGEND Settings** 即可調整。
3. **版本升級**：V1.3.4 及以上用戶可直接在遊戲內 **「更新日誌」** 一鍵熱更新。

> [!TIP]
> 更新前建議先在 **「一般 → 佈局方案」** 儲存或匯出目前佈局，避免更新後找不到原有排版。

---

## 近期版本

### V1.4.1 · `2027-01-03`

- **耐力賽排行榜與相對間距更清楚**：修好長距離下顯示一堆假 `+0.0`、`∞` 和紅字發糊的問題；差距超過 1 分鐘自動改為 `+1:22` 顯示，套圈更直觀，進站策略也不再把落後幾圈的慢車錯算成掉名次。
- **盲區雷達自訂更豐富**：新增自動顯示距離、整體透明度、最低啟用車速、維修區自動隱藏、只看左右與後方、貼近預警靈敏度；修好沒車時彈出空雷達和立交橋上下層誤報。
- **看回放與跑耐力賽更穩定**：看回放或觀戰隊友時，不再清空自己的最佳圈時間差，也不再亂彈最快圈、賽旗、車損、發車燈和限速牌；長賽道時間差更精準，發車等待不再提前算駕駛時長。
- **方案改名與操作更順手**：修好佈局方案改名儲存無效、再點一下字變小變模糊的問題，在側邊列搜尋打字時不會誤觸發快捷鍵。

<details>
<summary><strong>V1.4.0</strong> · 2027-01-02 — 燃油計算更準、免開加速更新與新版相容</summary>

- **燃油計算更準確**：只按跑滿一整圈的正常飛行圈計算油耗，不再因半圈、進站或看回放算錯油量；觀戰隊友不丟紀錄，限時賽最後一圈不再少算油。
- **國內免開加速也能一鍵更新**：新增多條國內外加速線路並自動記住最快節點，遊戲內直接更新更快更穩。
- **新版 CSP 相容性修復**：解決部分 CSP 0.3.x 玩家安裝後進遊戲找不到圖示或沒啟動的問題。
- **以後更新不再丟佈局**：固定應用名稱為 `LEGEND HUD`，後續升級自動記住所有視窗位置和開關。

</details>

<details>
<summary><strong>V1.3.9</strong> · 2027-01-02 — 新增俄語、選單更精緻與回放升級</summary>

- **新增俄語介面**：完整支援繁中、簡中、英語、西語、葡語、俄語共 6 種語言。
- **設定選單更精緻順滑**：升級毛玻璃質感、品牌字體與切換動效，並改善純白淺色主題下的轉速燈預覽和文字清晰度。
- **回放控制條更省心**：新增防誤觸鎖定按鈕與一鍵儲存按鈕，拖進度條不再誤拽踏板，回放更流暢。
- **右側邊列更穩**：修好關閉所有視窗後側欄打不開，以及切換原版側欄異常的問題。

</details>

<details>
<summary><strong>V1.3.8</strong> · 2027-01-01 — 原生回放控制、局部小地圖與踏板模組化</summary>

- 全面接入 AC 原生回放指令（暫停靜音無煙、多段倍速絲滑切換、聯動踏板方向盤）並修正聯機與進站回放排名。
- 新增獨立「局部小地圖」，徹底拆分「跟隨車輛」與「局部放大」。
- 方向盤、油量、煞車平衡支援獨立拆分為浮動視窗，新增 3 套一鍵踏板預設與背景框開關。
- 輪胎新增「方式 E：外側中心擴散載荷倉」；天氣列新增「豎向卡片」排版與一鍵分段切換。
- 側欄重整為 4 大分類，新增視窗預設居中開啟與越界一鍵找回。

</details>

<details>
<summary><strong>V1.3.7</strong> · 2027-01-01 — 回放穩定性與效能最佳化</summary>

- 修復回放暫停畫面抖動、點擊繼續播放無反應及拖曳進度條異常。
- 修復回放模式下排行榜、相對間距、小地圖、天氣條與回放列排名錯亂。
- 降低回放縮略圖抓屏與毛玻璃模糊負載，穩固回放幀率。

</details>

<details>
<summary><strong>V1.3.6</strong> · 2026-12-31 — 46 款方向盤與純淨白主題</summary>

- 方向盤圖庫由 33 款擴充至 46 款（新增 Conspit 全系、Asetek、GSI、Cube Controls 等）。
- 新增「純淨白 (淺色)」選單主題，官網同步支援深淺色聯動切換。

</details>

<details>
<summary><strong>V1.3.5</strong> · 2026-12-31 — 更新卡片排版與交互修復</summary>

- 最佳化更新卡片排版，新增「暫不更新」選項；方向盤圖庫滾輪獨立不帶動外層頁面。
- 修復滑桿雙擊重設、自訂方向盤刪除按鈕、浮窗點擊穿透與多項排版問題。

</details>

<details>
<summary><strong>V1.3.4</strong> · 2026-12-31 — 品牌方向盤圖庫與遊戲內熱更新首發</summary>

- 新增 33 款透明品牌方向盤圖庫，支援自訂資料夾擴充。
- 首發遊戲內自動檢查與一鍵增量熱更新功能。

</details>

完整紀錄請見 [CHANGELOG.md](./CHANGELOG.md)。

---

## 狀態與致謝

- **開發狀態**：目前處於開發預覽（DEV PREVIEW）階段，歡迎透過 [Issues](https://github.com/LegendMiss-L/LEGEND-HUD/issues) 回報問題。
- **參考致謝**：[CHN HUD](https://www.overtake.gg/downloads/chn-hud.78851/) (by CH & CN) · CMRT Essential / Complete HUD (by CMRT Group)
