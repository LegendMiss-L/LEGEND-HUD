<div align="center">

<a href="https://legendmiss-l.github.io/LEGEND-HUD/">
  <img src="./.github/assets/hero-banner.png" alt="LEGEND HUD" width="100%" />
</a>

<br />

<p>
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest">
    <img src="https://img.shields.io/badge/Version-V1.3.5-5282ff?style=flat-square&labelColor=0d1017" alt="V1.3.5" />
  </a>
  <img src="https://img.shields.io/badge/Assetto%20Corsa-CSP-1e2433?style=flat-square&labelColor=0d1017" alt="Assetto Corsa CSP" />
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/releases">
    <img src="https://img.shields.io/github/downloads/LegendMiss-L/LEGEND-HUD/total?style=flat-square&label=Downloads&color=1e2433&labelColor=0d1017" alt="Downloads" />
  </a>
</p>

<p>
  <a href="https://legendmiss-l.github.io/LEGEND-HUD/">官方頁面</a>
  &nbsp;/&nbsp;
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip">下載 V1.3.5</a>
  &nbsp;/&nbsp;
  <a href="./CHANGELOG.md">更新紀錄</a>
  &nbsp;/&nbsp;
  <a href="https://github.com/LegendMiss-L/LEGEND-HUD/issues">問題回報</a>
</p>

</div>

適用於 **Assetto Corsa (CSP)** 的自訂 HUD，由 **LEGEND** 製作與維護。所有視窗皆可獨立開關、縮放與拖曳排版。

## 主要功能

- **22 個獨立模組** — 涵蓋踏板、轉速燈、輪胎負荷、排行榜、進站 MFD、雷達與地圖等常用介面。
- **方向盤圖庫** — 內建 33 款透明去背方向盤，依品牌分類瀏覽，也支援放入 `Custom/` 自行擴充。
- **遊戲內更新** — 開啟設定會自動檢查新版，可自行選擇更新或略過，不影響自訂方向盤與路段資料。
- **多語言與配置** — 內建繁體中文、簡體中文、English、Español、Português (BR)，支援多組佈局存檔與快捷鍵。

## 方向盤圖庫

<div align="center">
  <a href="https://legendmiss-l.github.io/LEGEND-HUD/#wheels">
    <img src="./.github/assets/wheels-showcase.png" alt="方向盤圖庫" width="100%" />
  </a>
</div>

Moza (10) · Simagic (10) · PXN (4) · Fanatec (3) · Thrustmaster (3) · Logitech (1) · 經典 (2)，另支援 `Custom/` 自訂圖片。

## 模組清單

| 駕駛與遙測 | 賽況與戰術 | 地圖與輔助 |
| :--- | :--- | :--- |
| 踏板遙測 | 排行榜 | 賽道地圖 |
| 獨立轉速燈 | 相對間距 | 盲區雷達 |
| 圈速計時 | 賽旗提示 | 維修區限速 |
| 即時時間差 | 發車燈 | 天氣與賽溫 |
| 輪胎狀態 | 賽事提示 | 回放控制條 |
| 車損示意圖 | 快車提醒 | 狀態膠囊條 |
| 燃油計算 | 進站策略 | |
| 彎道提示 | 進站 MFD | |

## 安裝與更新

1. 下載最新版 [LEGEND-HUD-CN.zip](https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip)（需安裝 Custom Shaders Patch）。
2. 拖入 Content Manager 安裝，或解壓覆蓋至 Assetto Corsa 遊戲根目錄。
3. 進入賽道後於右側應用欄開啟 **LEGEND Settings** 即可調整。

V1.3.4 及以上版本可在遊戲內「更新日誌」直接檢查並更新，不需重新下載壓縮包。

## 更新紀錄

### V1.3.5 (2026-12-31)

- 調整更新卡片為雙行排版，窄視窗與大字體不再重疊，並新增「暫不更新」選項。
- 方向盤圖庫滾輪獨立不帶動外層頁面，長型號自動截斷，`Esc` 可逐層關閉下拉選單與搜尋框。
- 修復滑桿雙擊重設、自訂方向盤刪除按鈕、頂欄與浮卡點擊穿透、小地圖邊框回彈與分段編輯等問題。
- 補強熱更新含空格路徑編碼、CRC 校驗失敗自動切換來源與寫入例外處理。

<details>
<summary>V1.3.4</summary>

- 新增 33 款品牌透明方向盤分類圖庫與自訂資料夾支援。
- 新增遊戲內自動檢查與增量熱更新功能。

</details>

完整紀錄請見 [CHANGELOG.md](./CHANGELOG.md)。

## 致謝 / Credits

- **CHN HUD** (by CH & CN) — https://www.overtake.gg/downloads/chn-hud.78851/
- **CMRT Essential / Complete HUD** (by CMRT Group)
