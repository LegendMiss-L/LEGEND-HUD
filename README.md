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

- **長耐力賽排行榜與相對間距全面適配**：重構大差距演算法告別假 `+0.0` 與 `∞`、超過 60s 自動切為 `+1:22` 格式、高對比度清晰配色與多語言緊湊套圈縮寫，並修復進站策略套圈車誤算掉名次。
- **盲區雷達多元化自訂升級**：新增自動顯示距離、整體透明度、最低啟用車速、維修區自動隱藏、僅顯示兩側與後方及貼近預警靈敏度調節，消除空雷達誤彈出並補齊立交橋垂直高度過濾。
- **回放與耐力賽實戰 Bug 全面清理**：徹底隔離回放/觀戰對時間差 PB、賽事提示、快車提醒、圈速分段、賽旗、車損與限速牌的干擾，紐北時間差採樣精度翻倍至 6000 桶，修復耐力計時發車倒數偷跑與 mod 車後輪胎壓兜底。
- **方案改名與交互細節修復**：徹底修復個人佈局存檔改名失效及二次點擊變小模糊問題，統一方案儲存顯式讀寫並屏蔽側欄/分段輸入時的快捷鍵誤觸。

<details>
<summary><strong>V1.4.0</strong> · 2027-01-02 — 燃油計算重構、免 VPN 熱更新與 CSP 0.3.x 加固</summary>

- **燃油計算系統全面重構**：僅採納完整有效飛行圈（跑滿 85% 里程、無進站/加油/瞬移，支援發車首圈），鎖定玩家自身車輛防止觀戰清空紀錄，修復限時賽向上取整與小油箱誤報警。
- **國內外免 VPN 7 路競速熱更新**：內建 `gh-proxy` / `Gcore` / `Fastly` / `Cloudflare` 多路節點與最快鏡像記憶，支援清單撕裂自動回退 `@main` 自癒與單檔案自動重試。
- **CSP 0.3.x 相容性加固**：補齊根目錄 `icon.png` 與 `[CORE] LAZY=NONE`，加固啟動判空與鉤子註冊防護，杜絕新版 CSP 安裝後無圖示或未啟用。
- **永久固定應用名 `LEGEND HUD`**：從本版起後續升級不再改變視窗前綴，徹底告別升級後 26 個視窗佈局重置。

</details>

<details>
<summary><strong>V1.3.9</strong> · 2027-01-02 — 6 語言俄語支援、選單質感與微動效升級</summary>

- **全面支援俄語（6 語言完整覆蓋）**：新增全套俄語譯文、設定搜尋關鍵詞及 55 個 AC 常用應用俄語名稱。
- **設定選單材質與微動效全面升級**：重製玻璃高光邊緣、雙層陰影、Montserrat 品牌標題、`quart-out` 緩動及無縫行內方案重新命名。
- **純白淺色主題全鏈路精修**：修復轉速燈預覽、側欄與取色器對比度，全域消除異常紅色輸入選區。
- **回放控制條體驗與效能升級**：新增防誤觸鎖定鍵與一鍵儲存鍵，修復拖曳回放條誤拽踏板並大幅降低回放佔用。
- **右側欄與視窗交互全面修復**：徹底解決零視窗側欄死鎖與原生側欄切換異常，補全小地圖與分離踏板浮窗同步。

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
