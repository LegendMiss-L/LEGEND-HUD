(() => {
  const REPO = "LegendMiss-L/LEGEND-HUD";
  const CDN_BASE = `https://cdn.jsdelivr.net/gh/${REPO}@main/`;
  const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main/`;

  const params = new URLSearchParams(window.location.search);
  const captureMode = params.get("capture"); // "hero" | "wheels" | "bento" | null
  const customWheelBase = params.get("wheelBase");
  const WHEEL_CDN = customWheelBase || `${CDN_BASE}apps/lua/LEGEND-HUD/assets/pedals/wheels/`;
  const WHEEL_RAW = customWheelBase || `${RAW_BASE}apps/lua/LEGEND-HUD/assets/pedals/wheels/`;

  if (captureMode) {
    document.body.classList.add("capture-mode");
    document.body.classList.add(`capture-${captureMode}`);
  }

  // ===== Exact 33 Built-in Wheels from wheelCatalog.lua =====
  const BRANDS = [
    { id: "all", label: { "zh-TW": "全部", "zh-CN": "全部", en: "All", ru: "Все" } },
    { id: "moza", label: "Moza" },
    { id: "simagic", label: "Simagic" },
    { id: "conspit", label: "Conspit" },
    { id: "pxn", label: "PXN" },
    { id: "fanatec", label: "Fanatec" },
    { id: "thrustmaster", label: "Thrustmaster" },
    { id: "logitech", label: "Logitech" },
    { id: "asetek", label: "Asetek" },
    { id: "cubecontrols", label: "Cube Controls" },
    { id: "gsi", label: "GSI" },
    { id: "classic", label: { "zh-TW": "經典", "zh-CN": "经典", en: "Classic", ru: "Классика" } },
  ];

  const WHEELS = [
    { file: "", name: { "zh-TW": "簡約向量", "zh-CN": "简约矢量", en: "Simple Vector", ru: "Векторный" }, brand: "classic", isSimple: true },
    { file: "Iracing.png", name: "iRacing", brand: "classic" },
    { file: "Moza/MOZA_FSR2.png", name: "FSR2", brand: "moza", featured: true },
    { file: "Moza/MOZA_KS_Pro.png", name: "KS Pro", brand: "moza" },
    { file: "Moza/MOZA_Vision_GS.png", name: "Vision GS", brand: "moza", featured: true },
    { file: "Moza/MOZA_CS_Pro.png", name: "CS Pro", brand: "moza" },
    { file: "Moza/MOZA_GS_V2P.png", name: "GS V2P", brand: "moza" },
    { file: "Moza/MOZA_RS_V2.png", name: "RS V2", brand: "moza" },
    { file: "Moza/MOZA_ES.png", name: "ES", brand: "moza" },
    { file: "Moza/MOZA_TSW_Truck.png", name: "TSW Truck", brand: "moza" },
    { file: "Moza/MOZA_Revuelto.png", name: "Revuelto", brand: "moza" },
    { file: "Moza/MOZA_Essenza_SCV12.png", name: "Essenza SCV12", brand: "moza", featured: true },
    { file: "Simagic/Simagic_GT_NEO.png", name: "GT NEO", brand: "simagic", featured: true },
    { file: "Simagic/Simagic_FX_Formula.png", name: "FX Formula", brand: "simagic" },
    { file: "Simagic/Simagic_FX_Pro.png", name: "FX Pro", brand: "simagic", featured: true },
    { file: "Simagic/Simagic_Zeus_Formula.png", name: "Zeus Formula", brand: "simagic" },
    { file: "Simagic/Simagic_Zeus_GT.png", name: "Zeus GT", brand: "simagic" },
    { file: "Simagic/Simagic_Zeus_Sport.png", name: "Zeus Sport", brand: "simagic" },
    { file: "Simagic/Simagic_GT1_Round.png", name: "GT1 Round", brand: "simagic" },
    { file: "Simagic/Simagic_GTC.png", name: "GTC", brand: "simagic" },
    { file: "Simagic/Simagic_Aston_Martin_Valkyrie.png", name: "Valkyrie", brand: "simagic", featured: true },
    { file: "Simagic/Simagic_KTM_XBOW_GT2.png", name: "KTM X-BOW GT2", brand: "simagic" },
    { file: "Conspit/Conspit_300GT.png", name: "300GT", brand: "conspit", featured: true },
    { file: "Conspit/Conspit_290_GP.png", name: "290 GP", brand: "conspit", featured: true },
    { file: "Conspit/Conspit_MAX_01.png", name: "MAX 01", brand: "conspit", featured: true },
    { file: "Conspit/Conspit_HAO_DX320.png", name: "H.AO DX320", brand: "conspit" },
    { file: "PXN/PXN_GT_ONE.png", name: "GT ONE", brand: "pxn" },
    { file: "PXN/PXN_W_FC.png", name: "W FC", brand: "pxn" },
    { file: "PXN/PXN_W_FS.png", name: "W FS", brand: "pxn" },
    { file: "PXN/PXN_W_DS_R2.png", name: "W DS R2", brand: "pxn" },
    { file: "PXN/PXN_W_CS_R2.png", name: "W CS R2", brand: "pxn" },
    { file: "Fanatec/Fanatec_Formula_V25.png", name: "Formula V2.5", brand: "fanatec" },
    { file: "Fanatec/Fanatec_McLaren_GT3_V2.png", name: "McLaren GT3 V2", brand: "fanatec", featured: true },
    { file: "Fanatec/Fanatec_BMW_M4_GT3.png", name: "BMW M4 GT3", brand: "fanatec" },
    { file: "Fanatec/Fanatec_ClubSport_RS.png", name: "ClubSport RS", brand: "fanatec" },
    { file: "Thrustmaster/Thrustmaster_SF1000.png", name: "Ferrari SF1000", brand: "thrustmaster", featured: true },
    { file: "Thrustmaster/Thrustmaster_488_GT3.png", name: "Ferrari 488 GT3", brand: "thrustmaster" },
    { file: "Thrustmaster/Thrustmaster_T300_RS.png", name: "T300 RS GT", brand: "thrustmaster" },
    { file: "Logitech/Logitech_G_PRO.png", name: "G PRO Racing", brand: "logitech" },
    { file: "Logitech/Logitech_G29.png", name: "G29", brand: "logitech", featured: true },
    { file: "Asetek/Asetek_Forte_Formula.png", name: "Forte Formula", brand: "asetek", featured: true },
    { file: "Asetek/Asetek_Invicta_Formula.png", name: "Invicta Formula", brand: "asetek", featured: true },
    { file: "Asetek/Asetek_La_Prima_GT.png", name: "La Prima GT", brand: "asetek" },
    { file: "CubeControls/Cube_GT_Pro_V2.png", name: "GT Pro V2", brand: "cubecontrols", featured: true },
    { file: "GSI/GSI_Hyper_P1.png", name: "Hyper P1", brand: "gsi", featured: true },
    { file: "GSI/GSI_Formula_Pro_Elite_V2.png", name: "Formula Pro Elite V2", brand: "gsi" },
  ];

  const MODULES = {
    driving: {
      "zh-TW": ["踏板遙測", "獨立轉速燈", "獨立方向盤", "獨立油量", "獨立煞車比", "圈速計時", "即時時間差", "輪胎狀態", "車損示意圖", "燃油計算"],
      "zh-CN": ["踏板遥测", "独立转速灯", "独立方向盘", "独立油量", "独立刹车比", "圈速计时", "实时时间差", "轮胎状态", "车损示意图", "燃油计算"],
      en: ["Pedals", "RPM Lights", "Wheel", "Fuel Pill", "Brake Bias", "Lap Timing", "Delta Bar", "Tyres", "Damage", "Fuel Calc"],
      ru: ["Педали", "Лампы оборотов", "Отдельный руль", "Топливо", "Баланс тормозов", "Время круга", "Дельта", "Шины", "Повреждения", "Расчёт топлива"],
    },
    race: {
      "zh-TW": ["排行榜", "相對間距", "進站 MFD", "進站策略", "維修區限速", "賽事提示", "發車燈"],
      "zh-CN": ["排行榜", "相对间距", "进站 MFD", "进站策略", "维修区限速", "赛事提示", "发车灯"],
      en: ["Leaderboard", "Relatives", "Pit MFD", "Pit Strategy", "Pit Limiter", "Race Toast", "Start Lights"],
      ru: ["Таблица лидеров", "Интервалы", "MFD пит-стопа", "Стратегия пита", "Пит-лейн", "События сессии", "Стартовые огни"],
    },
    awareness: {
      "zh-TW": ["賽道地圖", "局部小地圖", "盲區雷達", "快車提醒", "賽旗提示", "彎道提示"],
      "zh-CN": ["赛道地图", "局部小地图", "盲区雷达", "快车提醒", "赛旗提示", "弯道提示"],
      en: ["Track Map", "Mini Map", "Radar", "Fast Car Alert", "Race Flags", "Corner Hints"],
      ru: ["Карта трассы", "Мини-карта", "Радар", "Быстрые машины", "Флаги", "Повороты"],
    },
    utility: {
      "zh-TW": ["天氣與耐力", "狀態膠囊條", "回放控制條"],
      "zh-CN": ["天气与耐力", "状态胶囊条", "回放控制条"],
      en: ["Weather & Stint", "Status Capsule", "Replay Bar"],
      ru: ["Погода и стинт", "Статус-бар", "Панель повтора"],
    },
  };

  const LANG_SHORT = { "zh-TW": "繁中", "zh-CN": "简中", en: "EN", ru: "RU" };

  const I18N = {
    "zh-TW": {
      "meta.title": "LEGEND HUD — Assetto Corsa 自訂 HUD",
      "nav.home": "首頁",
      "nav.features": "功能",
      "nav.video": "影片",
      "nav.wheels": "方向盤",
      "nav.changelog": "更新",
      "nav.download": "下載",
      "hero.title": "更純粹的<br />賽道遙測",
      "hero.desc": "適用於 Assetto Corsa (CSP) 的自訂 HUD。內建 <strong>26 個獨立視窗</strong>與 <strong>46 款品牌方向盤</strong>，支援<strong>遊戲內直接更新</strong>。",
      "hero.devBadge": "開發預覽",
      "hero.devNote": "目前處於開發預覽階段，偶發異常屬正常現象，感謝回饋。",
      "hero.ctaPrimary": "下載 {ver}",
      "hero.ctaSecondary": "GitHub",
      "mock.navGeneral": "一般",
      "mock.navTheme": "主題與節日",
      "mock.navChangelog": "更新日誌",
      "mock.grpDriving": "駕駛",
      "mock.grpRace": "賽況",
      "mock.navPedals": "踏板",
      "mock.navLaps": "圈速",
      "mock.navDelta": "時間差",
      "mock.navTyres": "輪胎",
      "mock.navDamage": "車損",
      "mock.navFuel": "燃油計算",
      "mock.navLB": "排行榜",
      "mock.navRel": "相對間距",
      "mock.navFlags": "賽旗",
      "mock.navLights": "發車燈",
      "mock.navToast": "賽事提示",
      "mock.navAlert": "快車提醒",
      "mock.navPit": "進站策略",
      "mock.navPitLane": "維修區",
      "mock.navReplay": "回放控制條",
      "mock.layoutEdit": "佈局編輯模式",
      "mock.profile": "方案 1",
      "mock.recenter": "居中找回",
      "mock.resetDefault": "恢復預設",
      "mock.enableWin": "啟用此視窗",
      "mock.scale": "縮放",
      "mock.secSteering": "轉向與儀表",
      "mock.gear": "檔位",
      "mock.speed": "車速",
      "mock.noAbs": "該車輛沒有 ABS",
      "mock.wheel": "方向盤",
      "mock.uploadWheel": "上傳方向盤",
      "mock.secOthers": "其他",
      "mock.fuel": "燃油",
      "mock.posBR": "右下",
      "mock.posBL": "左下",
      "mock.bb": "煞車平衡",
      "mock.tc": "循跡控制",
      "mock.noTc": "該車輛沒有循跡控制",
      "mock.noDrs": "該車輛沒有 DRS",
      "mock.throttle": "油門",
      "mock.brake": "煞車",
      "mock.clutch": "離合器",
      "mock.handbrake": "手煞車",
      "mock.pct": "踏板顯示百分比",
      "mock.limits": "限位刻度線",
      "mock.ffb": "顯示 FFB 削波條",
      "mock.assist": "ABS/TC 介入踏板高亮",
      "mock.rpmPos": "位置",
      "mock.rpmPosVal": "頂部通欄（全寬）",
      "mock.rpmType": "類型",
      "mock.rpmTypeVal": "斜切競速塊",
      "mock.rpmPreset": "轉速燈配色方案",
      "mock.rpmPresetVal": "極簡白銀",
      "bento.heading": "核心體驗",
      "bento.colMain": "主要",
      "bento.colRace": "賽況",
      "bento.r1": "踏板遙測",
      "bento.r2": "獨立轉速燈",
      "bento.r3": "輪胎液態負荷",
      "bento.r4": "排行榜",
      "bento.r4b": "相對間距",
      "bento.r5": "盲區雷達",
      "bento.r6": "進站 MFD",
      "bento.r7": "全域縮放",
      "bento.r8": "介面語言",
      "bento.r9": "配置存檔",
      "bento.r10": "賽道地圖",
      "bento.r11": "回放控制條",
      "bento.c1Title": "一個選單，掌控 26 個視窗",
      "bento.c1Desc": "涵蓋駕駛遙測、賽況戰術與賽道地圖，全部支援獨立開關、縮放與拖曳排版。",
      "bento.c1Link": "查看模組清單 →",
      "bento.c2Title": "遊戲內熱更新",
      "bento.c2Desc": "開啟設定自動比對版本，可選擇直接更新或略過，保留自訂方向盤與路段資料。",
      "bento.c2Link": "檢視 version.json ↗",
      "bento.c3Title": "方向盤圖庫",
      "bento.c3Desc": "內建 46 款去背方向盤，支援自訂擴充。",
      "bento.c3Link": "瀏覽全部 →",
      "bento.c4Title": "開箱即用",
      "bento.c4Desc": "拖入 Content Manager 安裝，支援配置匯入匯出。",
      "bento.c4Link": "下載最新版 →",
      "bento.langChip": "6 種語言",
      "bento.langVal": "繁體中文",
      "bento.builtin": "內建",
      "mock.themeTip": "點擊切換 7 套主題",
      "stats.stars": "Stars",
      "stats.downloads": "Downloads",
      "stats.liveTip": "即時同步自 GitHub · 點擊刷新",
      "stats.starTip": "點擊直接點亮星標（全站即時同步，無需跳轉）",
      "stats.starredTip": "已點亮星標 · 感謝支持",
      "stats.dlTip": "GitHub 即時下載總數 · 點擊立即同步",
      "toast.starSynced": "已點亮星標 · 全球計數已即時同步",
      "toast.starAlready": "你已經點亮過星標了 · 感謝支持",
      "toast.starGhBtn": "GitHub →",
      "toast.synced": "已與 GitHub 同步最新數據",
      "toast.download": "已開始下載 · 拖入 Content Manager 即可安裝，更新前建議先儲存佈局",
      "faq.title": "常見問題",
      "faq.sub": "安裝、更新與自訂說明",
      "faq.q1": "最低需要什麼版本的 CSP？",
      "faq.a1": "建議使用 <strong>CSP 0.2.0 或以上</strong>（支援 Lua App 與毛玻璃繪製）。若遊戲內找不到視窗，請確認 Content Manager 中已啟用 Lua Apps。",
      "faq.q2": "遊戲內更新會覆蓋我的佈局或方向盤嗎？",
      "faq.a2": "不會。增量熱更新會自動略過 <code>Custom/</code> 方向盤與 <code>trackSections/</code> 路段資料；仍建議更新前在「一般 → 佈局方案」先儲存備份。",
      "faq.q3": "如何加入自己的方向盤貼圖？",
      "faq.a3": "在踏板設定中點擊「上傳方向盤」，或直接將透明去背 PNG 放入 <code>assets/pedals/wheels/Custom/</code> 資料夾即可在圖庫內即時選用。",
      "faq.q4": "打開設定後找不到部分視窗怎麼辦？",
      "faq.a4": "點擊該分頁右上角的「居中找回」即可把視窗拉回畫面中央；若切換過多螢幕解析度，也可開啟左下角「佈局編輯模式」重新拖曳對齊。",
      "video.title": "演示影片",
      "video.subtitle": "LEGEND HUD V1.3.6 完整實機與介面演示 · 2K 60FPS",
      "video.c1": "LEGEND HUD V1.3.6 完整演示",
      "video.c2": "起跑燈與 F1 實機遙測",
      "video.c3": "重製側邊欄與 46 款方向盤",
      "video.c4": "Spa 陣型與一體化回放列",
      "video.openBili": "前往 Bilibili 觀看 2K60 ↗",
      "wheels.title": "方向盤圖庫",
      "wheels.subtitle": "內建 46 款透明去背方向盤，也可放入 Custom 資料夾自行擴充。",
      "wheels.showAll": "展開全部 {n} 款方向盤",
      "wheels.collapse": "收起列表",
      "wheels.angle": "模擬轉向",
      "wheels.resetAngle": "歸零",
      "wheels.applyHero": "套用至頁首預覽",
      "wheels.applied": "已套用至頁首預覽",
      "info.heading": "模組與更新",
      "info.sub": "26 個獨立視窗自由組合，支援遊戲內一鍵增量熱更新。",
      "mod.heading": "26 個獨立視窗",
      "mod.meta": "4 大分類 · 獨立拖曳",
      "mod.g1": "駕駛與遙測",
      "mod.g2": "賽況與策略",
      "mod.g3": "地圖與警示",
      "mod.g4": "環境與輔助",
      "install.title": "安裝方式",
      "install.s1": "下載最新版 <a href=\"https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip\" class=\"install-zip-link\">LEGEND-HUD-CN.zip</a>（需安裝 CSP）。",
      "install.s2": "拖入 Content Manager 安裝，或解壓覆蓋至 AC 根目錄。",
      "install.s3": "進賽道後於右側應用欄開啟 LEGEND Settings。",
      "install.s4": "更新前建議先至「一般 → 佈局方案」儲存或匯出目前佈局。",
      "cl.title": "更新紀錄",
      "cl.fullLog": "完整日誌 ↗",
      "cl.viewRelease": "Release ↗",
      "cl.v139": "全面支援俄語（6 語言完整覆蓋）、設定選單質感與微動效升級、純白淺色主題精修與回放控制條鎖定/儲存。",
      "cl.v138": "接入 AC 原生回放控制、新增獨立局部小地圖、踏板高度模組化與 4 大分類側欄重整。",
      "cl.v136": "新增「純淨白 (淺色)」選單主題並擴充方向盤圖庫至 46 款品牌方向盤。",
      "cl.v137": "修復回放暫停畫面抖動、回放排名錯亂並降低回放縮略圖與毛玻璃 GPU 負載。",
      "footer.issues": "問題回報",
      "footer.credits": "參考致謝：CHN HUD (CH & CN) · CMRT Essential / Complete HUD (CMRT Group)。",
      "footer.colNav": "導覽",
      "footer.colProject": "專案",
      "footer.colCredits": "致謝",
    },
    "zh-CN": {
      "meta.title": "LEGEND HUD — Assetto Corsa 自定义 HUD",
      "nav.home": "首页",
      "nav.features": "功能",
      "nav.video": "视频",
      "nav.wheels": "方向盘",
      "nav.changelog": "更新",
      "nav.download": "下载",
      "hero.title": "更纯粹的<br />赛道遥测",
      "hero.desc": "适用于 Assetto Corsa (CSP) 的自定义 HUD。内置 <strong>26 个独立窗口</strong>与 <strong>46 款品牌方向盘</strong>，支持<strong>游戏内直接更新</strong>。",
      "hero.devBadge": "开发预览",
      "hero.devNote": "当前处于开发预览阶段，偶发异常属正常现象，感谢反馈。",
      "hero.ctaPrimary": "下载 {ver}",
      "hero.ctaSecondary": "GitHub",
      "mock.navGeneral": "常规",
      "mock.navTheme": "主题与节日",
      "mock.navChangelog": "更新日志",
      "mock.grpDriving": "驾驶",
      "mock.grpRace": "赛况",
      "mock.navPedals": "踏板",
      "mock.navLaps": "圈速",
      "mock.navDelta": "时间差",
      "mock.navTyres": "轮胎",
      "mock.navDamage": "车损",
      "mock.navFuel": "燃油计算",
      "mock.navLB": "排行榜",
      "mock.navRel": "相对间距",
      "mock.navFlags": "赛旗",
      "mock.navLights": "发车灯",
      "mock.navToast": "赛事提示",
      "mock.navAlert": "快车提醒",
      "mock.navPit": "进站策略",
      "mock.navPitLane": "维修区",
      "mock.navReplay": "回放控制条",
      "mock.layoutEdit": "布局编辑模式",
      "mock.profile": "方案 1",
      "mock.recenter": "居中找回",
      "mock.resetDefault": "恢复默认",
      "mock.enableWin": "启用此窗口",
      "mock.scale": "缩放",
      "mock.secSteering": "转向与仪表",
      "mock.gear": "挡位",
      "mock.speed": "车速",
      "mock.noAbs": "该车辆没有 ABS",
      "mock.wheel": "方向盘",
      "mock.uploadWheel": "上传方向盘",
      "mock.secOthers": "其他",
      "mock.fuel": "燃油",
      "mock.posBR": "右下",
      "mock.posBL": "左下",
      "mock.bb": "刹车平衡",
      "mock.tc": "牵引力控制",
      "mock.noTc": "该车辆没有牵引力控制",
      "mock.noDrs": "该车辆没有 DRS",
      "mock.throttle": "油门",
      "mock.brake": "刹车",
      "mock.clutch": "离合",
      "mock.handbrake": "手刹",
      "mock.pct": "踏板显示百分比",
      "mock.limits": "限位刻度线",
      "mock.ffb": "显示 FFB 削波条",
      "mock.assist": "ABS/TC 介入踏板高亮",
      "mock.rpmPos": "位置",
      "mock.rpmPosVal": "顶部通栏（全宽）",
      "mock.rpmType": "类型",
      "mock.rpmTypeVal": "斜切竞速块",
      "mock.rpmPreset": "转速灯配色方案",
      "mock.rpmPresetVal": "极简白银",
      "bento.heading": "核心体验",
      "bento.colMain": "主要",
      "bento.colRace": "赛况",
      "bento.r1": "踏板遥测",
      "bento.r2": "独立转速灯",
      "bento.r3": "轮胎液态负荷",
      "bento.r4": "排行榜",
      "bento.r4b": "相对间距",
      "bento.r5": "盲区雷达",
      "bento.r6": "进站 MFD",
      "bento.r7": "全局缩放",
      "bento.r8": "界面语言",
      "bento.r9": "配置存档",
      "bento.r10": "赛道地图",
      "bento.r11": "回放控制条",
      "bento.c1Title": "一个菜单，掌控 26 个窗口",
      "bento.c1Desc": "涵盖驾驶遥测、赛况战术与赛道地图，全部支持独立开关、缩放与拖拽排版。",
      "bento.c1Link": "查看模块清单 →",
      "bento.c2Title": "游戏内热更新",
      "bento.c2Desc": "打开设置自动比对版本，可选择直接更新或略过，保留自定义方向盘与路段数据。",
      "bento.c2Link": "查看 version.json ↗",
      "bento.c3Title": "方向盘图库",
      "bento.c3Desc": "内置 46 款去背方向盘，支持自定义扩充。",
      "bento.c3Link": "浏览全部 →",
      "bento.c4Title": "开箱即用",
      "bento.c4Desc": "拖入 Content Manager 安装，支持配置导入导出。",
      "bento.c4Link": "下载最新版 →",
      "bento.langChip": "6 种语言",
      "bento.langVal": "简体中文",
      "bento.builtin": "内置",
      "mock.themeTip": "点击切换 7 套主题",
      "stats.stars": "Stars",
      "stats.downloads": "Downloads",
      "stats.liveTip": "实时同步自 GitHub · 点击刷新",
      "stats.starTip": "点击直接点亮星标（全站实时同步，无需跳转）",
      "stats.starredTip": "已点亮星标 · 感谢支持",
      "stats.dlTip": "GitHub 实时下载总数 · 点击立即同步",
      "toast.starSynced": "已点亮星标 · 全球计数已实时同步",
      "toast.starAlready": "你已经点亮过星标了 · 感谢支持",
      "toast.starGhBtn": "GitHub →",
      "toast.synced": "已与 GitHub 同步最新数据",
      "toast.download": "已开始下载 · 拖入 Content Manager 即可安装，更新前建议先保存布局",
      "faq.title": "常见问题",
      "faq.sub": "安装、更新与自定义说明",
      "faq.q1": "最低需要什么版本的 CSP？",
      "faq.a1": "建议使用 <strong>CSP 0.2.0 或以上</strong>（支持 Lua App 与毛玻璃绘制）。若游戏内找不到窗口，请确认 Content Manager 中已启用 Lua Apps。",
      "faq.q2": "游戏内更新会覆盖我的布局或方向盘吗？",
      "faq.a2": "不会。增量热更新会自动跳过 <code>Custom/</code> 方向盘与 <code>trackSections/</code> 路段数据；仍建议更新前在「常规 → 布局方案」先保存备份。",
      "faq.q3": "如何加入自己的方向盘贴图？",
      "faq.a3": "在踏板设置中点击「上传方向盘」，或直接将透明去背 PNG 放入 <code>assets/pedals/wheels/Custom/</code> 文件夹即可在图库内实时选用。",
      "faq.q4": "打开设置后找不到部分窗口怎么办？",
      "faq.a4": "点击该分页右上角的「居中找回」即可把窗口拉回画面中央；若切换过多屏分辨率，也可开启左下角「布局编辑模式」重新拖拽对齐。",
      "video.title": "演示视频",
      "video.subtitle": "LEGEND HUD V1.3.6 完整实机与界面演示 · 2K 60FPS",
      "video.c1": "LEGEND HUD V1.3.6 完整演示",
      "video.c2": "起跑灯与 F1 实机遥测",
      "video.c3": "重制侧边栏与 46 款方向盘",
      "video.c4": "Spa 阵型与一体化回放列",
      "video.openBili": "前往 Bilibili 观看 2K60 ↗",
      "wheels.title": "方向盘图库",
      "wheels.subtitle": "内置 46 款透明去背方向盘，也可放入 Custom 文件夹自行扩充。",
      "wheels.showAll": "展开全部 {n} 款方向盘",
      "wheels.collapse": "收起列表",
      "wheels.angle": "模拟转向",
      "wheels.resetAngle": "归零",
      "wheels.applyHero": "应用到页首预览",
      "wheels.applied": "已应用到页首预览",
      "info.heading": "模块与更新",
      "info.sub": "26 个独立窗口自由组合，支持游戏内一键增量热更新。",
      "mod.heading": "26 个独立窗口",
      "mod.meta": "4 大分类 · 独立拖拽",
      "mod.g1": "驾驶与遥测",
      "mod.g2": "赛况与策略",
      "mod.g3": "地图与警示",
      "mod.g4": "环境与辅助",
      "install.title": "安装方式",
      "install.s1": "下载最新版 <a href=\"https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip\" class=\"install-zip-link\">LEGEND-HUD-CN.zip</a>（需安装 CSP）。",
      "install.s2": "拖入 Content Manager 安装，或解压覆盖至 AC 根目录。",
      "install.s3": "进赛道后在右侧应用栏打开 LEGEND Settings。",
      "install.s4": "更新前建议先在「常规 → 布局方案」保存或导出当前布局。",
      "cl.title": "更新记录",
      "cl.fullLog": "完整日志 ↗",
      "cl.viewRelease": "Release ↗",
      "cl.v139": "全面支持俄语（6 语言完整覆盖）、设置菜单质感与微动效升级、纯白浅色主题精修与回放控制条锁定/保存。",
      "cl.v138": "接入 AC 原生回放控制、新增独立局部小地图、踏板高度模块化与 4 大分类侧栏重整。",
      "cl.v136": "新增「纯净白 (浅色)」菜单主题并扩充方向盘图库至 46 款品牌方向盘。",
      "cl.v137": "修复回放暂停画面抖动、回放排名错乱并降低回放缩略图与毛玻璃 GPU 负载。",
      "footer.issues": "问题反馈",
      "footer.credits": "参考致谢：CHN HUD (CH & CN) · CMRT Essential / Complete HUD (CMRT Group)。",
      "footer.colNav": "导航",
      "footer.colProject": "项目",
      "footer.colCredits": "致谢",
    },
    en: {
      "meta.title": "LEGEND HUD — Custom HUD for Assetto Corsa",
      "nav.home": "Home",
      "nav.features": "Features",
      "nav.video": "Video",
      "nav.wheels": "Wheels",
      "nav.changelog": "Updates",
      "nav.download": "Download",
      "hero.title": "Clean telemetry,<br />every lap",
      "hero.desc": "Custom HUD for Assetto Corsa (CSP) with <strong>26 independent windows</strong>, <strong>46 brand wheels</strong>, and <strong>in-game updates</strong>.",
      "hero.devBadge": "DEV PREVIEW",
      "hero.devNote": "Active development preview — occasional bugs may occur.",
      "hero.ctaPrimary": "Download {ver}",
      "hero.ctaSecondary": "GitHub",
      "mock.navGeneral": "General",
      "mock.navTheme": "Theme & Events",
      "mock.navChangelog": "Changelog",
      "mock.grpDriving": "Driving",
      "mock.grpRace": "Race",
      "mock.navPedals": "Pedals",
      "mock.navLaps": "Lap Times",
      "mock.navDelta": "Delta",
      "mock.navTyres": "Tyres",
      "mock.navDamage": "Damage",
      "mock.navFuel": "Fuel Calc",
      "mock.navLB": "Leaderboard",
      "mock.navRel": "Relatives",
      "mock.navFlags": "Flags",
      "mock.navLights": "Start Lights",
      "mock.navToast": "Race Toast",
      "mock.navAlert": "Fast Car",
      "mock.navPit": "Pit Strategy",
      "mock.navPitLane": "Pit Lane",
      "mock.navReplay": "Replay Bar",
      "mock.layoutEdit": "Layout Edit Mode",
      "mock.profile": "Profile 1",
      "mock.recenter": "Recenter",
      "mock.resetDefault": "Reset",
      "mock.enableWin": "Enable Window",
      "mock.scale": "Scale",
      "mock.secSteering": "Steering & Gauges",
      "mock.gear": "Gear",
      "mock.speed": "Speed",
      "mock.noAbs": "No ABS on car",
      "mock.wheel": "Wheel",
      "mock.uploadWheel": "Upload Wheel",
      "mock.secOthers": "Others",
      "mock.fuel": "Fuel",
      "mock.posBR": "Bottom R",
      "mock.posBL": "Bottom L",
      "mock.bb": "Brake Bias",
      "mock.tc": "Traction Ctrl",
      "mock.noTc": "No TC on car",
      "mock.noDrs": "No DRS on car",
      "mock.throttle": "Throttle",
      "mock.brake": "Brake",
      "mock.clutch": "Clutch",
      "mock.handbrake": "Handbrake",
      "mock.pct": "Show Percent",
      "mock.limits": "Limit Lines",
      "mock.ffb": "Show FFB Clip",
      "mock.assist": "ABS/TC Flash",
      "mock.rpmPos": "Position",
      "mock.rpmPosVal": "Top Full Width",
      "mock.rpmType": "Style",
      "mock.rpmTypeVal": "Slant Blocks",
      "mock.rpmPreset": "Color Preset",
      "mock.rpmPresetVal": "Minimal Silver",
      "bento.heading": "Overview",
      "bento.colMain": "MAIN",
      "bento.colRace": "RACE",
      "bento.r1": "Pedals Telemetry",
      "bento.r2": "Standalone RPM",
      "bento.r3": "Fluid Tyre Load",
      "bento.r4": "Leaderboard",
      "bento.r4b": "Relatives",
      "bento.r5": "Blind-Spot Radar",
      "bento.r6": "Pit MFD",
      "bento.r7": "Global Scale",
      "bento.r8": "Language",
      "bento.r9": "Layout Profile",
      "bento.r10": "Track Map",
      "bento.r11": "Replay Bar",
      "bento.c1Title": "26 windows in one menu",
      "bento.c1Desc": "Toggle, scale, and drag every telemetry, race, and map widget independently.",
      "bento.c1Link": "View module list →",
      "bento.c2Title": "In-game updates",
      "bento.c2Desc": "Checks versions automatically with install or skip choices, keeping custom files intact.",
      "bento.c2Link": "Inspect version.json ↗",
      "bento.c3Title": "Wheel gallery",
      "bento.c3Desc": "46 transparent PNG wheels included, with Custom folder support.",
      "bento.c3Link": "Browse all →",
      "bento.c4Title": "Ready to install",
      "bento.c4Desc": "Drop into Content Manager with clipboard profile sharing.",
      "bento.c4Link": "Download latest →",
      "bento.langChip": "6 languages",
      "bento.langVal": "English",
      "bento.builtin": "Built-in",
      "mock.themeTip": "Click to cycle 7 presets",
      "stats.stars": "Stars",
      "stats.downloads": "Downloads",
      "stats.liveTip": "Live from GitHub · Click to refresh",
      "stats.starTip": "Click to light up the star (synced live, no redirect)",
      "stats.starredTip": "Starred · Thanks for your support",
      "stats.dlTip": "Live GitHub downloads · Click to sync now",
      "toast.starSynced": "Starred · Synced live across all visitors",
      "toast.starAlready": "Already starred · Thanks for your support",
      "toast.starGhBtn": "GitHub →",
      "toast.synced": "Synced latest stats from GitHub",
      "toast.download": "Download started · Drop into Content Manager to install (save your layout first)",
      "faq.title": "FAQ",
      "faq.sub": "Setup, updates & customization",
      "faq.q1": "What is the minimum CSP version required?",
      "faq.a1": "<strong>CSP 0.2.0 or newer</strong> is recommended for Lua Apps and blur effects. If windows do not appear in-game, ensure Lua Apps are enabled in Content Manager.",
      "faq.q2": "Will in-game updates overwrite my custom wheels or layouts?",
      "faq.a2": "No. Incremental hot updates automatically skip <code>Custom/</code> wheels and <code>trackSections/</code>. Saving a backup under General → Profiles is still recommended.",
      "faq.q3": "How do I add custom steering wheel PNGs?",
      "faq.a3": "Click Upload Wheel in Pedals settings, or drop transparent PNGs directly into <code>assets/pedals/wheels/Custom/</code> to pick them immediately in the gallery.",
      "faq.q4": "What if a window is off-screen after changing resolution?",
      "faq.a4": "Click Recenter in the top-right corner of that tab to pull the window back to the center, or toggle Layout Edit Mode to reposition freely.",
      "video.title": "Showcase",
      "video.subtitle": "Full LEGEND HUD V1.3.6 live gameplay & UI demo · 2K 60FPS",
      "video.c1": "LEGEND HUD V1.3.6 Full Showcase",
      "video.c2": "Start Lights & F1 Live Telemetry",
      "video.c3": "Redesigned Sidebar & 46 Wheels",
      "video.c4": "Spa Grid & Unified Replay Bar",
      "video.openBili": "Watch 2K60 on Bilibili ↗",
      "wheels.title": "Steering Wheels",
      "wheels.subtitle": "46 transparent PNG wheels included, plus Custom folder support.",
      "wheels.showAll": "Show all {n} wheels",
      "wheels.collapse": "Collapse",
      "wheels.angle": "Steering Angle",
      "wheels.resetAngle": "Center",
      "wheels.applyHero": "Preview in Hero HUD",
      "wheels.applied": "Applied to Hero HUD",
      "info.heading": "Modules & Updates",
      "info.sub": "26 independent windows with one-click in-game hot updates.",
      "mod.heading": "26 Independent Windows",
      "mod.meta": "4 groups · Free layout",
      "mod.g1": "Driving & Telemetry",
      "mod.g2": "Race & Strategy",
      "mod.g3": "Map & Alerts",
      "mod.g4": "Environment & Assist",
      "install.title": "Installation",
      "install.s1": "Download the latest <a href=\"https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip\" class=\"install-zip-link\">LEGEND-HUD-CN.zip</a> (requires CSP).",
      "install.s2": "Drop into Content Manager or extract into your AC directory.",
      "install.s3": "Open LEGEND Settings from the right app bar in-game.",
      "install.s4": "Tip: Save or export your layout under General → Profiles before updating.",
      "cl.title": "Changelog",
      "cl.fullLog": "Full Log ↗",
      "cl.viewRelease": "Release ↗",
      "cl.v139": "Full Russian support (6 languages), upgraded glass UI & micro-animations, refined light theme, and replay lock/save controls.",
      "cl.v138": "Native AC replay controls, standalone mini map, modular pedal widgets, and 4-group sidebar.",
      "cl.v136": "Added Pure White (Light) menu theme and expanded the wheel gallery to 46 brand wheels.",
      "cl.v137": "Fixed replay pause jitter, replay ranking bugs, and reduced replay thumbnail & blur GPU load.",
      "footer.issues": "Issues",
      "footer.credits": "Credits: CHN HUD (CH & CN) · CMRT Essential / Complete HUD (CMRT Group).",
      "footer.colNav": "Navigation",
      "footer.colProject": "Project",
      "footer.colCredits": "Credits",
    },
    ru: {
      "meta.title": "LEGEND HUD — Кастомный HUD для Assetto Corsa",
      "nav.home": "Главная",
      "nav.features": "Функции",
      "nav.video": "Видео",
      "nav.wheels": "Рули",
      "nav.changelog": "Обновления",
      "nav.download": "Скачать",
      "hero.title": "Чистая телеметрия<br />на каждом круге",
      "hero.desc": "Кастомный HUD для Assetto Corsa (CSP): <strong>26 независимых окон</strong>, <strong>46 рулей</strong> и <strong>обновления прямо в игре</strong>.",
      "hero.devBadge": "ПРЕВЬЮ",
      "hero.devNote": "Ранняя версия в разработке — возможны редкие баги, спасибо за обратную связь.",
      "hero.ctaPrimary": "Скачать {ver}",
      "hero.ctaSecondary": "GitHub",
      "mock.navGeneral": "Общие",
      "mock.navTheme": "Темы и события",
      "mock.navChangelog": "Список изменений",
      "mock.grpDriving": "Пилотаж",
      "mock.grpRace": "Гонка",
      "mock.navPedals": "Педали",
      "mock.navLaps": "Круги",
      "mock.navDelta": "Дельта",
      "mock.navTyres": "Шины",
      "mock.navDamage": "Повреждения",
      "mock.navFuel": "Топливо",
      "mock.navLB": "Лидеры",
      "mock.navRel": "Интервалы",
      "mock.navFlags": "Флаги",
      "mock.navLights": "Огни старта",
      "mock.navToast": "События",
      "mock.navAlert": "Быстрые авто",
      "mock.navPit": "Стратегия",
      "mock.navPitLane": "Пит-лейн",
      "mock.navReplay": "Повтор",
      "mock.layoutEdit": "Режим раскладки",
      "mock.profile": "Профиль 1",
      "mock.recenter": "По центру",
      "mock.resetDefault": "Сброс",
      "mock.enableWin": "Включить окно",
      "mock.scale": "Масштаб",
      "mock.secSteering": "Руль и приборы",
      "mock.gear": "Передача",
      "mock.speed": "Скорость",
      "mock.noAbs": "У машины нет ABS",
      "mock.wheel": "Руль",
      "mock.uploadWheel": "Загрузить руль",
      "mock.secOthers": "Прочее",
      "mock.fuel": "Топливо",
      "mock.posBR": "Снизу справа",
      "mock.posBL": "Снизу слева",
      "mock.bb": "Баланс тормозов",
      "mock.tc": "Трекшн-контроль",
      "mock.noTc": "У машины нет TC",
      "mock.noDrs": "У машины нет DRS",
      "mock.throttle": "Газ",
      "mock.brake": "Тормоз",
      "mock.clutch": "Сцепление",
      "mock.handbrake": "Ручник",
      "mock.pct": "Проценты на педалях",
      "mock.limits": "Линии лимитов",
      "mock.ffb": "Полоса клиппинга FFB",
      "mock.assist": "Подсветка ABS/TC",
      "mock.rpmPos": "Позиция",
      "mock.rpmPosVal": "Сверху во всю ширину",
      "mock.rpmType": "Стиль",
      "mock.rpmTypeVal": "Наклонные блоки",
      "mock.rpmPreset": "Цветовая схема",
      "mock.rpmPresetVal": "Минимал серебро",
      "bento.heading": "Обзор",
      "bento.colMain": "ОСНОВНОЕ",
      "bento.colRace": "ГОНКА",
      "bento.r1": "Телеметрия педалей",
      "bento.r2": "Отдельные лампы RPM",
      "bento.r3": "Нагрузка на шины",
      "bento.r4": "Таблица лидеров",
      "bento.r4b": "Интервалы",
      "bento.r5": "Радар слепых зон",
      "bento.r6": "MFD пит-стопа",
      "bento.r7": "Общий масштаб",
      "bento.r8": "Язык",
      "bento.r9": "Профиль раскладки",
      "bento.r10": "Карта трассы",
      "bento.r11": "Панель повтора",
      "bento.c1Title": "26 окон в одном меню",
      "bento.c1Desc": "Включайте, масштабируйте и свободно двигайте каждый виджет телеметрии, стратегии и карты.",
      "bento.c1Link": "Список модулей →",
      "bento.c2Title": "Обновления прямо в игре",
      "bento.c2Desc": "Автоматическая проверка версий с выбором обновить или пропустить. Ваши файлы не затираются.",
      "bento.c2Link": "Открыть version.json ↗",
      "bento.c3Title": "Галерея рулей",
      "bento.c3Desc": "46 прозрачных PNG-рулей и поддержка своей папки Custom.",
      "bento.c3Link": "Смотреть все →",
      "bento.c4Title": "Готово к установке",
      "bento.c4Desc": "Перетащите архив в Content Manager — настройка занимает минуту.",
      "bento.c4Link": "Скачать последнюю →",
      "bento.langChip": "6 языков",
      "bento.langVal": "Русский",
      "bento.builtin": "Встроен",
      "mock.themeTip": "Нажмите для смены 7 тем",
      "stats.stars": "Stars",
      "stats.downloads": "Скачиваний",
      "stats.liveTip": "Данные GitHub в реальном времени · Нажмите для обновления",
      "stats.starTip": "Нажмите, чтобы зажечь звезду (мгновенная синхронизация)",
      "stats.starredTip": "Звезда отмечена · Спасибо за поддержку",
      "stats.dlTip": "Загрузки с GitHub в реальном времени · Нажмите для синхронизации",
      "toast.starSynced": "Звезда зажжена · Счётчик синхронизирован для всех",
      "toast.starAlready": "Вы уже отметили звезду · Спасибо за поддержку",
      "toast.starGhBtn": "GitHub →",
      "toast.synced": "Данные синхронизированы с GitHub",
      "toast.download": "Загрузка началась · Перетащите архив в Content Manager (сохраните раскладку перед обновлением)",
      "faq.title": "Частые вопросы",
      "faq.sub": "Установка, обновления и настройка",
      "faq.q1": "Какая минимальная версия CSP нужна?",
      "faq.a1": "Рекомендуется <strong>CSP 0.2.0 или новее</strong> для поддержки Lua-приложений и размытия. Если окна не появляются, проверьте, что в Content Manager включены Lua Apps.",
      "faq.q2": "Обновление в игре сотрёт мои рули или раскладку?",
      "faq.a2": "Нет. Инкрементальное обновление автоматически пропускает <code>Custom/</code> и <code>trackSections/</code>. Перед обновлением всё равно советуем сохранить профиль.",
      "faq.q3": "Как добавить свой руль в галерею?",
      "faq.a3": "Нажмите «Загрузить руль» в настройках педалей или поместите прозрачный PNG в папку <code>assets/pedals/wheels/Custom/</code>.",
      "faq.q4": "Что делать, если окно ушло за экран?",
      "faq.a4": "Нажмите «По центру» в правом верхнем углу нужной вкладки или включите «Режим раскладки», чтобы вернуть виджет.",
      "video.title": "Видеообзор",
      "video.subtitle": "Полный геймплей и обзор интерфейса LEGEND HUD V1.3.6 · 2K 60FPS",
      "video.c1": "Полный обзор LEGEND HUD V1.3.6",
      "video.c2": "Стартовые огни и телеметрия F1",
      "video.c3": "Новая боковая панель и 46 рулей",
      "video.c4": "Решётка Spa и панель повтора",
      "video.openBili": "Смотреть 2K60 на Bilibili ↗",
      "wheels.title": "Галерея рулей",
      "wheels.subtitle": "46 прозрачных PNG-рулей в комплекте и поддержка папки Custom.",
      "wheels.showAll": "Показать все {n} рулей",
      "wheels.collapse": "Свернуть",
      "wheels.angle": "Угол поворота",
      "wheels.resetAngle": "В центр",
      "wheels.applyHero": "Примерить в превью",
      "wheels.applied": "Применено",
      "info.heading": "Модули и обновления",
      "info.sub": "26 независимых окон и инкрементальные обновления в один клик.",
      "mod.heading": "26 независимых окон",
      "mod.meta": "4 группы · Свободная раскладка",
      "mod.g1": "Пилотаж и телеметрия",
      "mod.g2": "Гонка и стратегия",
      "mod.g3": "Карта и оповещения",
      "mod.g4": "Среда и ассистенты",
      "install.title": "Установка",
      "install.s1": "Скачайте свежий <a href=\"https://github.com/LegendMiss-L/LEGEND-HUD/releases/latest/download/LEGEND-HUD-CN.zip\" class=\"install-zip-link\">LEGEND-HUD-CN.zip</a> (нужен CSP).",
      "install.s2": "Перетащите в Content Manager или распакуйте в корневую папку AC.",
      "install.s3": "На трассе откройте LEGEND Settings на правой панели приложений.",
      "install.s4": "Совет: сохраните или экспортируйте раскладку в Общие → Профили перед обновлением.",
      "cl.title": "Обновления",
      "cl.fullLog": "Весь список ↗",
      "cl.viewRelease": "Release ↗",
      "cl.v139": "Полная поддержка русского (6 языков), обновлённый стиль меню и анимации, светлая тема и блокировка/сохранение повтора.",
      "cl.v138": "Нативное управление повтором AC, отдельная мини-карта, модульные педали и меню из 4 групп.",
      "cl.v136": "Добавлена светлая тема «Чистый белый» и расширена галерея до 46 рулей.",
      "cl.v137": "Исправлена тряска на паузе и порядок позиций в повторе, снижена нагрузка на GPU.",
      "footer.issues": "Баг-репорт",
      "footer.credits": "Благодарности: CHN HUD (CH & CN) · CMRT Essential / Complete HUD (CMRT Group).",
      "footer.colNav": "Навигация",
      "footer.colProject": "Проект",
      "footer.colCredits": "Благодарности",
    },
  };

  let remoteVersion = {
    version: "1.4.0",
    date: "2027-01-02",
    releaseUrl: `https://github.com/${REPO}/releases/tag/v1.4.0`,
    notes: {
      "zh-tw": "【提醒】本版首次將應用名稱永久固定為 LEGEND HUD，升級後僅需重新確認或載入一次「一般 → 佈局方案」，此後所有更新皆自動保留排版。\n1. 燃油計算系統全面重構：僅採納完整有效飛行圈（跑滿 85% 里程、無進站/加油/瞬移，支援發車首圈），鎖定玩家自身車輛防止觀戰清空紀錄，修復限時賽向上取整與小油箱誤報警。\n2. 國內外免 VPN 7 路競速熱更新：內建 gh-proxy / Gcore / Fastly / Cloudflare 多路節點與最快鏡像記憶，支援清單撕裂自動回退 @main 自癒與單檔案自動重試。\n3. CSP 0.3.x 相容性加固：補齊根目錄 icon.png 與 [CORE] LAZY=NONE，加固啟動判空與鉤子註冊防護，杜絕新版 CSP 安裝後無圖示或未啟用。\n4. 永久固定應用名 LEGEND HUD：後續版本升級不再更動視窗座標前綴，徹底告別升級後 26 個視窗佈局重置。",
      "zh-cn": "【提醒】本版首次将应用名称永久固定为 LEGEND HUD，升级后仅需重新确认或载入一次「常规 → 布局方案」，此后所有更新均自动保留排版。\n1. 燃油计算系统全面重构：仅采纳完整有效飞行圈（跑满 85% 里程、无进站/加油/瞬移，支持发车首圈），锁定玩家自身车辆防止观战清空记录，修复限时赛向上取整与小油箱误报警。\n2. 国内外免 VPN 7 路竞速热更新：内置 gh-proxy / Gcore / Fastly / Cloudflare 多路节点与最快镜像记忆，支持清单撕裂自动回退 @main 自愈与单文件自动重试。\n3. CSP 0.3.x 兼容性加固：补齐根目录 icon.png 与 [CORE] LAZY=NONE，加固启动判空与钩子注册防护，杜绝新版 CSP 安装后无图标或未激活。\n4. 永久固定应用名 LEGEND HUD：后续版本升级不再改变窗口坐标前缀，彻底告别升级后 26 个窗口布局重置。",
      en: "Tip: This release permanently fixes the app name to LEGEND HUD. Re-apply your layout profile once after updating—future updates will keep all 26 window positions automatically.\n1. Fuel calculator overhaul: accepts only full valid flying laps (>=85% track length, no pit/refuel/teleport, grid start supported), locks sampling to player car 0 so spectating never wipes history, fixes timed-race ceiling rounding and small-tank alerts.\n2. VPN-free 7-mirror parallel updater race: built-in gh-proxy / Gcore / Fastly / Cloudflare mirrors with sticky fastest-mirror memory, automatic @main self-healing fallback, and per-file retry.\n3. CSP 0.3.x compatibility hardening: added root icon.png and [CORE] LAZY=NONE, plus startup nil guards and pcall-protected hook registration.\n4. Permanently fixed app NAME to LEGEND HUD so future upgrades preserve all 26 window positions and visibility states.",
      ru: "Совет: В этой версии имя приложения навсегда зафиксировано как LEGEND HUD. После обновления примените профиль раскладки один раз — далее позиции окон будут сохраняться автоматически.\n1. Переработан расчёт топлива: учитываются только полные чистые круги (>=85% трассы, без пит-лейна и телепортов), фиксация на автомобиле игрока 0, исправлены гонки по времени и тревога для малого бака.\n2. Параллельное обновление через 7 зеркал без VPN: gh-proxy / Gcore / Fastly / Cloudflare с запоминанием самого быстрого зеркала, автовосстановлением @main и повтором загрузки.\n3. Усилена совместимость с CSP 0.3.x: добавлены корневой icon.png и [CORE] LAZY=NONE, защита pcall при старте и регистрации хуков.\n4. Имя приложения навсегда зафиксировано как LEGEND HUD — будущие обновления больше не сбрасывают позиции 26 окон.",
    },
  };

  const savedLang = captureMode ? "zh-TW" : localStorage.getItem("legend_lang");
  let currentLang = savedLang && I18N[savedLang] ? savedLang : "zh-TW";
  let currentBrand = "all";
  let wheelsExpanded = false;

  const sysLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const savedTheme = params.get("theme") || (captureMode ? "dark" : (localStorage.getItem("legend_theme") || (sysLight ? "light" : "dark")));
  let currentTheme = savedTheme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = currentTheme;

  // ===== Two-Layer Neverlose Starfield + Foreground Depth Canvas =====
  function initStarfield() {
    const canvas = document.getElementById("starfield");
    const fgCanvas = document.getElementById("starfield-fg");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const fgCtx = fgCanvas ? fgCanvas.getContext("2d") : null;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    if (fgCanvas) {
      fgCanvas.width = w;
      fgCanvas.height = h;
    }

    let seed = 133742;
    const rand = () => {
      if (!captureMode) return Math.random();
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const starCount = captureMode ? 165 : Math.min(180, Math.floor((w * h) / 7600));
    const stars = Array.from({ length: starCount }, () => ({
      x: rand() * w,
      y: rand() * h,
      r: rand() * 1.25 + 0.4,
      a: rand() * 0.56 + 0.22,
      vy: -(rand() * 0.14 + 0.03),
      vx: (rand() - 0.5) * 0.04,
      tw: rand() * Math.PI * 2,
      layer: 0.25 + rand() * 0.75,
    }));

    const bokehCount = captureMode ? 10 : Math.min(12, Math.max(6, Math.floor(w / 140)));
    const bokeh = Array.from({ length: bokehCount }, () => ({
      x: rand() * w,
      y: rand() * h,
      r: rand() * 4.2 + 2.2,
      a: rand() * 0.16 + 0.06,
      vy: -(rand() * 0.22 + 0.08),
    }));

    // Sparse foreground specks floating in front of the tilted hero UI
    const fgCount = captureMode ? 12 : 14;
    const fgSpecks = Array.from({ length: fgCount }, () => ({
      x: w * 0.38 + rand() * w * 0.62,
      y: rand() * h * 0.92,
      r: rand() * 1.7 + 0.7,
      a: rand() * 0.32 + 0.14,
      vy: -(rand() * 0.18 + 0.05),
      soft: rand() > 0.55,
    }));

    let scrollY = window.scrollY;
    if (!captureMode) {
      window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });
      window.addEventListener("resize", () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        if (fgCanvas) {
          fgCanvas.width = w;
          fgCanvas.height = h;
        }
      });
    }

    function drawFrame(t) {
      const isLight = currentTheme === "light";
      const rgb = isLight ? "35, 52, 92" : "255, 255, 255";
      const alphaMul = isLight ? 0.38 : 1.0;

      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!captureMode) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -6) { s.y = h + 6; s.x = rand() * w; }
          if (s.x < -6) s.x = w + 6;
          if (s.x > w + 6) s.x = -6;
        }
        const tw = captureMode ? 1 : 0.8 + 0.2 * Math.sin(t * 0.001 + s.tw);
        const py = ((s.y - scrollY * 0.06 * s.layer) % (h + 12) + (h + 12)) % (h + 12) - 6;
        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(s.a * tw * alphaMul).toFixed(3)})`;
        ctx.fill();
      }

      for (const b of bokeh) {
        if (!captureMode) {
          b.y += b.vy;
          if (b.y < -16) { b.y = h + 16; b.x = rand() * w; }
        }
        const py = ((b.y - scrollY * 0.12) % (h + 32) + (h + 32)) % (h + 32) - 16;
        const g = ctx.createRadialGradient(b.x, py, 0, b.x, py, b.r * 2.2);
        g.addColorStop(0, `rgba(${rgb}, ${(b.a * alphaMul).toFixed(3)})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.beginPath();
        ctx.arc(b.x, py, b.r * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }

      if (fgCtx) {
        fgCtx.clearRect(0, 0, w, h);
        const fgVisible = !captureMode && scrollY < h * 0.85;
        if (fgVisible || captureMode === "hero") {
          for (const f of fgSpecks) {
            if (!captureMode) {
              f.y += f.vy;
              if (f.y < -12) { f.y = h + 12; }
            }
            const py = f.y - scrollY * 0.18;
            if (f.soft) {
              const g = fgCtx.createRadialGradient(f.x, py, 0, f.x, py, f.r * 2.8);
              g.addColorStop(0, `rgba(${rgb}, ${(f.a * 0.65 * alphaMul).toFixed(3)})`);
              g.addColorStop(1, `rgba(${rgb}, 0)`);
              fgCtx.beginPath();
              fgCtx.arc(f.x, py, f.r * 2.8, 0, Math.PI * 2);
              fgCtx.fillStyle = g;
              fgCtx.fill();
            } else {
              fgCtx.beginPath();
              fgCtx.arc(f.x, py, f.r * 0.85, 0, Math.PI * 2);
              fgCtx.fillStyle = `rgba(${rgb}, ${(f.a * alphaMul).toFixed(3)})`;
              fgCtx.fill();
            }
          }
        }
      }

      if (!captureMode) requestAnimationFrame(drawFrame);
    }

    drawFrame(0);
    window.__redrawStarfield = () => drawFrame(0);
  }

  // ===== Neverlose Radial Expanding Dark / Light Theme Toggle =====
  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;

    function applyTheme(next) {
      currentTheme = next === "light" ? "light" : "dark";
      document.documentElement.dataset.theme = currentTheme;
      localStorage.setItem("legend_theme", currentTheme);
      if (window.__syncMockTheme) window.__syncMockTheme(currentTheme === "light");
      if (window.__redrawStarfield) window.__redrawStarfield();
    }

    btn.addEventListener("click", (e) => {
      const next = currentTheme === "dark" ? "light" : "dark";
      const rect = btn.getBoundingClientRect();
      const x = e.clientX || (rect.left + rect.width / 2);
      const y = e.clientY || (rect.top + rect.height / 2);
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        applyTheme(next);
        return;
      }

      const transition = document.startViewTransition(() => applyTheme(next));
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 1050,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            fill: "both",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      });
    });
  }

  // ===== Mobile Auto-Scale for the 1:1 Real HUD Window =====
  function initHudScale() {
    const stage = document.getElementById("hud-scale-stage");
    const win = document.getElementById("hud-window");
    const showcase = document.getElementById("hero-showcase");
    if (!stage || !win || !showcase) return;

    function applyScale() {
      if (captureMode === "hero" || window.innerWidth > 1080) {
        stage.style.width = "";
        stage.style.height = "";
        stage.style.transform = "";
        showcase.style.height = "";
        return;
      }
      const pad = window.innerWidth <= 560 ? 32 : 48;
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const avail = Math.min(showcase.clientWidth || (vw - pad), vw - pad);
      const nativeW = 750;
      const nativeH = win.offsetHeight || 540;
      const scale = Math.min(1, Math.max(0.3, avail / nativeW));
      stage.style.width = `${nativeW}px`;
      stage.style.height = `${nativeH}px`;
      stage.style.transform = `scale(${scale.toFixed(4)})`;
      showcase.style.height = `${Math.ceil(nativeH * scale)}px`;
    }

    window.addEventListener("resize", applyScale);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(applyScale);
    }
    setTimeout(applyScale, 120);
    applyScale();
    window.__applyHudScale = applyScale;
  }

  // ===== 1:1 Real HUD Mockup + Inertial 3D Mouse Parallax =====
  function initMockup() {
    let mockBrand = "all";
    let mockWheelFile = "Moza/MOZA_FSR2.png";

    const wheelImg = document.getElementById("mock-wheel-img");
    const wheelNameEl = document.getElementById("mock-wheel-name");
    const wheelSubEl = document.getElementById("mock-wheel-sub");
    const wgPills = document.getElementById("mock-wg-pills");
    const wgGrid = document.getElementById("mock-wg-grid");

    function updateMockPreview(w) {
      if (!w || !wheelImg) return;
      mockWheelFile = w.file;
      wheelImg.src = `${WHEEL_CDN}${w.file}`;
      wheelImg.onerror = () => {
        if (!wheelImg.dataset.fallback) {
          wheelImg.dataset.fallback = "1";
          wheelImg.src = `${WHEEL_RAW}${w.file}`;
        }
      };
      const name = typeof w.name === "string" ? w.name : (w.name[currentLang] || w.name["zh-TW"]);
      if (wheelNameEl) wheelNameEl.textContent = name;
      if (wheelSubEl) {
        const b = BRANDS.find((x) => x.id === w.brand);
        const bLbl = b ? (typeof b.label === "string" ? b.label : (b.label[currentLang] || b.label["zh-TW"])) : w.brand;
        wheelSubEl.textContent = `${bLbl} · ${WHEELS.length}`;
      }
    }

    function renderMiniGallery() {
      if (wgPills) {
        wgPills.innerHTML = "";
        BRANDS.forEach((b) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `wg-pill${mockBrand === b.id ? " active" : ""}`;
          btn.textContent = typeof b.label === "string" ? b.label : (b.label[currentLang] || b.label["zh-TW"]);
          btn.addEventListener("click", () => {
            mockBrand = b.id;
            renderMiniGallery();
          });
          wgPills.appendChild(btn);
        });
      }
      if (wgGrid) {
        wgGrid.innerHTML = "";
        const candidates = mockBrand === "all"
          ? [
              WHEELS.find((w) => w.file === "Moza/MOZA_FSR2.png"),
              WHEELS.find((w) => w.file === "Simagic/Simagic_GT_NEO.png"),
              WHEELS.find((w) => w.file === "PXN/PXN_GT_ONE.png"),
            ].filter(Boolean)
          : WHEELS.filter((w) => w.brand === mockBrand && !w.isSimple).slice(0, 3);
        candidates.forEach((w) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `wg-tile${mockWheelFile === w.file ? " active" : ""}`;
          const img = document.createElement("img");
          img.src = `${WHEEL_CDN}${w.file}`;
          img.alt = typeof w.name === "string" ? w.name : w.name["zh-TW"];
          img.onerror = () => {
            if (!img.dataset.fallback) {
              img.dataset.fallback = "1";
              img.src = `${WHEEL_RAW}${w.file}`;
            }
          };
          const sp = document.createElement("span");
          sp.textContent = typeof w.name === "string" ? w.name : (w.name[currentLang] || w.name["zh-TW"]);
          btn.append(img, sp);
          btn.addEventListener("click", () => {
            updateMockPreview(w);
            renderMiniGallery();
          });
          wgGrid.appendChild(btn);
        });
      }
    }

    updateMockPreview(WHEELS.find((w) => w.file === mockWheelFile) || WHEELS[2]);
    renderMiniGallery();
    window.__renderMiniGallery = renderMiniGallery;
    window.__applyWheelToHero = (w) => {
      if (!w || w.isSimple || !w.file) return false;
      updateMockPreview(w);
      renderMiniGallery();
      return true;
    };

    // Flat Minimal Silver RPM Blocks + Live Subtle Breathing / Hover Scrub
    const rpmBars = document.getElementById("mock-rpm-bars");
    const rpmBox = rpmBars ? rpmBars.closest(".hud-rpm-box") : null;
    const rpmValEl = rpmBox ? rpmBox.querySelector(".hud-rpm-readout strong") : null;
    const rpmSegs = [];
    if (rpmBars) {
      for (let i = 0; i < 18; i++) {
        const el = document.createElement("span");
        el.className = "rpm-seg";
        if (i < 11) el.classList.add("lit");
        if (i >= 14) el.classList.add("red-zone");
        rpmBars.appendChild(el);
        rpmSegs.push(el);
      }
    }

    function setRpmRatio(ratio) {
      const clamped = Math.max(0.05, Math.min(1, ratio));
      const litCount = Math.round(clamped * rpmSegs.length);
      for (let i = 0; i < rpmSegs.length; i++) {
        rpmSegs[i].classList.toggle("lit", i < litCount);
      }
      if (rpmValEl) {
        const rpm = Math.round((1400 + clamped * 7200) / 50) * 50;
        rpmValEl.textContent = String(rpm);
      }
    }

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rpmBox && rpmSegs.length && !captureMode && !reduceMotion) {
      let hoveringRpm = false;
      rpmBox.addEventListener("pointermove", (e) => {
        hoveringRpm = true;
        const r = rpmBox.getBoundingClientRect();
        setRpmRatio((e.clientX - r.left) / Math.max(1, r.width));
      });
      rpmBox.addEventListener("pointerleave", () => {
        hoveringRpm = false;
      });
      function tickRpm(ts) {
        if (!hoveringRpm) {
          const wave = 0.56 + 0.19 * Math.sin(ts * 0.00145) + 0.06 * Math.sin(ts * 0.0031);
          setRpmRatio(wave);
        }
        requestAnimationFrame(tickRpm);
      }
      requestAnimationFrame(tickRpm);
    }

    // All 7 Real Theme Presets from menuTheme.lua (including Neverlose White "snow")
    const THEMES = [
      { ac: "#4c76f5", rgb: "76, 118, 245", bg: "#090c14", sb: "#0d121c", cd: "#10141e", ct: "#161b26", label: { "zh-TW": "深曜藍", "zh-CN": "深曜蓝", en: "Obsidian", ru: "Обсидиан" } },
      { ac: "#4c76f5", rgb: "76, 118, 245", bg: "#f4f6fb", sb: "#ebeef5", cd: "#ffffff", ct: "#eef1f7", label: { "zh-TW": "純淨白", "zh-CN": "纯净白", en: "Pure White", ru: "Чистый белый" } },
      { ac: "#e5484d", rgb: "229, 72, 77", bg: "#0c0d10", sb: "#090a0d", cd: "#131419", ct: "#191a21", label: { "zh-TW": "碳黑緋紅", "zh-CN": "碳黑绯红", en: "Crimson", ru: "Карбон-красный" } },
      { ac: "#2ad89e", rgb: "42, 216, 158", bg: "#090f11", sb: "#070c0e", cd: "#0e171a", ct: "#131e22", label: { "zh-TW": "暗夜翡翠", "zh-CN": "暗夜翡翠", en: "Emerald", ru: "Изумруд" } },
      { ac: "#38bdf8", rgb: "56, 189, 248", bg: "#12151d", sb: "#0e1118", cd: "#191d28", ct: "#1f2432", label: { "zh-TW": "極地岩灰", "zh-CN": "极地岩灰", en: "Arctic", ru: "Арктик" } },
      { ac: "#9b6bff", rgb: "155, 107, 255", bg: "#0c0a13", sb: "#09080f", cd: "#13101e", ct: "#191528", label: { "zh-TW": "星雲幻紫", "zh-CN": "星云幻紫", en: "Violet", ru: "Фиолет" } },
      { ac: "#f59e0b", rgb: "245, 158, 11", bg: "#0e0d0b", sb: "#0b0a09", cd: "#161411", ct: "#1d1a16", label: { "zh-TW": "黑金琥珀", "zh-CN": "黑金琥珀", en: "Amber", ru: "Янтарь" } },
    ];
    let themeIdx = currentTheme === "light" ? 1 : 0;
    const tiltEl = document.getElementById("hud-tilt");
    const themeBtn = document.getElementById("theme-cycle-btn");
    const themeLabel = document.getElementById("theme-label");
    function applyMockThemeIdx(idx) {
      themeIdx = idx;
      const t = THEMES[themeIdx];
      if (tiltEl) {
        tiltEl.style.setProperty("--hud-accent", t.ac);
        tiltEl.style.setProperty("--hud-accent-rgb", t.rgb);
        tiltEl.style.setProperty("--hud-bg", t.bg);
        tiltEl.style.setProperty("--hud-sb", t.sb);
        tiltEl.style.setProperty("--hud-card", t.cd);
        tiltEl.style.setProperty("--hud-ctrl", t.ct);
      }
      if (themeLabel) themeLabel.textContent = t.label[currentLang] || t.label["zh-TW"];
    }
    window.__applyThemeLabel = () => {
      if (themeLabel) themeLabel.textContent = THEMES[themeIdx].label[currentLang] || THEMES[themeIdx].label["zh-TW"];
    };
    window.__syncMockTheme = (isLight) => applyMockThemeIdx(isLight ? 1 : 0);
    if (themeBtn && tiltEl) {
      themeBtn.addEventListener("click", () => {
        applyMockThemeIdx((themeIdx + 1) % THEMES.length);
      });
    }
    applyMockThemeIdx(themeIdx);

    document.querySelectorAll(".hud-toggle-row, .hud-switch-btn").forEach((el) => {
      el.addEventListener("click", () => {
        el.dataset.checked = el.dataset.checked === "true" ? "false" : "true";
      });
    });

    const slider = document.getElementById("mock-scale-slider");
    const valEl = document.getElementById("mock-scale-val");
    if (slider && valEl) {
      slider.addEventListener("input", () => {
        const v = Number(slider.value);
        const pct = ((v - 30) / 270) * 100;
        slider.style.background = `linear-gradient(90deg, var(--hud-accent) 0%, var(--hud-accent) ${pct}%, #2b3140 ${pct}%, #2b3140 100%)`;
        valEl.textContent = (v / 100).toFixed(2);
      });
    }

    // Straight upright HUD display (no 3D hover tilt)
  }

  // ===== Bento Market-Style Wheel Rows =====
  function renderBentoWheelRows() {
    const host = document.getElementById("bento-wheel-rows");
    if (!host) return;
    host.innerHTML = "";
    const picks = [
      WHEELS.find((w) => w.file === "Moza/MOZA_FSR2.png"),
      WHEELS.find((w) => w.file === "Simagic/Simagic_GT_NEO.png"),
      WHEELS.find((w) => w.file === "Fanatec/Fanatec_BMW_M4_GT3.png"),
    ].filter(Boolean);
    const builtinLbl = I18N[currentLang]["bento.builtin"] || "Built-in";
    picks.forEach((w) => {
      const row = document.createElement("div");
      row.className = "bento-wrow";
      const img = document.createElement("img");
      img.src = `${WHEEL_CDN}${w.file}`;
      img.alt = w.name;
      img.onerror = () => {
        if (!img.dataset.fallback) {
          img.dataset.fallback = "1";
          img.src = `${WHEEL_RAW}${w.file}`;
        }
      };
      const name = document.createElement("strong");
      const brand = w.brand.charAt(0).toUpperCase() + w.brand.slice(1);
      name.textContent = `${brand} ${w.name}`;
      const badge = document.createElement("span");
      badge.textContent = builtinLbl;
      row.append(img, name, badge);
      host.appendChild(row);
    });
  }

  function simpleWheelSvg() {
    return `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="60" cy="60" r="46" stroke="#dce5f5" stroke-width="10"/>
      <path d="M18 56 H102" stroke="#9aa8c4" stroke-width="7" stroke-linecap="round"/>
      <path d="M60 60 V102" stroke="#9aa8c4" stroke-width="8" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="14" fill="#171e2f" stroke="#5282ff" stroke-width="3"/>
      <rect x="57" y="10" width="6" height="10" rx="2" fill="#5282ff"/>
    </svg>`;
  }

  function renderBrandFilters() {
    const host = document.getElementById("brand-filters");
    if (!host) return;
    host.innerHTML = "";
    BRANDS.forEach((b) => {
      const count = b.id === "all" ? WHEELS.length : WHEELS.filter((w) => w.brand === b.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill${currentBrand === b.id ? " active" : ""}`;
      const label = typeof b.label === "string" ? b.label : (b.label[currentLang] || b.label["zh-TW"]);
      btn.innerHTML = `<span>${label}</span><span class="filter-count">${count}</span>`;
      btn.addEventListener("click", () => {
        currentBrand = b.id;
        renderBrandFilters();
        renderWheels(true);
      });
      host.appendChild(btn);
    });
  }

  let wheelAnimTimer = null;

  function getBrandLabelMap() {
    const map = {};
    BRANDS.forEach((b) => {
      map[b.id] = typeof b.label === "string" ? b.label : (b.label[currentLang] || b.label["zh-TW"]);
    });
    return map;
  }

  function getOrderedAllWheels() {
    const featured = WHEELS.filter((w) => w.featured);
    const rest = WHEELS.filter((w) => !w.featured && !w.isSimple);
    const simple = WHEELS.filter((w) => w.isSimple);
    return featured.concat(rest, simple);
  }

  function createWheelCard(w, brandLabelMap) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "wheel-card";
    const displayName = typeof w.name === "string" ? w.name : (w.name[currentLang] || w.name["zh-TW"]);

    const wrap = document.createElement("div");
    wrap.className = "wheel-img-wrap";
    if (w.isSimple) {
      wrap.innerHTML = simpleWheelSvg();
    } else {
      const img = document.createElement("img");
      img.alt = `${brandLabelMap[w.brand]} ${displayName}`;
      if (!captureMode) img.loading = "lazy";
      img.src = `${WHEEL_CDN}${w.file}`;
      img.onerror = () => {
        if (!img.dataset.fallback) {
          img.dataset.fallback = "1";
          img.src = `${WHEEL_RAW}${w.file}`;
        }
      };
      wrap.appendChild(img);
    }

    const tag = document.createElement("span");
    tag.className = "wheel-brand-tag";
    tag.textContent = brandLabelMap[w.brand];

    const nameEl = document.createElement("span");
    nameEl.className = "wheel-name";
    nameEl.textContent = displayName;

    card.append(wrap, tag, nameEl);
    card.addEventListener("click", () => {
      if (window.__openWheelModal) window.__openWheelModal(w, brandLabelMap[w.brand], displayName);
    });
    return card;
  }

  function syncWheelMoreBtn(canToggleMore) {
    const moreWrap = document.getElementById("wheel-more-wrap");
    const moreBtn = document.getElementById("wheel-more-btn");
    const moreLabel = document.getElementById("wheel-more-label");
    if (!moreWrap || !moreBtn) return;
    if (captureMode || !canToggleMore) {
      moreWrap.hidden = true;
      return;
    }
    moreWrap.hidden = false;
    const tpl = wheelsExpanded
      ? (I18N[currentLang]["wheels.collapse"] || "Collapse")
      : (I18N[currentLang]["wheels.showAll"] || "Show all {n} wheels");
    const txt = tpl.replace("{n}", String(WHEELS.length));
    if (moreLabel) {
      moreLabel.textContent = txt;
    } else {
      moreBtn.textContent = txt;
    }
    moreBtn.classList.toggle("expanded", wheelsExpanded);
    moreBtn.setAttribute("aria-expanded", String(wheelsExpanded));
  }

  function renderWheels(animate = false) {
    const stage = document.getElementById("wheel-stage");
    const grid = document.getElementById("wheel-grid");
    if (!grid) return;

    if (wheelAnimTimer) {
      clearTimeout(wheelAnimTimer);
      wheelAnimTimer = null;
    }
    if (stage) {
      stage.classList.remove("is-animating");
      stage.style.height = "";
    }

    grid.innerHTML = "";
    const baseList = currentBrand === "all" ? getOrderedAllWheels() : WHEELS.filter((w) => w.brand === currentBrand);
    let list;
    let canToggleMore = false;
    if (captureMode === "wheels") {
      list = WHEELS.filter((w) => w.featured).slice(0, 12);
    } else if (currentBrand === "all" && !wheelsExpanded && baseList.length > 12) {
      list = baseList.slice(0, 12);
      canToggleMore = true;
    } else {
      list = baseList;
      canToggleMore = currentBrand === "all" && baseList.length > 12;
    }

    syncWheelMoreBtn(canToggleMore);

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldAnimate = animate && !captureMode && !reduceMotion;
    const brandLabelMap = getBrandLabelMap();

    list.forEach((w, idx) => {
      const card = createWheelCard(w, brandLabelMap);
      if (shouldAnimate) {
        card.classList.add("is-entering");
        card.style.setProperty("--stagger", `${Math.min(idx, 12) * 16}ms`);
      }
      grid.appendChild(card);
    });

    if (shouldAnimate) {
      wheelAnimTimer = setTimeout(() => {
        grid.querySelectorAll(".wheel-card.is-entering").forEach((c) => {
          c.classList.remove("is-entering");
          c.style.removeProperty("--stagger");
        });
        wheelAnimTimer = null;
      }, 650);
    }
  }

  function toggleWheelsExpand() {
    const stage = document.getElementById("wheel-stage");
    const grid = document.getElementById("wheel-grid");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!stage || !grid || currentBrand !== "all" || captureMode || reduceMotion) {
      wheelsExpanded = !wheelsExpanded;
      renderWheels();
      return;
    }
    if (wheelAnimTimer) return;

    const allWheels = getOrderedAllWheels();
    const brandLabelMap = getBrandLabelMap();

    if (!wheelsExpanded) {
      wheelsExpanded = true;
      syncWheelMoreBtn(true);

      const startH = stage.offsetHeight;
      const frag = document.createDocumentFragment();
      const added = [];
      allWheels.slice(12).forEach((w, idx) => {
        const card = createWheelCard(w, brandLabelMap);
        card.classList.add("is-entering");
        card.style.setProperty("--stagger", `${Math.min(idx, 18) * 20}ms`);
        added.push(card);
        frag.appendChild(card);
      });
      grid.appendChild(frag);

      const endH = grid.scrollHeight;
      stage.style.height = `${startH}px`;
      stage.classList.add("is-animating");
      void stage.offsetHeight;
      stage.style.height = `${endH}px`;

      wheelAnimTimer = setTimeout(() => {
        stage.classList.remove("is-animating");
        stage.style.height = "";
        added.forEach((c) => {
          c.classList.remove("is-entering");
          c.style.removeProperty("--stagger");
        });
        wheelAnimTimer = null;
      }, 860);
    } else {
      wheelsExpanded = false;
      syncWheelMoreBtn(true);

      const startH = stage.offsetHeight;
      const cards = Array.from(grid.children);
      const keepCount = Math.min(12, cards.length);
      const extraCards = cards.slice(keepCount);
      extraCards.forEach((c) => c.classList.add("is-exiting"));

      const lastKept = cards[keepCount - 1];
      const endH = lastKept ? (lastKept.offsetTop + lastKept.offsetHeight) : startH;

      stage.style.height = `${startH}px`;
      stage.classList.add("is-animating");
      void stage.offsetHeight;
      stage.style.height = `${endH}px`;

      const sec = document.getElementById("wheels");
      if (sec) {
        const secRect = sec.getBoundingClientRect();
        if (secRect.top < -240) {
          const targetTop = Math.max(0, window.scrollY + secRect.top - 72);
          window.scrollTo({ top: targetTop, behavior: "smooth" });
        }
      }

      wheelAnimTimer = setTimeout(() => {
        extraCards.forEach((c) => c.remove());
        stage.classList.remove("is-animating");
        stage.style.height = "";
        wheelAnimTimer = null;
      }, 540);
    }
  }

  function renderModules() {
    [
      ["chips-driving", MODULES.driving],
      ["chips-race", MODULES.race],
      ["chips-awareness", MODULES.awareness],
      ["chips-utility", MODULES.utility],
    ].forEach(([id, dict]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = (dict[currentLang] || dict["zh-TW"])
        .map((label) => `<span class="mod-tag">${label}</span>`)
        .join("");
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatChangelogLine(text) {
    let html = escapeHtml(text);
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="cl-em">$1</strong>');
    html = html.replace(/^([^：:]{2,36}[：:])/, '<strong class="cl-em">$1</strong>');
    html = html.replace(
      /(ru\.json|quart-out|syncThemeColors\(\)|gui\.ini|ui\.onUIFinale|ui\.onExclusiveHUD|version\.json|update_manifest\.json|LEGEND-HUD-CN\.zip|V\d+\.\d+\.\d+(?:\.\d+)?(?:[~-]\d+\.\d+\.\d+(?:\.\d+)?)?)/g,
      '<code class="cl-code">$1</code>'
    );
    return html.replace(/「([^」]{1,28})」/g, '「<strong class="cl-em">$1</strong>」');
  }

  function renderChangelog() {
    const ver = remoteVersion.version || "1.4.0";
    const date = remoteVersion.date || "2027-01-02";
    const verTag = `V${ver}`;

    const heroPill = document.getElementById("hero-version-pill");
    if (heroPill) heroPill.textContent = verTag;

    const mockVer = document.getElementById("mock-ver");
    if (mockVer) mockVer.textContent = verTag;

    const codeVer = document.getElementById("bento-code-ver");
    if (codeVer) codeVer.textContent = `"${ver}"`;

    const pkgVer = document.getElementById("bento-pkg-ver");
    if (pkgVer) pkgVer.textContent = `${verTag} · CSP`;

    const footerVer = document.getElementById("footer-ver");
    if (footerVer) footerVer.textContent = verTag;

    const ctaText = document.getElementById("hero-cta-text");
    if (ctaText) {
      const tpl = I18N[currentLang]["hero.ctaPrimary"] || "Download {ver}";
      ctaText.textContent = tpl.replace("{ver}", verTag);
    }

    const title = document.getElementById("cl-latest-title");
    if (title) title.textContent = verTag;

    const dateEl = document.getElementById("cl-latest-date");
    if (dateEl) dateEl.textContent = date;

    const link = document.getElementById("cl-release-link");
    if (link && remoteVersion.releaseUrl) link.href = remoteVersion.releaseUrl;

    const tipEl = document.getElementById("cl-tip-bar");
    const listEl = document.getElementById("cl-notes-list");
    if (listEl) {
      const key = currentLang === "zh-TW" ? "zh-tw" : (currentLang === "zh-CN" ? "zh-cn" : (currentLang === "ru" ? "ru" : "en"));
      const raw = (remoteVersion.notes && (remoteVersion.notes[key] || remoteVersion.notes.en || remoteVersion.notes["zh-tw"])) || "";
      const allLines = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      const tipLine = allLines.find((s) => /^(【提醒】|Tip:|Consejo:|Dica:|Совет:)/i.test(s)) || "";
      const bullets = allLines.filter((s) => s !== tipLine).map((s) => s.replace(/^\d+\.\s*/, "").trim()).filter(Boolean);
      if (tipEl) {
        const displayTip = tipLine
          ? tipLine.replace(/^【提醒】\s*/, "").replace(/^(Tip|Совет):\s*/i, "")
          : (I18N[currentLang]["install.s4"] || "");
        if (displayTip) {
          tipEl.textContent = displayTip;
          tipEl.hidden = false;
        } else {
          tipEl.hidden = true;
        }
      }
      listEl.innerHTML = bullets.map((line) => `<li>${formatChangelogLine(line)}</li>`).join("");
    }
  }

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : "zh-TW";
    if (!captureMode) localStorage.setItem("legend_lang", currentLang);
    document.documentElement.lang = currentLang === "zh-TW" ? "zh-Hant" : (currentLang === "zh-CN" ? "zh-Hans" : (currentLang === "ru" ? "ru" : "en"));
    document.body.classList.toggle("lang-zh-CN", currentLang === "zh-CN");
    document.body.classList.toggle("lang-zh-TW", currentLang === "zh-TW");
    document.body.classList.toggle("lang-ru", currentLang === "ru");

    const curLbl = document.getElementById("lang-current");
    if (curLbl) curLbl.textContent = LANG_SHORT[currentLang] || "繁中";

    document.querySelectorAll(".lang-option").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    const dict = I18N[currentLang];
    if (dict["meta.title"]) document.title = dict["meta.title"];
    const themeCycleBtn = document.getElementById("theme-cycle-btn");
    if (themeCycleBtn && dict["mock.themeTip"]) themeCycleBtn.title = dict["mock.themeTip"];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k].replace("{ver}", `V${remoteVersion.version}`);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });

    if (window.__applyThemeLabel) window.__applyThemeLabel();
    if (window.__renderMiniGallery) window.__renderMiniGallery();
    renderBentoWheelRows();
    renderBrandFilters();
    renderWheels();
    renderModules();
    renderChangelog();
    if (window.__refreshStatsLabels) window.__refreshStatsLabels();
    if (window.__syncNavIndicator) requestAnimationFrame(window.__syncNavIndicator);
    if (window.__applyHudScale) requestAnimationFrame(window.__applyHudScale);
  }

  // ===== Dropdown Language Switcher + Mobile Menu =====
  function initHeaderMenus() {
    const langDD = document.getElementById("lang-dd");
    const langBtn = document.getElementById("lang-trigger");
    const burger = document.getElementById("nav-burger");
    const drawer = document.getElementById("mobile-drawer");

    if (langDD && langBtn) {
      langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = langDD.classList.toggle("open");
        langBtn.setAttribute("aria-expanded", String(open));
        if (open && drawer && burger) {
          drawer.classList.remove("open");
          burger.classList.remove("open");
          burger.setAttribute("aria-expanded", "false");
        }
      });
      document.querySelectorAll(".lang-option").forEach((opt) => {
        opt.addEventListener("click", () => {
          applyLanguage(opt.dataset.lang);
          langDD.classList.remove("open");
          langBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    if (burger && drawer) {
      burger.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = drawer.classList.toggle("open");
        burger.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", String(open));
        if (open && langDD && langBtn) {
          langDD.classList.remove("open");
          langBtn.setAttribute("aria-expanded", "false");
        }
      });
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          drawer.classList.remove("open");
          burger.classList.remove("open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.addEventListener("click", () => {
      if (langDD && langBtn) {
        langDD.classList.remove("open");
        langBtn.setAttribute("aria-expanded", "false");
      }
      if (drawer && burger) {
        drawer.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (langDD && langBtn) {
          langDD.classList.remove("open");
          langBtn.setAttribute("aria-expanded", "false");
        }
        if (drawer && burger) {
          drawer.classList.remove("open");
          burger.classList.remove("open");
          burger.setAttribute("aria-expanded", "false");
        }
      }
    });
  }

  // ===== Sliding Navbar Active Pill (Hover Tracking + Scroll Spy) =====
  function initNavPills() {
    const navWrap = document.getElementById("nav-pills");
    const pills = Array.from(document.querySelectorAll(".nav-pill"));
    const indicator = document.getElementById("nav-pill-indicator");
    if (!pills.length || !indicator) return;

    const sectionIds = pills.map((p) => (p.getAttribute("href") || "").replace(/^#/, "")).filter(Boolean);
    let activeNavId = sectionIds[0] || "hero";
    let hoveredEl = null;
    let lockUntil = 0;

    function moveIndicatorTo(el) {
      if (!el) return;
      indicator.style.width = `${el.offsetWidth}px`;
      indicator.style.transform = `translateX(${el.offsetLeft}px)`;
    }

    function syncIndicator() {
      const target = hoveredEl
        || pills.find((p) => p.dataset.navId === activeNavId || p.getAttribute("href") === `#${activeNavId}`)
        || pills[0];
      moveIndicatorTo(target);
    }

    function setActiveNav(id) {
      if (!id) return;
      activeNavId = id;
      pills.forEach((p) => {
        const pid = (p.getAttribute("href") || "").replace(/^#/, "");
        p.classList.toggle("active", pid === id);
      });
      syncIndicator();
    }

    pills.forEach((p) => {
      const pid = (p.getAttribute("href") || "").replace(/^#/, "");
      p.dataset.navId = pid;
      p.addEventListener("mouseenter", () => {
        hoveredEl = p;
        moveIndicatorTo(p);
      });
      p.addEventListener("focus", () => {
        hoveredEl = p;
        moveIndicatorTo(p);
      });
      p.addEventListener("click", () => {
        lockUntil = Date.now() + 750;
        setActiveNav(pid);
      });
    });

    if (navWrap) {
      navWrap.addEventListener("mouseleave", () => {
        hoveredEl = null;
        syncIndicator();
      });
      navWrap.addEventListener("focusout", (e) => {
        if (!navWrap.contains(e.relatedTarget)) {
          hoveredEl = null;
          syncIndicator();
        }
      });
    }

    window.addEventListener("scroll", () => {
      if (Date.now() < lockUntil) return;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      if (scrollBottom >= docH - 60) {
        setActiveNav(sectionIds[sectionIds.length - 1]);
        return;
      }
      const probeY = window.scrollY + 220;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const sec = document.getElementById(id);
        if (sec && sec.offsetTop <= probeY) current = id;
      }
      if (current !== activeNavId) setActiveNav(current);
    }, { passive: true });

    window.addEventListener("resize", syncIndicator);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncIndicator);
    }
    window.__syncNavIndicator = syncIndicator;
    setActiveNav(activeNavId);
  }

  // ===== Subtle Scroll-Reveal Animations =====
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (captureMode || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }

  function compareSemver(a, b) {
    const pa = String(a || "0").split(".").map((n) => parseInt(n, 10) || 0);
    const pb = String(b || "0").split(".").map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const da = pa[i] || 0;
      const db = pb[i] || 0;
      if (da !== db) return da > db ? 1 : -1;
    }
    return 0;
  }

  async function fetchLiveVersion() {
    if (captureMode) return;
    for (const url of [`./version.json?t=${Date.now()}`, `${RAW_BASE}version.json?t=${Date.now()}`, `${CDN_BASE}version.json`]) {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) continue;
        const data = await res.json();
        if (data && data.version) {
          if (compareSemver(data.version, remoteVersion.version) >= 0) {
            remoteVersion = data;
            renderChangelog();
          }
          return;
        }
      } catch (_) {}
    }
  }

  // ===== Video Showcase Modal (Bilibili Embed) =====
  function initVideoModal() {
    const modal = document.getElementById("video-modal");
    const backdrop = document.getElementById("video-modal-backdrop");
    const closeBtn = document.getElementById("video-modal-close");
    const iframe = document.getElementById("video-modal-iframe");
    const titleEl = document.getElementById("video-modal-title");
    const extEl = document.getElementById("video-modal-ext");
    if (!modal || !iframe) return;

    function openVideo(bvid, startSec, titleText) {
      const t = Number(startSec) || 0;
      const url = `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(bvid)}&high_quality=1&danmaku=0&autoplay=1&t=${t}`;
      iframe.src = url;
      if (titleEl) titleEl.textContent = titleText || "LEGEND HUD V1.3.6";
      if (extEl) extEl.href = `https://www.bilibili.com/video/${encodeURIComponent(bvid)}/${t > 0 ? `?t=${t}` : ""}`;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeVideo() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      iframe.src = "";
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".video-card").forEach((card) => {
      card.addEventListener("click", () => {
        const bvid = card.dataset.bvid || "BV1kF2ezPEUV";
        const start = card.dataset.start || "0";
        const titleNode = card.querySelector("strong");
        openVideo(bvid, start, titleNode ? titleNode.textContent : "LEGEND HUD V1.3.6");
      });
    });

    if (backdrop) backdrop.addEventListener("click", closeVideo);
    if (closeBtn) closeBtn.addEventListener("click", closeVideo);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeVideo();
      }
    });
  }

  // ===== Steering Wheel Lightbox & Interactive Angle Tester =====
  function initWheelModal() {
    const moreBtn = document.getElementById("wheel-more-btn");
    if (moreBtn) {
      moreBtn.addEventListener("click", toggleWheelsExpand);
      let preloaded = false;
      const preloadNextWheels = () => {
        if (preloaded || wheelsExpanded || captureMode) return;
        preloaded = true;
        getOrderedAllWheels().slice(12, 30).forEach((w) => {
          if (!w.file || w.isSimple) return;
          const img = new Image();
          img.src = `${WHEEL_CDN}${w.file}`;
        });
      };
      moreBtn.addEventListener("mouseenter", preloadNextWheels, { passive: true });
      moreBtn.addEventListener("focus", preloadNextWheels, { passive: true });
    }

    const modal = document.getElementById("wheel-modal");
    const backdrop = document.getElementById("wheel-modal-backdrop");
    const closeBtn = document.getElementById("wheel-modal-close");
    const prevBtn = document.getElementById("wheel-modal-prev");
    const nextBtn = document.getElementById("wheel-modal-next");
    const stageEl = document.getElementById("wheel-modal-stage");
    const indexEl = document.getElementById("wheel-modal-index");
    const brandEl = document.getElementById("wheel-modal-brand");
    const nameEl = document.getElementById("wheel-modal-name");
    const visual = document.getElementById("wheel-modal-visual");
    const slider = document.getElementById("wheel-angle-slider");
    const valEl = document.getElementById("wheel-angle-val");
    const resetBtn = document.getElementById("wheel-angle-reset");
    const applyBtn = document.getElementById("wheel-apply-btn");
    if (!modal || !visual) return;

    let activeWheel = null;
    let activeList = [];
    let activeIdx = 0;

    function setAngle(deg) {
      const a = Math.max(-180, Math.min(180, Number(deg) || 0));
      if (slider) slider.value = String(a);
      if (valEl) valEl.textContent = `${a}°`;
      visual.style.transform = `rotate(${a}deg)`;
    }

    function showWheelAt(idx) {
      if (!activeList.length) return;
      activeIdx = (idx + activeList.length) % activeList.length;
      const w = activeList[activeIdx];
      activeWheel = w;
      const brandLabelMap = getBrandLabelMap();
      const brandLabel = brandLabelMap[w.brand] || w.brand;
      const displayName = typeof w.name === "string" ? w.name : (w.name[currentLang] || w.name["zh-TW"]);
      if (brandEl) brandEl.textContent = brandLabel;
      if (nameEl) nameEl.textContent = displayName;
      if (indexEl) indexEl.textContent = `${activeIdx + 1} / ${activeList.length}`;
      visual.innerHTML = "";
      if (w.isSimple) {
        visual.innerHTML = simpleWheelSvg();
      } else {
        const img = document.createElement("img");
        img.alt = `${brandLabel} ${displayName}`;
        img.src = `${WHEEL_CDN}${w.file}`;
        img.onerror = () => {
          if (!img.dataset.fallback) {
            img.dataset.fallback = "1";
            img.src = `${WHEEL_RAW}${w.file}`;
          }
        };
        visual.appendChild(img);
      }
      if (applyBtn) {
        applyBtn.hidden = !!w.isSimple;
        applyBtn.disabled = false;
        applyBtn.classList.remove("applied");
        applyBtn.textContent = I18N[currentLang]["wheels.applyHero"] || "Preview in Hero HUD";
      }
      setAngle(0);
    }

    function openWheelModal(w) {
      activeList = currentBrand === "all" ? getOrderedAllWheels() : WHEELS.filter((x) => x.brand === currentBrand);
      const found = activeList.findIndex((x) => x.file === w.file && x.isSimple === w.isSimple);
      showWheelAt(found >= 0 ? found : 0);
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeWheelModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (prevBtn) prevBtn.addEventListener("click", () => showWheelAt(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showWheelAt(activeIdx + 1));
    if (stageEl) {
      let touchStartX = null;
      stageEl.addEventListener("touchstart", (e) => {
        touchStartX = e.touches && e.touches[0] ? e.touches[0].clientX : null;
      }, { passive: true });
      stageEl.addEventListener("touchend", (e) => {
        if (touchStartX === null || !e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 45) showWheelAt(dx < 0 ? activeIdx + 1 : activeIdx - 1);
      }, { passive: true });
    }
    if (slider) slider.addEventListener("input", () => setAngle(slider.value));
    if (resetBtn) resetBtn.addEventListener("click", () => setAngle(0));
    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        if (!activeWheel || activeWheel.isSimple) return;
        if (window.__applyWheelToHero && window.__applyWheelToHero(activeWheel)) {
          applyBtn.classList.add("applied");
          applyBtn.textContent = I18N[currentLang]["wheels.applied"] || "Applied";
          setTimeout(() => {
            if (!modal.classList.contains("open")) return;
            applyBtn.classList.remove("applied");
            applyBtn.textContent = I18N[currentLang]["wheels.applyHero"] || "Preview in Hero HUD";
          }, 1600);
        }
      });
    }
    if (backdrop) backdrop.addEventListener("click", closeWheelModal);
    if (closeBtn) closeBtn.addEventListener("click", closeWheelModal);
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") closeWheelModal();
      else if (e.key === "ArrowLeft") showWheelAt(activeIdx - 1);
      else if (e.key === "ArrowRight") showWheelAt(activeIdx + 1);
    });

    window.__openWheelModal = openWheelModal;
  }

  // ===== Minimal Collapsible FAQ =====
  function initFaq() {
    document.querySelectorAll(".faq-item .faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });
  }

  // ===== Live Community Stats (GitHub Stars + Free Abacus Cloud Stars + Rolling Downloads) =====
  function initCommunityStats() {
    const host = document.getElementById("hero-stats");
    if (!host || captureMode) return;

    const CACHE_KEY = "legend_gh_stats_v3";
    const STAR_KEY = "legend_web_starred_v1";
    const DL_OPT_KEY = "legend_gh_dl_opt_v1";
    const ABACUS_GET = "https://abacus.jasoncameron.dev/get/legendmiss-l.github.io/web-stars";
    const ABACUS_HIT = "https://abacus.jasoncameron.dev/hit/legendmiss-l.github.io/web-stars";
    const POLL_MS = 60 * 1000;
    const VIS_MIN_AGE_MS = 15 * 1000;
    const MANUAL_THROTTLE_MS = 3 * 1000;
    const OPT_TTL_MS = 5 * 60 * 1000;

    const SPARK_ANGLES = [0, 60, 120, 180, 240, 300];
    const SPARK_DIST = [17, 16, 18, 17, 16, 18];
    const STAR_ICON_HTML = `<span class="stat-star-wrap" aria-hidden="true"><svg class="stat-star-svg" viewBox="0 0 24 24"><path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z"/></svg>${SPARK_ANGLES.map((a, i) => `<i class="star-spark" style="--a:${a}deg;--d:${SPARK_DIST[i]}px"></i>`).join("")}</span>`;
    const DL_ICON_HTML = `<span class="stat-dl-icon" aria-hidden="true"><svg class="stat-dl-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg></span>`;

    let ghStars = 0;
    let webStars = 0;
    let rawDownloads = 0;
    let shownStars = 0;
    let shownDownloads = 0;
    let lastFetchTs = 0;
    let inFlight = false;
    let starHitInFlight = false;

    function readJson(key) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      } catch (_) {
        return null;
      }
    }

    function writeJson(key, val) {
      try {
        if (val == null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(val));
      } catch (_) {}
    }

    function isLocallyStarred() {
      const s = readJson(STAR_KEY);
      return Boolean(s && s.starred === true);
    }

    function getDlOpt() {
      const o = readJson(DL_OPT_KEY);
      if (o && Date.now() - (Number(o.ts) || 0) < OPT_TTL_MS && (Number(o.delta) || 0) > 0) {
        return { delta: Number(o.delta) || 0, baseDl: Number(o.baseDl) || 0, ts: Number(o.ts) || 0 };
      }
      return null;
    }

    function formatExact(n) {
      return Number(n || 0).toLocaleString("en-US");
    }

    function computeDisplay(nextGhStars, nextWebStars, rDl) {
      const dlOpt = getDlOpt();
      let dDl = rDl;
      if (dlOpt) {
        if (rDl >= dlOpt.baseDl + dlOpt.delta) {
          writeJson(DL_OPT_KEY, null);
        } else {
          dDl = dlOpt.baseDl + dlOpt.delta;
        }
      }
      return {
        stars: (Number(nextGhStars) || 0) + (Number(nextWebStars) || 0),
        downloads: dDl,
        starred: isLocallyStarred(),
      };
    }

    function triggerBurst(pill, cls) {
      if (!pill) return;
      pill.classList.remove(cls);
      void pill.offsetWidth;
      pill.classList.add(cls);
      clearTimeout(pill._burstTimer);
      pill._burstTimer = setTimeout(() => pill.classList.remove(cls), 920);
    }

    function rollNumber(wrapEl, from, to) {
      if (!wrapEl || from === to) return;
      const dir = to > from ? "up" : "down";
      const cur = wrapEl.querySelector(".stat-num-val:not(.is-exit-up):not(.is-exit-down)");
      if (!cur) return;

      wrapEl.querySelectorAll(".is-exit-up, .is-exit-down").forEach((n) => n.remove());
      cur.textContent = formatExact(from);
      const next = document.createElement("strong");
      next.className = `stat-num-val ${dir === "up" ? "is-enter-up" : "is-enter-down"}`;
      next.setAttribute("data-stat", cur.getAttribute("data-stat") || "");
      next.textContent = formatExact(to);
      cur.classList.add(dir === "up" ? "is-exit-up" : "is-exit-down");
      wrapEl.appendChild(next);

      setTimeout(() => {
        cur.remove();
        next.classList.remove("is-enter-up", "is-enter-down");
      }, 480);
    }

    function getTips(starred) {
      const dict = I18N[currentLang] || I18N["zh-tw"];
      return {
        starTip: starred ? (dict["stats.starredTip"] || dict["stats.liveTip"]) : (dict["stats.starTip"] || dict["stats.liveTip"]),
        dlTip: dict["stats.dlTip"] || dict["stats.liveTip"],
        starsLbl: dict["stats.stars"] || "Stars",
        dlLbl: dict["stats.downloads"] || "Downloads",
      };
    }

    function persistCache() {
      writeJson(CACHE_KEY, { ts: lastFetchTs || Date.now(), ghStars, webStars, downloads: rawDownloads });
    }

    function renderStats(nextGhStars, nextWebStars, rDl, animate = false) {
      if (!nextGhStars && !nextWebStars && !rDl) return;
      ghStars = Number(nextGhStars) || 0;
      webStars = Number(nextWebStars) || 0;
      rawDownloads = Number(rDl) || 0;
      const view = computeDisplay(ghStars, webStars, rawDownloads);
      const prevS = shownStars;
      const prevD = shownDownloads;
      shownStars = view.stars;
      shownDownloads = view.downloads;
      const t = getTips(view.starred);

      let starWrap = host.querySelector("[data-stat-wrap='stars']");
      let dlWrap = host.querySelector("[data-stat-wrap='downloads']");

      if (!starWrap || !dlWrap) {
        const parts = [];
        parts.push(`<button type="button" class="hero-stat-pill${view.starred ? " is-starred" : ""}" data-stat-pill="stars" aria-pressed="${view.starred ? "true" : "false"}" title="${t.starTip}"><span class="stat-pill-sheen" aria-hidden="true"></span>${STAR_ICON_HTML}<span class="stat-num-wrap" data-stat-wrap="stars"><strong class="stat-num-val" data-stat="stars">${formatExact(view.stars)}</strong></span> <span data-stat-lbl="stars">${t.starsLbl}</span></button>`);
        parts.push(`<button type="button" class="hero-stat-pill" data-stat-pill="downloads" title="${t.dlTip}"><span class="stat-pill-sheen" aria-hidden="true"></span><i class="stat-live-dot" aria-hidden="true"></i>${DL_ICON_HTML}<span class="stat-num-wrap" data-stat-wrap="downloads"><strong class="stat-num-val" data-stat="downloads">${formatExact(view.downloads)}</strong></span> <span data-stat-lbl="downloads">${t.dlLbl}</span></button>`);
        host.innerHTML = parts.join("");
        host.hidden = false;
        requestAnimationFrame(() => host.classList.add("is-loaded"));
        return;
      }

      const starPill = host.querySelector("[data-stat-pill='stars']");
      const dlPill = host.querySelector("[data-stat-pill='downloads']");
      if (starPill) {
        starPill.title = t.starTip;
        starPill.classList.toggle("is-starred", view.starred);
        starPill.setAttribute("aria-pressed", view.starred ? "true" : "false");
        if (animate && view.stars !== prevS) {
          rollNumber(starWrap, prevS, view.stars);
          if (view.stars > prevS) triggerBurst(starPill, "is-star-burst");
        } else {
          const el = starWrap.querySelector(".stat-num-val:not(.is-exit-up):not(.is-exit-down)");
          if (el) el.textContent = formatExact(view.stars);
        }
      }
      if (dlPill) {
        dlPill.title = t.dlTip;
        if (animate && view.downloads !== prevD) {
          rollNumber(dlWrap, prevD, view.downloads);
          if (view.downloads > prevD) triggerBurst(dlPill, "is-dl-burst");
        } else {
          const el = dlWrap.querySelector(".stat-num-val:not(.is-exit-up):not(.is-exit-down)");
          if (el) el.textContent = formatExact(view.downloads);
        }
      }
    }

    function refreshLabels() {
      const t = getTips(isLocallyStarred());
      const sLbl = host.querySelector("[data-stat-lbl='stars']");
      const dLbl = host.querySelector("[data-stat-lbl='downloads']");
      const starPill = host.querySelector("[data-stat-pill='stars']");
      const dlPill = host.querySelector("[data-stat-pill='downloads']");
      if (sLbl) sLbl.textContent = t.starsLbl;
      if (dLbl) dLbl.textContent = t.dlLbl;
      if (starPill) starPill.title = t.starTip;
      if (dlPill) dlPill.title = t.dlTip;
    }
    window.__refreshStatsLabels = refreshLabels;

    async function fetchWebStars() {
      try {
        const res = await fetch(ABACUS_GET, { cache: "no-store" });
        if (res.status === 404) return 0;
        if (!res.ok) return null;
        const data = await res.json();
        return Number(data.value) || 0;
      } catch (_) {
        return null;
      }
    }

    async function handleStarClick() {
      const dict = I18N[currentLang] || I18N["zh-tw"];
      const starPill = host.querySelector("[data-stat-pill='stars']");
      const starWrap = host.querySelector("[data-stat-wrap='stars']");
      const ghBtnLbl = dict["toast.starGhBtn"] || "GitHub →";

      if (isLocallyStarred()) {
        if (starPill) triggerBurst(starPill, "is-star-burst");
        if (window.__showSiteToast) {
          window.__showSiteToast(dict["toast.starAlready"] || "Already starred", "gold", ghBtnLbl);
        }
        fetchLive(true);
        return;
      }

      if (starHitInFlight) return;
      starHitInFlight = true;
      writeJson(STAR_KEY, { starred: true, ts: Date.now() });

      const prevTotal = shownStars;
      webStars = webStars + 1;
      shownStars = ghStars + webStars;
      persistCache();

      if (starPill) {
        starPill.classList.add("is-starred");
        starPill.setAttribute("aria-pressed", "true");
        starPill.title = getTips(true).starTip;
        triggerBurst(starPill, "is-star-burst");
      }
      rollNumber(starWrap, prevTotal, shownStars);
      if (window.__showSiteToast) {
        window.__showSiteToast(dict["toast.starSynced"] || "Starred · Synced live", "gold", ghBtnLbl);
      }

      try {
        const res = await fetch(ABACUS_HIT, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          const cloudVal = Number(data.value);
          if (!Number.isNaN(cloudVal) && cloudVal >= 0) {
            const beforeSync = shownStars;
            webStars = cloudVal;
            shownStars = ghStars + webStars;
            persistCache();
            if (shownStars !== beforeSync) {
              rollNumber(starWrap, beforeSync, shownStars);
            }
          }
        }
      } catch (_) {
        // Keep optimistic local illumination when offline
      } finally {
        starHitInFlight = false;
      }
    }

    function bumpDownload() {
      const opt = getDlOpt();
      const nextDelta = (opt ? opt.delta : 0) + 1;
      const base = opt ? opt.baseDl : rawDownloads;
      writeJson(DL_OPT_KEY, { delta: nextDelta, baseDl: base, ts: Date.now() });
      const prev = shownDownloads;
      shownDownloads = base + nextDelta;
      const dlPill = host.querySelector("[data-stat-pill='downloads']");
      const dlWrap = host.querySelector("[data-stat-wrap='downloads']");
      if (dlPill) triggerBurst(dlPill, "is-dl-burst");
      rollNumber(dlWrap, prev, shownDownloads);
    }

    async function fetchLive(force = false, notify = false) {
      if (inFlight) return;
      if (force && Date.now() - lastFetchTs < MANUAL_THROTTLE_MS) return;
      inFlight = true;
      try {
        const [ghResult, cloudWebStars] = await Promise.all([
          (async () => {
            try {
              const [repoRes, relRes] = await Promise.all([
                fetch(`https://api.github.com/repos/${REPO}`, { cache: "no-store" }),
                fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, { cache: "no-store" }),
              ]);
              if (!repoRes.ok || !relRes.ok) return null;
              const repoData = await repoRes.json();
              const relData = await relRes.json();
              const stars = Number(repoData.stargazers_count) || 0;
              const downloads = Array.isArray(relData)
                ? relData.reduce((sum, rel) => sum + (Array.isArray(rel.assets) ? rel.assets.reduce((s, a) => s + (Number(a.download_count) || 0), 0) : 0), 0)
                : 0;
              return { stars, downloads };
            } catch (_) {
              return null;
            }
          })(),
          fetchWebStars(),
        ]);

        const nextGh = ghResult ? ghResult.stars : ghStars;
        const nextDl = ghResult ? ghResult.downloads : rawDownloads;
        const nextWeb = cloudWebStars !== null ? cloudWebStars : webStars;
        if (!ghResult && cloudWebStars === null) return;

        lastFetchTs = Date.now();
        ghStars = nextGh;
        webStars = nextWeb;
        rawDownloads = nextDl;
        persistCache();
        renderStats(nextGh, nextWeb, nextDl, true);

        if (notify && window.__showSiteToast) {
          const dict = I18N[currentLang] || I18N["zh-tw"];
          window.__showSiteToast(dict["toast.synced"] || "Synced with GitHub");
        }
      } finally {
        inFlight = false;
      }
    }

    // Immediate zero-flicker paint from cache, then live sync
    const cached = readJson(CACHE_KEY);
    if (cached) {
      const cGh = Number(cached.ghStars) || 0;
      const cWeb = Number(cached.webStars) || 0;
      const cDl = Number(cached.downloads) || 0;
      if (cGh > 0 || cWeb > 0 || cDl > 0) {
        renderStats(cGh, cWeb, cDl, false);
      }
    }
    fetchLive(false);

    host.addEventListener("click", (e) => {
      const starPill = e.target.closest("[data-stat-pill='stars']");
      if (starPill) {
        handleStarClick();
        return;
      }
      const dlPill = e.target.closest("[data-stat-pill='downloads']");
      if (dlPill) {
        triggerBurst(dlPill, "is-dl-burst");
        fetchLive(true, true);
      }
    });

    // Silent auto-polling every 60s while tab is visible
    setInterval(() => {
      if (document.visibilityState === "visible") fetchLive(false);
    }, POLL_MS);

    function onReturn() {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - lastFetchTs > VIS_MIN_AGE_MS) fetchLive(false);
    }
    document.addEventListener("visibilitychange", onReturn);
    window.addEventListener("focus", onReturn);

    // Instant rolling feedback + staged live reconciliation when clicking any download link
    document.querySelectorAll('a[href*="LEGEND-HUD-CN.zip"]').forEach((link) => {
      link.addEventListener("click", () => {
        bumpDownload();
        setTimeout(() => fetchLive(false), 4000);
        setTimeout(() => fetchLive(false), 12000);
        setTimeout(() => fetchLive(false), 25000);
      });
    });
  }

  // ===== Subtle Bento Switch Toggles & Cursor Spotlight =====
  function initMicroInteractions() {
    document.querySelectorAll(".mini-sw").forEach((sw) => {
      sw.addEventListener("click", () => {
        sw.classList.toggle("on");
      });
    });

    if (captureMode || !window.matchMedia || !window.matchMedia("(hover: hover)").matches) return;

    function updateSpot(el, e) {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
      el.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
    }

    document.querySelectorAll(".nl-card, .video-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => updateSpot(card, e), { passive: true });
    });

    const wheelGrid = document.getElementById("wheel-grid");
    if (wheelGrid) {
      wheelGrid.addEventListener("pointermove", (e) => {
        const card = e.target.closest(".wheel-card");
        if (card) updateSpot(card, e);
      }, { passive: true });
    }
  }

  initStarfield();
  initThemeToggle();
  initHudScale();
  initMockup();
  initHeaderMenus();
  initNavPills();
  initReveal();
  initVideoModal();
  // ===== Download Feedback Liquid-Glass Toast =====
  function initDownloadToast() {
    const toast = document.getElementById("dl-toast");
    const txtEl = document.getElementById("dl-toast-txt");
    const linkEl = document.getElementById("dl-toast-link");
    if (!toast) return;
    let timer = null;

    function hideToast() {
      toast.classList.remove("open");
      toast.setAttribute("aria-hidden", "true");
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    }

    function showToast(msg, variant, actionLabel) {
      if (txtEl) {
        txtEl.textContent = msg || I18N[currentLang]["toast.download"] || "";
      }
      if (linkEl) {
        if (actionLabel) {
          linkEl.textContent = actionLabel;
          linkEl.hidden = false;
        } else {
          linkEl.hidden = true;
        }
      }
      toast.classList.toggle("is-gold", variant === "gold");
      toast.classList.add("open");
      toast.setAttribute("aria-hidden", "false");
      if (timer) clearTimeout(timer);
      timer = setTimeout(hideToast, actionLabel ? 5200 : 4200);
    }

    if (linkEl) {
      linkEl.addEventListener("click", (e) => e.stopPropagation());
    }
    window.__showSiteToast = showToast;
    toast.addEventListener("click", hideToast);
    document.querySelectorAll('a[href*="LEGEND-HUD-CN.zip"]').forEach((link) => {
      link.addEventListener("click", () => showToast(I18N[currentLang]["toast.download"]));
    });
  }

  initWheelModal();
  initFaq();
  initDownloadToast();
  initMicroInteractions();
  applyLanguage(currentLang);
  fetchLiveVersion();
  initCommunityStats();
})();
