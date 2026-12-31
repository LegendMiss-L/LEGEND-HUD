(() => {
  const REPO = "LegendMiss-L/LEGEND-HUD";
  const CDN_BASE = `https://cdn.jsdelivr.net/gh/${REPO}@main/`;
  const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main/`;

  const params = new URLSearchParams(window.location.search);
  const captureMode = params.get("capture"); // "hero" | "wheels" | null
  const customWheelBase = params.get("wheelBase");
  const WHEEL_CDN = customWheelBase || `${CDN_BASE}apps/lua/LEGEND-HUD/assets/pedals/wheels/`;
  const WHEEL_RAW = customWheelBase || `${RAW_BASE}apps/lua/LEGEND-HUD/assets/pedals/wheels/`;

  if (captureMode === "hero") document.body.classList.add("capture-hero");
  if (captureMode === "wheels") document.body.classList.add("capture-wheels");

  // ===== Exact 33 Built-in Wheels from wheelCatalog.lua =====
  const BRANDS = [
    { id: "all", label: { "zh-TW": "全部", "zh-CN": "全部", en: "All" } },
    { id: "moza", label: "Moza" },
    { id: "simagic", label: "Simagic" },
    { id: "pxn", label: "PXN" },
    { id: "fanatec", label: "Fanatec" },
    { id: "thrustmaster", label: "Thrustmaster" },
    { id: "logitech", label: "Logitech" },
    { id: "classic", label: { "zh-TW": "經典", "zh-CN": "经典", en: "Classic" } },
  ];

  const WHEELS = [
    // Classic (2)
    { file: "", name: { "zh-TW": "簡約向量", "zh-CN": "简约矢量", en: "Simple Vector" }, brand: "classic", isSimple: true },
    { file: "Iracing.png", name: "iRacing", brand: "classic" },
    // Moza (10)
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
    // Simagic (10)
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
    // PXN (4)
    { file: "PXN/PXN_GT_ONE.png", name: "GT ONE", brand: "pxn", featured: true },
    { file: "PXN/PXN_W_FC.png", name: "W FC", brand: "pxn" },
    { file: "PXN/PXN_W_FS.png", name: "W FS", brand: "pxn" },
    { file: "PXN/PXN_W_DS_R2.png", name: "W DS R2", brand: "pxn", featured: true },
    // Fanatec (3)
    { file: "Fanatec/Fanatec_Formula_V25.png", name: "Formula V2.5", brand: "fanatec" },
    { file: "Fanatec/Fanatec_McLaren_GT3_V2.png", name: "McLaren GT3 V2", brand: "fanatec", featured: true },
    { file: "Fanatec/Fanatec_BMW_M4_GT3.png", name: "BMW M4 GT3", brand: "fanatec", featured: true },
    // Thrustmaster (3)
    { file: "Thrustmaster/Thrustmaster_SF1000.png", name: "Ferrari SF1000", brand: "thrustmaster", featured: true },
    { file: "Thrustmaster/Thrustmaster_488_GT3.png", name: "Ferrari 488 GT3", brand: "thrustmaster" },
    { file: "Thrustmaster/Thrustmaster_T300_RS.png", name: "T300 RS GT", brand: "thrustmaster" },
    // Logitech (1)
    { file: "Logitech/Logitech_G_PRO.png", name: "G PRO Racing", brand: "logitech", featured: true },
  ];

  // ===== 22 HUD Modules =====
  const MODULES = {
    driving: {
      "zh-TW": ["踏板遙測", "獨立轉速燈", "圈速計時", "即時時間差", "輪胎與液態負荷", "車損示意圖", "燃油計算", "彎道提示"],
      "zh-CN": ["踏板遥测", "独立转速灯", "圈速计时", "实时时间差", "轮胎与液态负荷", "车损示意图", "燃油计算", "弯道提示"],
      en: ["Pedals Telemetry", "Standalone RPM", "Lap Timing", "Live Delta", "Tyres & Load", "Car Damage", "Fuel Calculator", "Corner Hints"],
    },
    race: {
      "zh-TW": ["排行榜", "相對間距 / MFD", "賽旗提示", "起跑紅燈", "F1 風格賽事提示", "快車接近提醒", "進站策略", "獨立進站 MFD"],
      "zh-CN": ["排行榜", "相对间距 / MFD", "赛旗提示", "起跑红灯", "F1 风格赛事提示", "快车接近提醒", "进站策略", "独立进站 MFD"],
      en: ["Leaderboard", "Relatives / MFD", "Race Flags", "Start Lights", "F1 Race Banner", "Fast Car Alert", "Pit Strategy", "Pit MFD"],
    },
    assist: {
      "zh-TW": ["高清抗鋸齒地圖", "盲區雷達", "維修區限速", "天氣與賽溫", "回放遙測控制列", "毛玻璃狀態膠囊條"],
      "zh-CN": ["高清抗锯齿地图", "盲区雷达", "维修区限速", "天气与赛温", "回放遥测控制列", "毛玻璃状态胶囊条"],
      en: ["SDF Track Map", "Blind-Spot Radar", "Pit Limiter", "Weather & Track", "Replay Controls", "Status Capsule"],
    },
  };

  // ===== i18n Dictionary (Default: zh-TW) =====
  const I18N = {
    "zh-TW": {
      "nav.home": "首頁",
      "nav.wheels": "方向盤圖庫",
      "nav.modules": "核心模組",
      "nav.changelog": "更新日誌",
      "nav.download": "立即下載",
      "hero.title": "制霸每一圈的<br />賽場掌控感",
      "hero.desc": "專為神力科莎耐力賽打造的現代遙測 HUD，內建 <strong>22 個獨立模組</strong>、<strong>33 款透明品牌方向盤</strong>與<strong>遊戲內一鍵增量熱更新</strong>，百人房依舊流暢如絲。",
      "hero.ctaPrimary": "立即下載 {ver}",
      "hero.ctaSecondary": "GitHub 倉庫",
      "hero.m1": "獨立 HUD 模組",
      "hero.m2": "透明品牌方向盤",
      "hero.m3": "種介面語言",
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
      "wheels.eyebrow": "品牌透明方向盤圖庫",
      "wheels.title": "33 款精選方向盤，自由切換",
      "wheels.subtitle": "所有內建方向盤皆為 512×512 高清去背透明 PNG，針對深色賽車 HUD 消除白邊與溢色；亦支援拖入自訂圖片擴充。",
      "modules.eyebrow": "核心架構與特色",
      "modules.title": "為耐力賽而生的極致性能",
      "modules.subtitle": "零 GC 緩衝與高分段抗鋸齒 SDF 著色器，即使在百人耐力賽伺服器中依然穩定流暢。",
      "feat.f1Title": "零 GC 百人房流暢引擎",
      "feat.f1Desc": "複用資料緩衝區、高分段 SDF 抗鋸齒地圖著色器與自適應掃描頻率，大幅降低多人耐力賽的幀時間波動。",
      "feat.f2Title": "遊戲內一鍵增量熱更新",
      "feat.f2Desc": "自動偵測新版並支援使用者自由選擇「一鍵熱更新」或「暫不更新」；GitHub / jsDelivr 雙源 CRC32 校驗，安全保留自訂檔案。",
      "feat.f3Title": "5 種語言完整在地化",
      "feat.f3Desc": "內建繁體中文、簡體中文、English、Español、Português (BR)，並維持嚴格的多語系鍵值同步。",
      "feat.f4Title": "佈局編輯與節日主題",
      "feat.f4Desc": "視覺化佈局編輯模式、多套存檔剪貼簿分享、本地化快捷鍵衝突偵測，以及聖誕、萬聖、中秋氛圍主題。",
      "mod.g1": "駕駛與遙測 (8)",
      "mod.g2": "賽況與戰術 (8)",
      "mod.g3": "地圖與輔助 (6)",
      "install.eyebrow": "快速開始",
      "install.title": "3 步完成安裝",
      "install.s1Title": "下載安裝包",
      "install.s1Desc": "點擊下載最新版 <code>LEGEND-HUD-CN.zip</code>（需配合 Custom Shaders Patch 使用）。",
      "install.s2Title": "拖入 Content Manager",
      "install.s2Desc": "直接將壓縮包拖進 Content Manager 安裝，或解壓覆蓋至 Assetto Corsa 遊戲根目錄。",
      "install.s3Title": "進入賽道開啟設定",
      "install.s3Desc": "於右側應用欄打開 LEGEND Settings；V1.3.4+ 使用者未來皆可在遊戲內直接一鍵熱更新。",
      "cl.eyebrow": "即時同步 version.json",
      "cl.title": "最新更新日誌",
      "cl.viewRelease": "前往 Release ↗",
      "cl.v134": "新增 33 款品牌透明方向盤分類圖庫（支援自訂上傳）、GitHub 加密發行流程與遊戲內自動偵測一鍵增量熱更新。",
      "footer.credits": "致謝參考：CHN HUD (CH & CN) · CMRT Essential / Complete HUD (CMRT Group)",
      "footer.issues": "問題回報",
    },
    "zh-CN": {
      "nav.home": "首页",
      "nav.wheels": "方向盘图库",
      "nav.modules": "核心模块",
      "nav.changelog": "更新日志",
      "nav.download": "立即下载",
      "hero.title": "制霸每一圈的<br />赛场掌控感",
      "hero.desc": "专为神力科莎耐力赛打造的现代遥测 HUD，内置 <strong>22 个独立模块</strong>、<strong>33 款透明品牌方向盘</strong>与<strong>游戏内一键增量热更新</strong>，百人房依旧流畅如丝。",
      "hero.ctaPrimary": "立即下载 {ver}",
      "hero.ctaSecondary": "GitHub 仓库",
      "hero.m1": "独立 HUD 模块",
      "hero.m2": "透明品牌方向盘",
      "hero.m3": "种界面语言",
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
      "wheels.eyebrow": "品牌透明方向盘图库",
      "wheels.title": "33 款精选方向盘，自由切换",
      "wheels.subtitle": "所有内置方向盘均为 512×512 高清去背透明 PNG，针对深色赛车 HUD 消除白边与溢色；亦支持拖入自定义图片扩充。",
      "modules.eyebrow": "核心架构与特色",
      "modules.title": "为耐力赛而生的极致性能",
      "modules.subtitle": "零 GC 缓冲与高分段抗锯齿 SDF 着色器，即使在百人耐力赛服务器中依然稳定流畅。",
      "feat.f1Title": "零 GC 百人房流畅引擎",
      "feat.f1Desc": "复用数据缓冲区、高分段 SDF 抗锯齿地图着色器与自适应扫描频率，大幅降低多人耐力赛的帧时间波动。",
      "feat.f2Title": "游戏内一键增量热更新",
      "feat.f2Desc": "自动检测新版并支持用户自由选择「一键热更新」或「暂不更新」；GitHub / jsDelivr 双源 CRC32 校验，安全保留自定义文件。",
      "feat.f3Title": "5 种语言完整本地化",
      "feat.f3Desc": "内置简体中文、繁体中文、English、Español、Português (BR)，并维持严格的多语言键值同步。",
      "feat.f4Title": "布局编辑与节日主题",
      "feat.f4Desc": "可视化布局编辑模式、多套存档剪贴板分享、本地化快捷键冲突检测，以及圣诞、万圣、中秋氛围主题。",
      "mod.g1": "驾驶与遥测 (8)",
      "mod.g2": "赛况与战术 (8)",
      "mod.g3": "地图与辅助 (6)",
      "install.eyebrow": "快速开始",
      "install.title": "3 步完成安装",
      "install.s1Title": "下载安装包",
      "install.s1Desc": "点击下载最新版 <code>LEGEND-HUD-CN.zip</code>（需配合 Custom Shaders Patch 使用）。",
      "install.s2Title": "拖入 Content Manager",
      "install.s2Desc": "直接将压缩包拖进 Content Manager 安装，或解压覆盖至 Assetto Corsa 游戏根目录。",
      "install.s3Title": "进入赛道开启设置",
      "install.s3Desc": "在右侧应用栏打开 LEGEND Settings；V1.3.4+ 用户未来均可在游戏内直接一键热更新。",
      "cl.eyebrow": "实时同步 version.json",
      "cl.title": "最新更新日志",
      "cl.viewRelease": "前往 Release ↗",
      "cl.v134": "新增 33 款品牌透明方向盘分类图库（支持自定义上传）、GitHub 加密发布流程与游戏内自动检测一键增量热更新。",
      "footer.credits": "致谢参考：CHN HUD (CH & CN) · CMRT Essential / Complete HUD (CMRT Group)",
      "footer.issues": "问题反馈",
    },
    en: {
      "nav.home": "Home",
      "nav.wheels": "Wheels",
      "nav.modules": "Modules",
      "nav.changelog": "Changelog",
      "nav.download": "Download",
      "hero.title": "Command every<br />lap with precision",
      "hero.desc": "A modern endurance racing HUD for Assetto Corsa (CSP) with <strong>22 modular widgets</strong>, <strong>33 transparent brand steering wheels</strong>, and <strong>one-click in-game hot updates</strong>.",
      "hero.ctaPrimary": "Download {ver}",
      "hero.ctaSecondary": "GitHub Repo",
      "hero.m1": "HUD Modules",
      "hero.m2": "Steering Wheels",
      "hero.m3": "Languages",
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
      "wheels.eyebrow": "TRANSPARENT WHEEL GALLERY",
      "wheels.title": "33 curated wheels, ready to swap",
      "wheels.subtitle": "Every built-in steering wheel is a clean 512×512 transparent PNG de-fringed for dark cockpits — plus custom folder support.",
      "modules.eyebrow": "ARCHITECTURE & FEATURES",
      "modules.title": "Engineered for endurance racing",
      "modules.subtitle": "Zero-GC buffers and high-segment SDF anti-aliased shaders keep frame times flat even in 100-car grids.",
      "feat.f1Title": "Zero-GC Endurance Engine",
      "feat.f1Desc": "Reusable buffers, SDF anti-aliased track maps, and adaptive scan rates deliver silky performance in large multiplayer grids.",
      "feat.f2Title": "One-Click Hot Updater",
      "feat.f2Desc": "Auto-checks for updates with optional install or skip. Dual-mirror CRC32 validation preserves custom wheels and track sections.",
      "feat.f3Title": "5-Language Localization",
      "feat.f3Desc": "Complete parity across Traditional Chinese, Simplified Chinese, English, Spanish, and Portuguese (BR).",
      "feat.f4Title": "Layout Editor & Themes",
      "feat.f4Desc": "Visual drag-and-drop editor, clipboard profile sharing, conflict-aware keybinds, and seasonal festival themes.",
      "mod.g1": "Driving & Telemetry (8)",
      "mod.g2": "Race & Strategy (8)",
      "mod.g3": "Maps & Assist (6)",
      "install.eyebrow": "GET STARTED",
      "install.title": "Install in 3 steps",
      "install.s1Title": "Download the archive",
      "install.s1Desc": "Grab the latest <code>LEGEND-HUD-CN.zip</code> (requires Custom Shaders Patch).",
      "install.s2Title": "Drag into Content Manager",
      "install.s2Desc": "Drop the zip right into Content Manager, or extract into your Assetto Corsa root directory.",
      "install.s3Title": "Enable in-game",
      "install.s3Desc": "Open LEGEND Settings from the right app bar. V1.3.4+ users can hot-update right inside the game.",
      "cl.eyebrow": "LIVE FROM version.json",
      "cl.title": "Latest Changelog",
      "cl.viewRelease": "View Release ↗",
      "cl.v134": "Added brand-categorized 33-wheel transparent gallery (with custom upload), encrypted GitHub releases, and in-game incremental hot updates.",
      "footer.credits": "Credits: CHN HUD (CH & CN) · CMRT Essential / Complete HUD (CMRT Group)",
      "footer.issues": "Issues",
    },
  };

  // Fallback release notes (auto-overridden by live version.json)
  let remoteVersion = {
    version: "1.3.5",
    date: "2026-12-31",
    releaseUrl: `https://github.com/${REPO}/releases/latest`,
    notes: {
      "zh-tw": "1. 升級「版本與線上更新」雙行排版與「暫不更新」選項，窄視窗與大字體下絕不重疊。\n2. 修復滑桿雙擊重設、自訂方向盤刪除按鈕、頂欄/浮卡點擊穿透、Esc 逐層關閉與退出清理。\n3. 修復小地圖邊框回彈、分段編輯旗標遺失、捲動刪除按鈕錯位及賽道名特殊字元問題。\n4. 熱更新補齊含空格路徑 URL 編碼、CRC 失敗切換鏡像與寫入異常保護，選單細節全面打磨。",
      "zh-cn": "1. 升级「版本与在线更新」双行排版与「暂不更新」选项，窄窗口与大字号下绝不重叠。\n2. 修复滑块双击重置、自定义方向盘删除按钮、顶栏/浮卡点击穿透、Esc 逐层关闭与退出清理。\n3. 修复小地图边框回弹、分段编辑标志丢失、滚动删除按钮错位及赛道名特殊字符问题。\n4. 热更新补齐含空格路径 URL 编码、CRC 失败切换镜像与写入异常保护，菜单细节全面打磨。",
      en: "1. Redesigned Version & Updates card (2-tier layout + Skip option) with zero overlap at narrow widths or large UI scales.\n2. Fixed slider double-click reset, custom wheel delete button, overlay click-through, Esc layering, and stale popovers.\n3. Fixed map border slider snap-back, section edit flags, scrolled delete hitbox, and unsafe track names.\n4. Hardened hot-updater with URL encoding, CRC mirror retry, and pcall(io.save) plus UTF-8 truncation & RPM preset fixes.",
    },
  };

  const savedLang = captureMode ? "zh-TW" : localStorage.getItem("legend_lang");
  let currentLang = savedLang && I18N[savedLang] ? savedLang : "zh-TW";
  let currentBrand = "all";

  // ===== Starfield Canvas (deterministic seed in capture mode) =====
  function initStarfield() {
    const canvas = document.getElementById("starfield");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    let seed = 133742;
    const rand = () => {
      if (!captureMode) return Math.random();
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const starCount = captureMode ? 175 : Math.min(180, Math.floor((w * h) / 7600));
    const stars = Array.from({ length: starCount }, () => ({
      x: rand() * w,
      y: rand() * h,
      r: rand() * 1.45 + 0.35,
      a: rand() * 0.65 + 0.18,
      vx: (rand() - 0.5) * 0.08,
      vy: -(rand() * 0.18 + 0.04),
      tw: rand() * Math.PI * 2,
      blue: rand() > 0.72,
    }));

    let mx = 0;
    let my = 0;
    if (!captureMode) {
      window.addEventListener("mousemove", (e) => {
        mx = (e.clientX / w - 0.5) * 20;
        my = (e.clientY / h - 0.5) * 20;
      }, { passive: true });
      window.addEventListener("resize", () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      });
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!captureMode) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -4) { s.y = h + 4; s.x = rand() * w; }
          if (s.x < -4) s.x = w + 4;
          if (s.x > w + 4) s.x = -4;
        }
        const twinkle = captureMode ? 1 : 0.78 + 0.22 * Math.sin(t * 0.0012 + s.tw);
        const alpha = s.a * twinkle;
        const px = s.x - mx * (s.r * 0.35);
        const py = s.y - my * (s.r * 0.35);
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.blue
          ? `rgba(170, 204, 255, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }
      if (!captureMode) requestAnimationFrame(drawFrame);
    }

    drawFrame(0);
  }

  // ===== 1:1 Real HUD Mockup Interactions =====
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
        wheelSubEl.textContent = `${bLbl} · 33`;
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

    const defaultW = WHEELS.find((w) => w.file === mockWheelFile) || WHEELS[2];
    updateMockPreview(defaultW);
    renderMiniGallery();
    window.__renderMiniGallery = renderMiniGallery;

    // Flat Real Minimal Silver RPM Blocks (18 oblique segments: 11 lit white, 3 off grey, 4 dark red zone)
    const rpmBars = document.getElementById("mock-rpm-bars");
    if (rpmBars) {
      const segs = 18;
      for (let i = 0; i < segs; i++) {
        const el = document.createElement("span");
        el.className = "rpm-seg";
        if (i < 11) el.classList.add("lit");
        if (i >= 14) el.classList.add("red-zone");
        rpmBars.appendChild(el);
      }
    }

    // All 6 Real Theme Presets from menuTheme.lua
    const THEMES = [
      { ac: "#5282ff", rgb: "82, 130, 255", bg: "#0d1017", sb: "#101621", cd: "#131721", ct: "#191e2a", label: { "zh-TW": "深曜藍", "zh-CN": "深曜蓝", en: "Obsidian" } },
      { ac: "#e5484d", rgb: "229, 72, 77", bg: "#0c0d10", sb: "#090a0d", cd: "#131419", ct: "#191a21", label: { "zh-TW": "碳黑緋紅", "zh-CN": "碳黑绯红", en: "Crimson" } },
      { ac: "#2ad89e", rgb: "42, 216, 158", bg: "#090f11", sb: "#070c0e", cd: "#0e171a", ct: "#131e22", label: { "zh-TW": "暗夜翡翠", "zh-CN": "暗夜翡翠", en: "Emerald" } },
      { ac: "#38bdf8", rgb: "56, 189, 248", bg: "#12151d", sb: "#0e1118", cd: "#191d28", ct: "#1f2432", label: { "zh-TW": "極地岩灰", "zh-CN": "极地岩灰", en: "Arctic" } },
      { ac: "#9b6bff", rgb: "155, 107, 255", bg: "#0c0a13", sb: "#09080f", cd: "#13101e", ct: "#191528", label: { "zh-TW": "星雲幻紫", "zh-CN": "星云幻紫", en: "Violet" } },
      { ac: "#f59e0b", rgb: "245, 158, 11", bg: "#0e0d0b", sb: "#0b0a09", cd: "#161411", ct: "#1d1a16", label: { "zh-TW": "黑金琥珀", "zh-CN": "黑金琥珀", en: "Amber" } },
    ];
    let themeIdx = 0;
    const tiltEl = document.getElementById("hud-tilt");
    const themeBtn = document.getElementById("theme-cycle-btn");
    const themeLabel = document.getElementById("theme-label");
    window.__applyThemeLabel = () => {
      if (themeLabel) themeLabel.textContent = THEMES[themeIdx].label[currentLang] || THEMES[themeIdx].label["zh-TW"];
    };
    if (themeBtn && tiltEl) {
      themeBtn.addEventListener("click", () => {
        themeIdx = (themeIdx + 1) % THEMES.length;
        const t = THEMES[themeIdx];
        tiltEl.style.setProperty("--hud-accent", t.ac);
        tiltEl.style.setProperty("--hud-accent-rgb", t.rgb);
        tiltEl.style.setProperty("--hud-bg", t.bg);
        tiltEl.style.setProperty("--hud-sb", t.sb);
        tiltEl.style.setProperty("--hud-card", t.cd);
        tiltEl.style.setProperty("--hud-ctrl", t.ct);
        window.__applyThemeLabel();
      });
    }

    // Interactive Toggles
    document.querySelectorAll(".hud-toggle-row, .hud-switch-btn").forEach((el) => {
      el.addEventListener("click", () => {
        el.dataset.checked = el.dataset.checked === "true" ? "false" : "true";
      });
    });

    // Scale Slider with live track fill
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

    // Subtle 3D Mouse Parallax
    const showcase = document.getElementById("hero-showcase");
    if (!captureMode && showcase && tiltEl && window.matchMedia("(min-width: 1081px)").matches) {
      showcase.addEventListener("mousemove", (e) => {
        const rect = showcase.getBoundingClientRect();
        const rx = (e.clientX - rect.left) / rect.width - 0.5;
        const ry = (e.clientY - rect.top) / rect.height - 0.5;
        tiltEl.style.transform = `rotateY(${(-11 + rx * 7).toFixed(2)}deg) rotateX(${(3.5 - ry * 5.5).toFixed(2)}deg) rotateZ(-1.6deg)`;
      });
      showcase.addEventListener("mouseleave", () => {
        tiltEl.style.transform = "rotateY(-11deg) rotateX(3.5deg) rotateZ(-1.6deg)";
      });
    }
  }

  // ===== Render Brand Filters & 33 Wheels =====
  function simpleWheelSvg() {
    return `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="60" cy="60" r="46" stroke="#dce5f5" stroke-width="10"/>
      <path d="M18 56 H102" stroke="#9aa8c4" stroke-width="7" stroke-linecap="round"/>
      <path d="M60 60 V102" stroke="#9aa8c4" stroke-width="8" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="14" fill="#171e2f" stroke="#4d7cff" stroke-width="3"/>
      <rect x="57" y="10" width="6" height="10" rx="2" fill="#4d7cff"/>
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
        renderWheels();
      });
      host.appendChild(btn);
    });
  }

  function renderWheels() {
    const grid = document.getElementById("wheel-grid");
    if (!grid) return;
    grid.innerHTML = "";
    const list = captureMode === "wheels"
      ? WHEELS.filter((w) => w.featured).slice(0, 12)
      : (currentBrand === "all" ? WHEELS : WHEELS.filter((w) => w.brand === currentBrand));

    const brandLabelMap = {};
    BRANDS.forEach((b) => {
      brandLabelMap[b.id] = typeof b.label === "string" ? b.label : (b.label[currentLang] || b.label["zh-TW"]);
    });

    list.forEach((w) => {
      const card = document.createElement("div");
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
      grid.appendChild(card);
    });
  }

  function renderModules() {
    const map = [
      ["chips-driving", MODULES.driving],
      ["chips-race", MODULES.race],
      ["chips-assist", MODULES.assist],
    ];
    map.forEach(([id, dict]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = (dict[currentLang] || dict["zh-TW"])
        .map((label) => `<span class="mod-chip">${label}</span>`)
        .join("");
    });
  }

  function renderChangelog() {
    const ver = remoteVersion.version || "1.3.5";
    const date = remoteVersion.date || "2026-12-31";
    const verTag = `V${ver}`;

    const heroPill = document.getElementById("hero-version-pill");
    if (heroPill) heroPill.textContent = verTag;

    const mockVer = document.getElementById("mock-ver");
    if (mockVer) mockVer.textContent = verTag;

    const ctaText = document.getElementById("hero-cta-text");
    if (ctaText) {
      const tpl = I18N[currentLang]["hero.ctaPrimary"] || "Download {ver}";
      ctaText.textContent = tpl.replace("{ver}", verTag);
    }

    const badge = document.getElementById("cl-live-badge");
    if (badge) badge.textContent = `${verTag} · ${date}`;

    const title = document.getElementById("cl-latest-title");
    if (title) title.textContent = `LEGEND HUD ${verTag}`;

    const link = document.getElementById("cl-release-link");
    if (link && remoteVersion.releaseUrl) link.href = remoteVersion.releaseUrl;

    const listEl = document.getElementById("cl-notes-list");
    if (listEl) {
      const key = currentLang === "zh-TW" ? "zh-tw" : (currentLang === "zh-CN" ? "zh-cn" : "en");
      const raw = (remoteVersion.notes && (remoteVersion.notes[key] || remoteVersion.notes["zh-tw"] || remoteVersion.notes.en)) || "";
      const lines = raw.split(/\r?\n/).map((s) => s.replace(/^\d+\.\s*/, "").trim()).filter(Boolean);
      listEl.innerHTML = lines.map((line) => `<li>${line}</li>`).join("");
    }
  }

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : "zh-TW";
    if (!captureMode) localStorage.setItem("legend_lang", currentLang);
    document.documentElement.lang = currentLang === "zh-TW" ? "zh-Hant" : (currentLang === "zh-CN" ? "zh-Hans" : "en");
    document.body.classList.toggle("lang-zh-CN", currentLang === "zh-CN");
    document.body.classList.toggle("lang-zh-TW", currentLang === "zh-TW");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    const dict = I18N[currentLang];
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
    renderBrandFilters();
    renderWheels();
    renderModules();
    renderChangelog();
    if (window.__syncNavIndicator) {
      requestAnimationFrame(window.__syncNavIndicator);
    }
  }

  async function fetchLiveVersion() {
    if (captureMode) return;
    const urls = [`${CDN_BASE}version.json`, `${RAW_BASE}version.json`];
    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) continue;
        const data = await res.json();
        if (data && data.version) {
          remoteVersion = data;
          renderChangelog();
          return;
        }
      } catch (_) {
        // try next mirror
      }
    }
  }

  // ===== Sliding Navbar Active Pill & Scroll Spy =====
  function initNavPills() {
    const pills = Array.from(document.querySelectorAll(".nav-pill"));
    const indicator = document.getElementById("nav-pill-indicator");
    const logo = document.querySelector(".nav-logo");
    if (!pills.length || !indicator) return;

    const sectionIds = pills.map((p) => (p.getAttribute("href") || "").replace(/^#/, "")).filter(Boolean);
    let activeNavId = sectionIds[0] || "hero";
    let lockUntil = 0;

    function syncIndicator() {
      const activeEl = pills.find((p) => p.dataset.navId === activeNavId || p.getAttribute("href") === `#${activeNavId}`) || pills[0];
      if (!activeEl) return;
      indicator.style.width = `${activeEl.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeEl.offsetLeft}px)`;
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
      p.addEventListener("click", () => {
        lockUntil = Date.now() + 750;
        setActiveNav(pid);
      });
    });

    if (logo) {
      logo.addEventListener("click", () => {
        lockUntil = Date.now() + 750;
        setActiveNav("hero");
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
        if (sec && sec.offsetTop <= probeY) {
          current = id;
        }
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

  // Bind language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Boot
  initStarfield();
  initMockup();
  initNavPills();
  applyLanguage(currentLang);
  fetchLiveVersion();
})();
