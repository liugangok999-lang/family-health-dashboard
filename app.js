(() => {
  "use strict";

  const STORAGE_KEY = "body-metrics-dashboard-v1";
  const THEME_KEY = "body-metrics-dashboard-theme";
  const PALETTE = ["#2f7b69", "#4f82a6", "#d98345", "#b45f6a", "#8870aa", "#68924f", "#b88b33", "#3f9396"];

  const THEMES = [
    {
      id: "oat",
      name: "燕麦晨光",
      subtitle: "温润米白 · 鼠尾草绿",
      bg: "#f3f0e8",
      sidebar: "#f8f5ee",
      surface: "#fffdf8",
      primary: "#2f6b55",
      accent: "#e69d54",
      ink: "#24352f",
      line: "#e2dccf",
      hero: "linear-gradient(135deg,#264f41,#4f8a71)",
      radius: "10px",
    },
    {
      id: "ocean",
      name: "海盐蓝调",
      subtitle: "清透海蓝 · 理性克制",
      bg: "#edf5f8",
      sidebar: "#f7fbfc",
      surface: "#ffffff",
      primary: "#087b99",
      accent: "#f0a64d",
      ink: "#173645",
      line: "#d7e7ed",
      hero: "linear-gradient(135deg,#075c78,#42a6bc)",
      radius: "7px",
    },
    {
      id: "sunrise",
      name: "杏桃暖阳",
      subtitle: "柔和杏桃 · 元气明亮",
      bg: "#fff3e7",
      sidebar: "#fff9f3",
      surface: "#fffdfb",
      primary: "#df6a48",
      accent: "#eba53e",
      ink: "#472a25",
      line: "#f0d9c8",
      hero: "linear-gradient(135deg,#bd4c32,#f3ae56)",
      radius: "11px",
    },
    {
      id: "midnight",
      name: "午夜星河",
      subtitle: "深蓝夜色 · 霓光薄荷",
      bg: "#0b1423",
      sidebar: "#0f1a2c",
      surface: "#17283f",
      primary: "#63d8bf",
      accent: "#9b86ff",
      ink: "#edf5fb",
      line: "#2a4161",
      hero: "linear-gradient(135deg,#101c33,#315b73)",
      radius: "8px",
    },
    {
      id: "rose",
      name: "山茶花房",
      subtitle: "法式莓红 · 细腻书卷感",
      bg: "#f9efef",
      sidebar: "#fff8f8",
      surface: "#fffafa",
      primary: "#a53f5d",
      accent: "#cb8d68",
      ink: "#3b2730",
      line: "#ead4d8",
      hero: "linear-gradient(135deg,#6f2940,#c16f78)",
      radius: "4px",
    },
    {
      id: "forest",
      name: "林间青岚",
      subtitle: "松针深绿 · 晨雾白",
      bg: "#eef4ef",
      sidebar: "#f7fbf8",
      surface: "#ffffff",
      primary: "#2f7d5b",
      accent: "#d6a64f",
      ink: "#1f342d",
      line: "#d4e2da",
      hero: "linear-gradient(135deg,#174d3d,#31805f 58%,#77b693)",
      radius: "15px",
    },
    {
      id: "lavender",
      name: "紫雾鸢尾",
      subtitle: "柔和鸢尾紫 · 奶油白",
      bg: "#f4f1fa",
      sidebar: "#faf8fd",
      surface: "#ffffff",
      primary: "#7256b8",
      accent: "#d88f9c",
      ink: "#30264f",
      line: "#e2daf0",
      hero: "linear-gradient(135deg,#4d3786,#7b62bd 58%,#c3a7e6)",
      radius: "19px",
    },
    {
      id: "cobalt",
      name: "靛蓝晨雾",
      subtitle: "清晰钴蓝 · 冰川灰",
      bg: "#eef3f9",
      sidebar: "#f8fbff",
      surface: "#ffffff",
      primary: "#2458b8",
      accent: "#59b59b",
      ink: "#1c2b48",
      line: "#d6e0ee",
      hero: "linear-gradient(135deg,#173b7a,#2e69c8 58%,#77a7e8)",
      radius: "7px",
    },
    {
      id: "terracotta",
      name: "赤陶暮色",
      subtitle: "陶土暖棕 · 纸感留白",
      bg: "#f7efe7",
      sidebar: "#fbf5ef",
      surface: "#fffaf6",
      primary: "#b55335",
      accent: "#c89a42",
      ink: "#3d2c24",
      line: "#e8d6c8",
      hero: "linear-gradient(135deg,#753925,#b45636 58%,#d9955c)",
      radius: "5px",
    },
    {
      id: "graphite",
      name: "石墨鎏金",
      subtitle: "深灰石墨 · 哑光鎏金",
      bg: "#141414",
      sidebar: "#191918",
      surface: "#1d1d1c",
      primary: "#d7b46a",
      accent: "#78b8a5",
      ink: "#f2eee6",
      line: "#373632",
      hero: "linear-gradient(135deg,#1b1b18,#3a3223 58%,#705b33)",
      radius: "9px",
    },
  ];

  const METRIC_ALIASES = {
    "体重": ["体重", "重量", "weight"],
    "BMI": ["bmi", "体质指数", "身体质量指数"],
    "体脂率": ["体脂率", "体脂百分比", "bodyfat", "bodyfatpercentage"],
    "骨骼肌": ["骨骼肌", "骨骼肌量", "肌肉量"],
    "腰围": ["腰围", "waist"],
    "空腹血糖": ["空腹血糖", "血糖", "fpg", "glucose"],
    "糖化血红蛋白": ["糖化血红蛋白", "hba1c"],
    "空腹胰岛素": ["空腹胰岛素", "胰岛素", "insulin"],
    "总胆固醇": ["总胆固醇", "tc", "totalcholesterol"],
    "低密度脂蛋白": ["低密度脂蛋白", "低密度脂蛋白胆固醇", "ldl", "ldl-c"],
    "高密度脂蛋白": ["高密度脂蛋白", "高密度脂蛋白胆固醇", "hdl", "hdl-c"],
    "甘油三酯": ["甘油三酯", "tg", "triglycerides"],
    "谷丙转氨酶": ["谷丙转氨酶", "丙氨酸氨基转移酶", "alt"],
    "肌酐": ["肌酐", "血清肌酐", "creatinine"],
    "尿酸": ["尿酸", "血尿酸", "uricacid", "ua"],
    "白细胞": ["白细胞", "白细胞计数", "wbc"],
    "血红蛋白": ["血红蛋白", "hgb", "hb"],
    "维生素D": ["维生素d", "25-羟维生素d", "vitamind", "vitd"],
    "铁蛋白": ["铁蛋白", "ferritin"],
    "同型半胱氨酸": ["同型半胱氨酸", "hcy"],
  };

  const ui = {
    view: "key-metrics",
    dashboardMetricId: "m-weight",
    trendCategoryId: "",
    trendMetricId: "m-weight",
    trendRange: "all",
    keyDateOrder: "desc",
    keyDateMode: "all",
    keyRangeStart: "",
    keyRangeEnd: "",
    keySelectedDates: [],
    recordsSearch: "",
    recordsStatus: "all",
    expandedRecordId: null,
    metricsSearch: "",
    importRows: [],
    importFallbackDate: localDateISO(new Date()),
    importType: null,
    importFileName: "",
    importBusy: false,
    importBusyText: "",
  };

  let state = loadState();
  let toastSequence = 0;
  const toastActions = new Map();

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function localDateISO(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function esc(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function seedState() {
    const categories = [
      { id: "c-body", name: "身体成分", symbol: "体", color: "#2f7b69", description: "体重、围度与身体组成" },
      { id: "c-metabolic", name: "血糖代谢", symbol: "糖", color: "#d58345", description: "血糖与胰岛素相关指标" },
      { id: "c-lipids", name: "血脂", symbol: "脂", color: "#527da5", description: "胆固醇与甘油三酯" },
      { id: "c-organ", name: "肝肾功能", symbol: "肝", color: "#8d6ca5", description: "肝脏、肾脏及代谢产物" },
      { id: "c-blood", name: "血常规", symbol: "血", color: "#bd5e69", description: "基础血液细胞指标" },
      { id: "c-nutrition", name: "营养元素", symbol: "养", color: "#6b9556", description: "维生素、铁蛋白与同型半胱氨酸" },
    ];

    const metrics = [
      metricSeed("m-weight", "c-body", "体重", "kg", 50, 72, "", "#2f7b69", "晨起空腹测量更有可比性"),
      metricSeed("m-bmi", "c-body", "BMI", "kg/m²", 18.5, 23.9, "", "#4e8b72", "身体质量指数"),
      metricSeed("m-fat", "c-body", "体脂率", "%", 18, 25, "", "#d0834c", "建议在同一设备、同一时段测量"),
      metricSeed("m-muscle", "c-body", "骨骼肌", "kg", 25, 34, "", "#8a6fa6", "体成分报告中的骨骼肌量"),
      metricSeed("m-waist", "c-body", "腰围", "cm", 60, 85, "", "#4f8e9c", "自然站立，呼气末测量"),
      metricSeed("m-glucose", "c-metabolic", "空腹血糖", "mmol/L", 3.9, 6.1, "", "#d58345"),
      metricSeed("m-hba1c", "c-metabolic", "糖化血红蛋白", "%", 4, 6, "", "#c8774f"),
      metricSeed("m-insulin", "c-metabolic", "空腹胰岛素", "μU/mL", 2.6, 24.9, "", "#b06e6e"),
      metricSeed("m-tc", "c-lipids", "总胆固醇", "mmol/L", 0, 5.2, "", "#527da5"),
      metricSeed("m-ldl", "c-lipids", "低密度脂蛋白", "mmol/L", 0, 3.4, "", "#c36658"),
      metricSeed("m-hdl", "c-lipids", "高密度脂蛋白", "mmol/L", 1, 2, "", "#4c8f76"),
      metricSeed("m-tg", "c-lipids", "甘油三酯", "mmol/L", 0, 1.7, "", "#9b73a5"),
      metricSeed("m-alt", "c-organ", "谷丙转氨酶", "U/L", 7, 40, "", "#8d6ca5"),
      metricSeed("m-creatinine", "c-organ", "肌酐", "μmol/L", 41, 81, "", "#6483ac"),
      metricSeed("m-ua", "c-organ", "尿酸", "μmol/L", 155, 357, "", "#c06f5e"),
      metricSeed("m-wbc", "c-blood", "白细胞", "10⁹/L", 3.5, 9.5, "", "#bd5e69"),
      metricSeed("m-hgb", "c-blood", "血红蛋白", "g/L", 115, 150, "", "#b44f54"),
      metricSeed("m-vitd", "c-nutrition", "维生素D", "ng/mL", 30, 100, "", "#d39b42"),
      metricSeed("m-ferritin", "c-nutrition", "铁蛋白", "ng/mL", 15, 150, "", "#739a57"),
      metricSeed("m-hcy", "c-nutrition", "同型半胱氨酸", "μmol/L", 0, 15, "", "#5c9184"),
    ];

    const examSeeds = [
      ["2025-06-14", "年度基础体检", "e-2025-06", {
        "m-weight": 68.6, "m-bmi": 23.6, "m-fat": 28.8, "m-muscle": 24.9, "m-waist": 81,
        "m-glucose": 6.0, "m-hba1c": 5.8, "m-insulin": 16.8, "m-tc": 5.45, "m-ldl": 3.72,
        "m-hdl": 1.18, "m-tg": 1.82, "m-alt": 36, "m-creatinine": 73, "m-ua": 401,
        "m-wbc": 6.1, "m-hgb": 136, "m-vitd": 19, "m-ferritin": 56, "m-hcy": 14.1,
      }],
      ["2025-09-20", "季度复查", "e-2025-09", {
        "m-weight": 67.9, "m-bmi": 23.3, "m-fat": 28.1, "m-muscle": 25.1, "m-waist": 80,
        "m-glucose": 5.9, "m-hba1c": 5.7, "m-insulin": 15.2, "m-tc": 5.3, "m-ldl": 3.55,
        "m-hdl": 1.22, "m-tg": 1.69, "m-alt": 33, "m-creatinine": 71, "m-ua": 392,
        "m-wbc": 5.9, "m-hgb": 135, "m-vitd": 21, "m-ferritin": 59, "m-hcy": 13.3,
      }],
      ["2025-12-13", "年度体检", "e-2025-12", {
        "m-weight": 67.2, "m-bmi": 23.1, "m-fat": 27.5, "m-muscle": 25.3, "m-waist": 79,
        "m-glucose": 5.8, "m-hba1c": 5.6, "m-insulin": 14.6, "m-tc": 5.18, "m-ldl": 3.49,
        "m-hdl": 1.25, "m-tg": 1.62, "m-alt": 31, "m-creatinine": 70, "m-ua": 384,
        "m-wbc": 5.8, "m-hgb": 134, "m-vitd": 22, "m-ferritin": 61, "m-hcy": 12.8,
      }],
      ["2026-03-21", "春季体检", "e-2026-03", {
        "m-weight": 66.5, "m-bmi": 22.9, "m-fat": 27.0, "m-muscle": 25.6, "m-waist": 78,
        "m-glucose": 5.6, "m-hba1c": 5.5, "m-insulin": 13.9, "m-tc": 5.08, "m-ldl": 3.42,
        "m-hdl": 1.29, "m-tg": 1.55, "m-alt": 29, "m-creatinine": 69, "m-ua": 378,
        "m-wbc": 5.9, "m-hgb": 133, "m-vitd": 24, "m-ferritin": 60, "m-hcy": 12.2,
      }],
      ["2026-06-20", "年中体检", "e-2026-06", {
        "m-weight": 65.9, "m-bmi": 22.7, "m-fat": 26.6, "m-muscle": 25.8, "m-waist": 77,
        "m-glucose": 5.7, "m-hba1c": 5.5, "m-insulin": 13.6, "m-tc": 5.12, "m-ldl": 3.5,
        "m-hdl": 1.34, "m-tg": 1.49, "m-alt": 27, "m-creatinine": 68, "m-ua": 373,
        "m-wbc": 5.7, "m-hgb": 132, "m-vitd": 25, "m-ferritin": 63, "m-hcy": 11.9,
      }],
      ["2026-09-19", "秋季体检", "e-2026-09", {
        "m-weight": 65.5, "m-bmi": 22.5, "m-fat": 26.2, "m-muscle": 26.0, "m-waist": 76,
        "m-glucose": 5.8, "m-hba1c": 5.6, "m-insulin": 13.8, "m-tc": 5.04, "m-ldl": 3.56,
        "m-hdl": 1.39, "m-tg": 1.42, "m-alt": 26, "m-creatinine": 68, "m-ua": 369,
        "m-wbc": 5.8, "m-hgb": 132, "m-vitd": 26, "m-ferritin": 64, "m-hcy": 11.7,
      }],
      ["2026-12-12", "年度健康体检", "e-2026-12", {
        "m-weight": 64.8, "m-bmi": 22.3, "m-fat": 25.8, "m-muscle": 26.2, "m-waist": 75,
        "m-glucose": 5.8, "m-hba1c": 5.7, "m-insulin": 13.4, "m-tc": 5.0, "m-ldl": 3.62,
        "m-hdl": 1.42, "m-tg": 1.38, "m-alt": 25, "m-creatinine": 68, "m-ua": 366,
        "m-wbc": 5.7, "m-hgb": 132, "m-vitd": 27, "m-ferritin": 62, "m-hcy": 11.6,
      }],
    ];

    const exams = examSeeds.map(([date, title, id, rawValues], index) => ({
      id,
      date,
      title,
      note: index === examSeeds.length - 1 ? "近期保持每周三次力量训练，睡眠较稳定。" : "",
      source: index % 3 === 0 ? "image" : index % 3 === 1 ? "table" : "manual",
      createdAt: `${date}T09:30:00`,
      values: Object.fromEntries(Object.entries(rawValues).map(([metricId, value]) => [metricId, { value }])),
    }));

    const demoProfile = {
      id: "demo",
      name: "演示档案",
      profile: { name: "我的健康档案", personName: "演示档案" },
      categories,
      metrics,
      exams,
    };
    return {
      version: 1,
      theme: localStorage.getItem(THEME_KEY) || "oat",
      activeProfileId: "demo",
      profiles: [demoProfile],
      profile: demoProfile.profile,
      categories,
      metrics,
      exams,
      isDemo: true,
      createdAt: new Date().toISOString(),
    };
  }

  function metricSeed(id, categoryId, name, unit, refMin, refMax, normalText, color, description = "") {
    return { id, categoryId, name, unit, type: "number", refMin, refMax, normalText, color, description, decimals: 1, isKey: false, hidden: false };
  }

  function normalizeState(raw) {
    const next = raw && typeof raw === "object" ? raw : {};
    const cleanCategories = (list) => (Array.isArray(list) ? list : []).map((category, index) => ({
      id: category.id || `c-restored-${index}`,
      name: category.name || `分类 ${index + 1}`,
      symbol: category.symbol || category.name?.slice(0, 1) || "类",
      color: category.color || PALETTE[index % PALETTE.length],
      description: category.description || "",
      hidden: Boolean(category.hidden),
    }));
    const cleanMetrics = (list, categories) => (Array.isArray(list) ? list : []).map((metric, index) => ({
      id: metric.id || `m-restored-${index}`,
      categoryId: metric.categoryId || categories[0]?.id || "",
      name: metric.name || `指标 ${index + 1}`,
      unit: metric.unit || "",
      type: metric.type === "text" ? "text" : "number",
      refMin: numberOrNull(metric.refMin),
      refMax: numberOrNull(metric.refMax),
      normalText: metric.normalText || "",
      color: metric.color || PALETTE[index % PALETTE.length],
      description: metric.description || "",
      decimals: Number.isInteger(metric.decimals) ? metric.decimals : 1,
      isKey: Boolean(metric.isKey),
      hidden: Boolean(metric.hidden),
    }));
    const cleanExams = (list) => (Array.isArray(list) ? list : []).map((exam, index) => ({
      id: exam.id || `e-restored-${index}`,
      date: parseDateValue(exam.date) || localDateISO(new Date()),
      title: exam.title || "体检记录",
      note: exam.note || "",
      source: ["manual", "table", "image", "report"].includes(exam.source) ? exam.source : "manual",
      createdAt: exam.createdAt || new Date().toISOString(),
      values: exam.values && typeof exam.values === "object" ? exam.values : {},
    }));
    const cleanReports = (list) => (Array.isArray(list) ? list : []).map((report, index) => ({
      id: report.id || `report-restored-${index}`,
      date: parseDateValue(report.date) || "",
      title: report.title || "体检报告",
      institution: report.institution || "",
      pages: Number.isFinite(Number(report.pages)) ? Number(report.pages) : 0,
      abnormalCount: Number.isFinite(Number(report.abnormalCount)) ? Number(report.abnormalCount) : 0,
      attachmentId: report.attachmentId || report.id || "",
      attachmentFilename: report.attachmentFilename || "",
      attachmentHref: report.attachmentHref || "",
      summary: report.summary || "",
      highlights: Array.isArray(report.highlights) ? report.highlights : [],
      findings: report.findings && typeof report.findings === "object" ? report.findings : {},
    })).filter((report) => report.date);
    const rawProfiles = Array.isArray(next.profiles) && next.profiles.length ? next.profiles : null;
    let profiles = rawProfiles
      ? rawProfiles.map((profile, index) => {
          const profileCategories = cleanCategories(profile.categories);
          return {
            id: profile.id || `p-restored-${index}`,
            name: profile.name || profile.profile?.personName || `人员 ${index + 1}`,
            profile: {
              name: profile.profile?.name || `${profile.name || `人员 ${index + 1}`}的健康档案`,
              personName: profile.profile?.personName || profile.name || `人员 ${index + 1}`,
              relation: profile.profile?.relation || "",
            },
            categories: profileCategories,
            metrics: cleanMetrics(profile.metrics, profileCategories),
            exams: cleanExams(profile.exams),
            reports: cleanReports(profile.reports),
            reportComparisonMetricIds: Array.isArray(profile.reportComparisonMetricIds)
              ? profile.reportComparisonMetricIds.filter(Boolean)
              : [],
          };
        })
      : null;
    const topCategories = cleanCategories(next.categories);
    if (!profiles) {
      const personName = next.profile?.personName || next.profile?.name?.replace(/的健康档案$/, "") || "本人";
      profiles = [{
        id: next.activeProfileId || next.profile?.id || "default",
        name: personName,
        profile: {
          name: next.profile?.name || "我的健康档案",
          personName,
          relation: next.profile?.relation || "",
        },
        categories: topCategories,
        metrics: cleanMetrics(next.metrics, topCategories),
        exams: cleanExams(next.exams),
        reports: cleanReports(next.reports),
        reportComparisonMetricIds: Array.isArray(next.reportComparisonMetricIds)
          ? next.reportComparisonMetricIds.filter(Boolean)
          : [],
      }];
    }
    const activeProfileId = profiles.some((profile) => profile.id === next.activeProfileId)
      ? next.activeProfileId
      : profiles[0].id;
    const activeProfile = profiles.find((profile) => profile.id === activeProfileId) || profiles[0];
    return {
      version: 1,
      datasetVersion: next.datasetVersion || "",
      theme: THEMES.some((item) => item.id === next.theme) ? next.theme : localStorage.getItem(THEME_KEY) || "oat",
      activeProfileId,
      profiles,
      profile: activeProfile.profile,
      categories: activeProfile.categories,
      metrics: activeProfile.metrics,
      exams: activeProfile.exams,
      reports: activeProfile.reports || [],
      reportComparisonMetricIds: activeProfile.reportComparisonMetricIds || [],
      reportImportVersion: Number(next.reportImportVersion) || 0,
      isDemo: Boolean(next.isDemo),
      createdAt: next.createdAt || new Date().toISOString(),
    };
  }

  function mergeReportRevision(savedRaw, migratedRaw) {
    const saved = normalizeState(savedRaw);
    const migrated = normalizeState(migratedRaw);
    const savedVersion = Number(saved.reportImportVersion) || 0;
    const migratedVersion = Number(migrated.reportImportVersion) || 0;
    if (!migratedVersion || savedVersion >= migratedVersion) return saved;

    migrated.profiles.forEach((migratedProfile) => {
      let targetProfile = saved.profiles.find((item) => item.id === migratedProfile.id);
      if (!targetProfile) {
        targetProfile = migratedProfile;
        saved.profiles.push(targetProfile);
      }

      const categoryIdByName = new Map(
        targetProfile.categories.map((category) => [normalizeName(category.name), category.id])
      );
      migratedProfile.categories.forEach((category) => {
        const key = normalizeName(category.name);
        if (categoryIdByName.has(key)) return;
        targetProfile.categories.push({ ...category });
        categoryIdByName.set(key, category.id);
      });
      const categoryIdMap = new Map(
        migratedProfile.categories.map((category) => [
          category.id,
          categoryIdByName.get(normalizeName(category.name)) || category.id,
        ])
      );

      const metricIdMap = new Map();
      migratedProfile.metrics.forEach((metric) => {
        let targetMetric = targetProfile.metrics.find(
          (item) => item.id === metric.id || normalizeName(item.name) === normalizeName(metric.name)
        );
        if (!targetMetric) {
          targetMetric = { ...metric };
          targetProfile.metrics.push(targetMetric);
        } else {
          if (!targetMetric.unit && metric.unit) targetMetric.unit = metric.unit;
          if (!targetMetric.description && metric.description) targetMetric.description = metric.description;
          if (metric.isKey) targetMetric.isKey = true;
          const mappedCategoryId = categoryIdMap.get(metric.categoryId);
          if (mappedCategoryId) targetMetric.categoryId = mappedCategoryId;
        }
        metricIdMap.set(metric.id, targetMetric.id);
      });

      migratedProfile.exams.filter((exam) => exam.source === "report").forEach((migratedExam) => {
        let targetExam = targetProfile.exams.find((exam) => exam.date === migratedExam.date);
        if (!targetExam && migratedExam.date === "2025-09-05") {
          targetExam = targetProfile.exams.find((exam) => exam.date === "2025-09-01");
          if (targetExam) targetExam.date = migratedExam.date;
        }
        if (!targetExam) {
          targetExam = { ...migratedExam, values: {} };
          targetProfile.exams.push(targetExam);
        }
        targetExam.title = migratedExam.title;
        targetExam.note = migratedExam.note;
        targetExam.source = "report";
        Object.entries(migratedExam.values || {}).forEach(([metricId, entry]) => {
          const targetMetricId = metricIdMap.get(metricId) || metricId;
          targetExam.values[targetMetricId] = entry;
        });
      });

      targetProfile.reports = migratedProfile.reports || [];
      targetProfile.reportComparisonMetricIds = (migratedProfile.reportComparisonMetricIds || [])
        .map((id) => metricIdMap.get(id) || id)
        .filter(Boolean);
    });

    const active = saved.profiles.find((profile) => profile.id === saved.activeProfileId) || saved.profiles[0];
    saved.profile = active.profile;
    saved.categories = active.categories;
    saved.metrics = active.metrics;
    saved.exams = active.exams;
    saved.reports = active.reports || [];
    saved.reportComparisonMetricIds = active.reportComparisonMetricIds || [];
    saved.datasetVersion = migrated.datasetVersion || saved.datasetVersion;
    saved.reportImportVersion = migratedVersion;
    return normalizeState(saved);
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const migrated = window.MIGRATED_DATA;
        if (migrated && parsed.isDemo && !parsed.datasetVersion && migrated.datasetVersion) {
          return normalizeState(migrated);
        }
        if (migrated && migrated.reportImportVersion && (Number(parsed.reportImportVersion) || 0) < Number(migrated.reportImportVersion)) {
          return mergeReportRevision(parsed, migrated);
        }
        return normalizeState(parsed);
      }
    } catch (error) {
      console.warn("无法读取本地档案，已载入演示数据。", error);
    }
    return window.MIGRATED_DATA ? normalizeState(window.MIGRATED_DATA) : seedState();
  }

  function saveState() {
    try {
      syncActiveProfile();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(THEME_KEY, state.theme);
    } catch (error) {
      showToast("浏览器存储空间不足，请先导出备份。", "error");
    }
  }

  function syncActiveProfile() {
    if (!Array.isArray(state.profiles) || !state.profiles.length) return;
    const active = state.profiles.find((profile) => profile.id === state.activeProfileId) || state.profiles[0];
    if (!active) return;
    active.profile = state.profile;
    active.name = state.profile?.personName || active.name;
    active.categories = state.categories;
    active.metrics = state.metrics;
    active.exams = state.exams;
    active.reports = state.reports || [];
    active.reportComparisonMetricIds = state.reportComparisonMetricIds || [];
  }

  function currentProfileEntry() {
    return state.profiles?.find((profile) => profile.id === state.activeProfileId) || state.profiles?.[0] || null;
  }

  function resetKeyDateFilter() {
    ui.keyDateMode = "all";
    ui.keyRangeStart = "";
    ui.keyRangeEnd = "";
    ui.keySelectedDates = [];
  }

  function switchProfile(profileId) {
    const target = state.profiles?.find((profile) => profile.id === profileId);
    if (!target || target.id === state.activeProfileId) {
      closeModal();
      return;
    }
    syncActiveProfile();
    state.activeProfileId = target.id;
    state.profile = target.profile;
    state.categories = target.categories;
    state.metrics = target.metrics;
    state.exams = target.exams;
    state.reports = target.reports || [];
    state.reportComparisonMetricIds = target.reportComparisonMetricIds || [];
    state.isDemo = false;
    ui.dashboardMetricId = metricIdByName("体重") || state.metrics.find((metric) => metric.type === "number")?.id || "";
    ui.trendCategoryId = "";
    ui.trendMetricId = metricIdByName("体重") || state.metrics.find((metric) => metric.type === "number")?.id || "";
    resetKeyDateFilter();
    ui.recordsSearch = "";
    ui.recordsStatus = "all";
    ui.expandedRecordId = null;
    ui.metricsSearch = "";
    ui.importRows = [];
    ui.importFileName = "";
    saveState();
    closeModal();
    render();
    showToast(`已切换到 ${target.name} 的健康档案`);
  }

  function metricIdByName(name) {
    return state.metrics.find((metric) => metric.name === name)?.id || "";
  }

  function numberOrNull(value) {
    if (value === "" || value === null || value === undefined) return null;
    const number = Number(String(value).replace(/[<>≤≥\s]/g, ""));
    return Number.isFinite(number) ? number : null;
  }

  function toNumber(value) {
    if (typeof value === "number") return Number.isFinite(value) ? value : null;
    const cleaned = String(value ?? "").trim().replace(/^[<>≤≥]\s*/, "");
    if (!cleaned) return null;
    const match = cleaned.match(/[+-]?(?:\d+(?:\.\d+)?|\.\d+)/);
    if (!match) return null;
    const parsed = Number(match[0]);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function normalizeName(value) {
    return String(value ?? "")
      .toLowerCase()
      .replace(/[（(][^）)]*[）)]/g, "")
      .replace(/[\s_\-—·:：/]/g, "")
      .replace(/[%％]/g, "");
  }

  function parseDateValue(value) {
    if (value instanceof Date && !Number.isNaN(value.getTime())) return localDateISO(value);
    if (typeof value === "number" && value > 20000 && value < 80000) {
      const date = new Date(Date.UTC(1899, 11, 30) + Math.floor(value) * 86400000);
      return date.toISOString().slice(0, 10);
    }
    const raw = String(value ?? "").trim();
    if (!raw) return "";
    if (/^\d{5}(?:\.\d+)?$/.test(raw) && Number(raw) > 20000 && Number(raw) < 80000) {
      return parseDateValue(Number(raw));
    }
    const normalized = raw
      .replace(/[年月]/g, "-")
      .replace(/日/g, "")
      .replace(/[./]/g, "-")
      .replace(/\s.*$/, "");
    let match = normalized.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (!match) match = normalized.match(/^(\d{4})(\d{2})(\d{2})$/);
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const date = new Date(year, month - 1, day);
      if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
        return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      }
    }
    const parsed = new Date(raw);
    return Number.isNaN(parsed.getTime()) ? "" : localDateISO(parsed);
  }

  function formatDisplayDate(dateString, withYear = true) {
    const [year, month, day] = String(dateString).split("-").map(Number);
    if (!year || !month || !day) return dateString || "未设置日期";
    return withYear ? `${year}年${month}月${day}日` : `${month}月${day}日`;
  }

  function formatShortDate(dateString) {
    const [, month, day] = String(dateString).split("-").map(Number);
    return month && day ? `${month}/${day}` : dateString;
  }

  function formatNumber(value, decimals = 1) {
    const number = toNumber(value);
    if (number === null) return value ?? "—";
    return number.toLocaleString("zh-CN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: Math.max(0, Number(decimals) || 0),
    });
  }

  function formatValue(metric, value) {
    if (value === null || value === undefined || value === "") return "—";
    if (metric?.type === "text") return String(value);
    return formatNumber(value, metric?.decimals ?? 1);
  }

  function getMetric(metricId) {
    return state.metrics.find((metric) => metric.id === metricId);
  }

  function getCategory(categoryId) {
    return state.categories.find((category) => category.id === categoryId);
  }

  function isCategoryVisible(category) {
    return Boolean(category) && !category.hidden;
  }

  function isMetricVisible(metric) {
    if (!metric || metric.hidden) return false;
    const category = getCategory(metric.categoryId);
    return Boolean(category) && !category.hidden;
  }

  function visibleMetrics() {
    return state.metrics.filter(isMetricVisible);
  }

  function getExam(examId) {
    return state.exams.find((exam) => exam.id === examId);
  }

  function sortedExamsAscending() {
    return [...state.exams].sort((a, b) => a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt));
  }

  function sortedExamsDescending() {
    return sortedExamsAscending().reverse();
  }

  function getStatus(metric, value) {
    if (value === null || value === undefined || String(value).trim() === "") return { code: "missing", label: "未记录" };
    if (!metric) return { code: "neutral", label: "待归类" };
    if (metric.type === "text") {
      const expected = metric.normalText
        ? metric.normalText.split(/[、,，;；/]/).map((item) => item.trim().toLowerCase()).filter(Boolean)
        : [];
      if (!expected.length) return { code: "neutral", label: "已记录" };
      const normal = expected.some((item) => String(value).trim().toLowerCase().includes(item));
      return normal ? { code: "normal", label: "正常" } : { code: "abnormal", label: "需关注" };
    }
    const numeric = toNumber(value);
    if (numeric === null) return { code: "neutral", label: "已记录" };
    if (metric.refMin !== null && metric.refMin !== undefined && numeric < metric.refMin) {
      return { code: "low", label: "偏低" };
    }
    if (metric.refMax !== null && metric.refMax !== undefined && numeric > metric.refMax) {
      return { code: "high", label: "偏高" };
    }
    if (metric.refMin !== null || metric.refMax !== null) return { code: "normal", label: "正常" };
    return { code: "neutral", label: "已记录" };
  }

  function getReferenceText(metric) {
    if (!metric) return "—";
    if (metric.type === "text") return metric.normalText || "定性描述";
    if (metric.refMin !== null && metric.refMax !== null) return `${formatNumber(metric.refMin, 2)}–${formatNumber(metric.refMax, 2)}`;
    if (metric.refMax !== null) return `≤ ${formatNumber(metric.refMax, 2)}`;
    if (metric.refMin !== null) return `≥ ${formatNumber(metric.refMin, 2)}`;
    return "未设参考范围";
  }

  function metricPercent(metric, value) {
    if (!metric || metric.type === "text") return null;
    const numeric = toNumber(value);
    if (numeric === null) return null;
    const low = metric.refMin;
    const high = metric.refMax;
    if (low !== null && high !== null && high > low) {
      const percent = ((numeric - low) / (high - low)) * 100;
      return Math.max(0, Math.min(100, percent));
    }
    return null;
  }

  function latestExamWithValues() {
    return sortedExamsDescending().find((exam) => Object.values(exam.values || {}).some((entry) => entry?.value !== "" && entry?.value !== null && entry?.value !== undefined));
  }

  function summarizeExam(exam) {
    const present = state.metrics
      .map((metric) => ({ metric, entry: exam?.values?.[metric.id], value: exam?.values?.[metric.id]?.value }))
      .filter((item) => item.value !== undefined && item.value !== null && String(item.value).trim() !== "");
    const counts = { normal: 0, attention: 0, neutral: 0 };
    const abnormal = [];
    present.forEach((item) => {
      const status = getStatus(item.metric, item.value);
      if (status.code === "normal") counts.normal += 1;
      else if (["high", "low", "abnormal"].includes(status.code)) {
        counts.attention += 1;
        abnormal.push({ ...item, status });
      } else counts.neutral += 1;
    });
    const normalRate = present.length ? Math.round(((counts.normal + counts.neutral * 0.5) / present.length) * 100) : 0;
    return { present, counts, abnormal, normalRate, total: present.length };
  }

  function applyTheme(themeId) {
    const selected = THEMES.find((theme) => theme.id === themeId) || THEMES[0];
    document.body.className = `theme-${selected.id}`;
    state.theme = selected.id;
    localStorage.setItem(THEME_KEY, selected.id);
    const dot = document.getElementById("currentThemeDot");
    const name = document.getElementById("currentThemeName");
    if (dot) dot.style.background = selected.primary;
    if (name) name.textContent = selected.name;
  }

  function setTodayLabel() {
    renderProfileTabs();
  }

  function renderProfileTabs() {
    const container = document.getElementById("profileTabs");
    if (!container) return;
    const profiles = state.profiles?.length ? state.profiles : [currentProfileEntry()].filter(Boolean);
    container.innerHTML = profiles.map((profile) => {
      const active = profile.id === state.activeProfileId;
      const name = profile.profile?.personName || profile.name || "未命名";
      return `<button class="profile-tab ${active ? "active" : ""}" type="button" data-profile-tab="${esc(profile.id)}" aria-pressed="${active}">
        <span class="profile-tab-avatar" aria-hidden="true">${esc(name.slice(0, 1))}</span>
        <span>${esc(name)}</span>
      </button>`;
    }).join("");
    const activeProfile = profiles.find((profile) => profile.id === state.activeProfileId);
    const reportNav = document.querySelector?.("[data-report-nav]");
    if (reportNav) reportNav.hidden = !(activeProfile?.reports || []).length;
  }

  function pageTitle(view) {
    return {
      "key-metrics": "关键指标",
      trends: "趋势分析",
      maintenance: "数据维护",
      themes: "外观风格",
      settings: "系统设置",
    }[view];
  }

  function navigate(view, options = {}) {
    const available = ["key-metrics", "trends", "maintenance", "themes", "settings"];
    const next = available.includes(view) ? view : "key-metrics";
    ui.view = next;
    if (window.location.hash !== `#${next}`) {
      history.replaceState(null, "", `#${next}`);
    }
    const title = pageTitle(next);
    const pageTitleElement = document.getElementById("pageTitle");
    if (pageTitleElement) pageTitleElement.textContent = title;
    document.title = `${title} · 家庭健康看板`;
    document.querySelectorAll("[data-view]").forEach((button) => {
      button.classList.toggle("active", button.dataset.view === next);
    });
    render();
    if (options.scroll !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function render() {
    const root = document.getElementById("app");
    root.style.animation = "none";
    void root.offsetWidth;
    root.style.animation = "";
    if (ui.view === "key-metrics") renderKeyMetrics(root);
    else if (ui.view === "trends") renderTrends(root);
    else if (ui.view === "maintenance") renderMaintenance(root);
    else if (ui.view === "themes") renderThemes(root);
    else renderSettings(root);
    setTodayLabel();
  }

  function renderDashboard(root) {
    const examsDesc = sortedExamsDescending();
    const latest = latestExamWithValues();
    if (!latest) {
      root.innerHTML = renderEmptyDashboard();
      bindEmptyDashboard();
      return;
    }
    const summary = summarizeExam(latest);
    const previous = examsDesc.find((exam) => exam.id !== latest.id && exam.date <= latest.date);
    const weight = getMetric(ui.dashboardMetricId) || state.metrics.find((metric) => metric.name === "体重") || state.metrics[0];
    if (weight) ui.dashboardMetricId = weight.id;
    const weightValues = metricValues(weight?.id);
    const weightLatest = weightValues.at(-1);
    const weightPrev = weightValues.at(-2);
    const weightDelta = weightLatest && weightPrev ? weightLatest.value - weightPrev.value : null;
    const score = summary.total ? Math.round((summary.counts.normal / summary.total) * 100) : 0;
    const high = summary.abnormal.filter((item) => item.status.code === "high").length;
    const lowOrAbnormal = summary.abnormal.length - high;
    const measured = summary.total;
    const totalMetrics = state.metrics.length;
    const missing = Math.max(0, totalMetrics - measured);
    const circumference = 2 * Math.PI * 58;
    const normalArc = measured ? (summary.counts.normal / totalMetrics) * circumference : 0;
    const attentionArc = measured ? (summary.abnormal.length / totalMetrics) * circumference : 0;
    const neutralArc = measured ? (summary.counts.neutral / totalMetrics) * circumference : 0;
    const missingArc = Math.max(0, circumference - normalArc - attentionArc - neutralArc);
    const attentionItems = summary.abnormal
      .sort((a, b) => statusSeverity(b.metric, b.value) - statusSeverity(a.metric, a.value))
      .slice(0, 5);
    const recent = examsDesc.slice(0, 3);
    const categoryRows = state.categories.map((category) => {
      const categoryMetrics = state.metrics.filter((metric) => metric.categoryId === category.id);
      const categoryPresent = categoryMetrics.filter((metric) => {
        const value = latest.values?.[metric.id]?.value;
        return value !== undefined && value !== null && String(value).trim() !== "";
      });
      const categoryNormal = categoryPresent.filter((metric) => getStatus(metric, latest.values[metric.id].value).code === "normal").length;
      const percent = categoryPresent.length ? Math.round((categoryNormal / categoryPresent.length) * 100) : null;
      return { category, total: categoryMetrics.length, present: categoryPresent.length, normal: categoryNormal, percent };
    }).filter((row) => row.total > 0);

    root.innerHTML = `
      <section class="hero-card">
        <div class="hero-copy">
          <span class="hero-kicker">${state.isDemo ? "演示档案 · 可随时替换为自己的记录" : "个人体检档案"}</span>
          <h2 class="hero-greeting">${greetingText()}，看看最近的身体变化</h2>
          <p>最近一次体检是 ${formatDisplayDate(latest.date)} 的「${esc(latest.title)}」。本次记录了 ${measured} 项指标，${
            summary.abnormal.length ? `有 ${summary.abnormal.length} 项值得持续关注。` : "已记录的指标均在参考范围内。"
          }</p>
          <div class="hero-actions">
            <button class="primary-button" type="button" id="heroAddRecord">＋ 记录一次体检</button>
            <button class="secondary-button" type="button" id="heroImportFile">导入表格 / 图片</button>
          </div>
        </div>
        <div class="hero-summary">
          <div class="hero-score-card">
            <span class="hero-score-label">最新体检 · 参考范围表现</span>
            <div class="hero-score-main"><strong>${score}</strong><span>/ 100</span></div>
            <div class="hero-score-meter"><i style="width:${Math.max(4, score)}%"></i></div>
            <div class="hero-score-note">${summary.counts.normal} 项正常 · ${summary.abnormal.length} 项需关注 · ${summary.counts.neutral} 项待设参考范围</div>
          </div>
        </div>
      </section>

      <section class="stats-grid" aria-label="体检概览">
        <article class="stat-card" style="--stat-color:var(--primary);--stat-soft:var(--primary-soft)">
          <div class="stat-header"><span>最新体检</span><span class="stat-icon">${icon("calendar")}</span></div>
          <div class="stat-value">${formatShortDate(latest.date)}</div>
          <div class="stat-note">${relativeDateText(latest.date)} · 共 ${state.exams.length} 次记录</div>
        </article>
        <article class="stat-card" style="--stat-color:var(--info);--stat-soft:var(--info-soft)">
          <div class="stat-header"><span>本次已记录</span><span class="stat-icon">${icon("chart")}</span></div>
          <div class="stat-value">${measured}<small>/ ${totalMetrics} 项</small></div>
          <div class="stat-note">覆盖 ${new Set(summary.present.map((item) => item.metric.categoryId)).size} 个指标分类</div>
        </article>
        <article class="stat-card" style="--stat-color:${summary.abnormal.length ? "var(--danger)" : "var(--success)"};--stat-soft:${summary.abnormal.length ? "var(--danger-soft)" : "var(--success-soft)"}">
          <div class="stat-header"><span>需要关注</span><span class="stat-icon">${icon("alert")}</span></div>
          <div class="stat-value">${summary.abnormal.length}<small>项</small></div>
          <div class="stat-note">${high} 项偏高${lowOrAbnormal ? ` · ${lowOrAbnormal} 项偏低/异常` : ""}</div>
        </article>
        <article class="stat-card" style="--stat-color:var(--accent);--stat-soft:var(--accent-soft)">
          <div class="stat-header"><span>体重变化</span><span class="stat-icon">${icon("trend")}</span></div>
          <div class="stat-value">${weightLatest ? `${formatValue(weight, weightLatest.value)}<small>${esc(weight.unit)}</small>` : "—"}</div>
          <div class="stat-note ${weightDelta !== null && weightDelta <= 0 ? "positive-text" : ""}">${
            weightDelta === null ? "记录两次后可计算变化" : `较上次 ${weightDelta > 0 ? "+" : ""}${formatNumber(weightDelta, 1)} ${esc(weight.unit)}`
          }</div>
        </article>
      </section>

      <section class="dashboard-grid">
        <article class="content-card">
          <div class="card-header">
            <div><h3>重点指标走势</h3><p>绿色区间表示你为该指标设置的参考范围</p></div>
            <select class="select-minimal" id="dashboardMetricSelect" aria-label="选择重点指标">
              ${state.metrics.map((metric) => `<option value="${metric.id}" ${metric.id === weight?.id ? "selected" : ""}>${esc(metric.name)}</option>`).join("")}
            </select>
          </div>
          <div class="chart-wrap" id="dashboardChart">${weight ? lineChartSvg(metricValues(weight.id), weight, { height: 285 }) : ""}</div>
          <div class="chart-legend"><span><i></i>${esc(weight?.name || "指标")}</span><span><i class="ref"></i>个人参考区间 ${getReferenceText(weight)} ${esc(weight?.unit || "")}</span></div>
        </article>

        <article class="content-card">
          <div class="card-header">
            <div><h3>本次体检分布</h3><p>${formatDisplayDate(latest.date)} · ${measured} 项已记录</p></div>
          </div>
          <div class="donut-layout">
            <div class="donut-chart" aria-label="体检指标状态分布">
              <svg viewBox="0 0 170 170">
                <circle class="donut-track" cx="85" cy="85" r="58"></circle>
                <circle cx="85" cy="85" r="58" stroke="var(--success)" stroke-dasharray="${normalArc} ${circumference - normalArc}" stroke-dashoffset="0"></circle>
                <circle cx="85" cy="85" r="58" stroke="var(--danger)" stroke-dasharray="${attentionArc} ${circumference - attentionArc}" stroke-dashoffset="${-normalArc}"></circle>
                <circle cx="85" cy="85" r="58" stroke="var(--info)" stroke-dasharray="${neutralArc} ${circumference - neutralArc}" stroke-dashoffset="${-(normalArc + attentionArc)}"></circle>
                <circle cx="85" cy="85" r="58" stroke="var(--surface-3)" stroke-dasharray="${missingArc} ${circumference - missingArc}" stroke-dashoffset="${-(normalArc + attentionArc + neutralArc)}"></circle>
              </svg>
              <div class="donut-center"><strong>${score}%</strong><span>参考范围内</span></div>
            </div>
            <div class="legend-list">
              <div class="legend-row"><i style="background:var(--success)"></i><span>正常</span><strong>${summary.counts.normal} 项</strong></div>
              <div class="legend-row"><i style="background:var(--danger)"></i><span>需要关注</span><strong>${summary.abnormal.length} 项</strong></div>
              <div class="legend-row"><i style="background:var(--info)"></i><span>已记录待设范围</span><strong>${summary.counts.neutral} 项</strong></div>
              <div class="legend-row"><i style="background:var(--surface-3)"></i><span>本次未记录</span><strong>${missing} 项</strong></div>
            </div>
          </div>
        </article>
      </section>

      <section class="dashboard-grid equal">
        <article class="content-card">
          <div class="card-header">
            <div><h3>重点关注</h3><p>较参考范围偏离最明显的指标</p></div>
            <button class="text-button" type="button" id="viewAllRecords">查看本次记录</button>
          </div>
          ${
            attentionItems.length
              ? `<div class="attention-list">${attentionItems.map(({ metric, entry, status }) => `
                  <div class="attention-item">
                    <span class="attention-icon ${status.code}">${status.code === "high" ? "↑" : status.code === "low" ? "↓" : "!"}</span>
                    <div class="attention-title"><strong>${esc(metric.name)}</strong><span>${esc(getCategory(metric.categoryId)?.name || "未分类")} · 参考 ${getReferenceText(metric)}</span></div>
                    <div class="attention-value"><strong>${formatValue(metric, entry.value)} ${esc(metric.unit)}</strong><span class="status-badge status-${status.code}">${status.label}</span></div>
                  </div>`).join("")}</div>`
              : `<div class="empty-state"><div class="empty-illustration">${icon("check")}</div><h3>本次指标状态平稳</h3><p>当前记录的指标都在你设置的个人参考范围内。</p></div>`
          }
        </article>

        <article class="content-card">
          <div class="card-header">
            <div><h3>分类完成度</h3><p>最新一次体检中各分类的正常比例</p></div>
            <button class="text-button" type="button" id="manageMetricsFromDashboard">管理指标</button>
          </div>
          <div class="category-overview">
            ${categoryRows.map((row) => `
              <div class="category-progress-row">
                <span>${esc(row.category.name)}</span>
                <div class="progress-track"><i style="width:${row.percent ?? 0}%;--bar-color:${esc(row.category.color)}"></i></div>
                <strong>${row.percent === null ? "未记录" : `${row.percent}%`}</strong>
              </div>`).join("")}
          </div>
        </article>
      </section>

      <section class="content-card" style="margin-top:18px">
        <div class="card-header">
          <div><h3>最近体检</h3><p>按体检日期记录的最近三次档案</p></div>
          <button class="text-button" type="button" id="allRecordsFromDashboard">全部记录 →</button>
        </div>
        <div class="recent-timeline">
          ${recent.map((exam) => {
            const stats = summarizeExam(exam);
            return `<button class="timeline-card" type="button" data-open-exam="${exam.id}">
              <span class="timeline-date">${formatDisplayDate(exam.date)}</span>
              <h4>${esc(exam.title)}</h4>
              <p>${stats.total} 项记录 · ${stats.abnormal.length ? `${stats.abnormal.length} 项需关注` : "状态平稳"}</p>
            </button>`;
          }).join("")}
        </div>
      </section>
    `;

    root.querySelector("#dashboardMetricSelect")?.addEventListener("change", (event) => {
      ui.dashboardMetricId = event.target.value;
      render();
    });
    root.querySelector("#heroAddRecord")?.addEventListener("click", () => openRecordModal());
    root.querySelector("#heroImportFile")?.addEventListener("click", () => navigate("import"));
    root.querySelector("#viewAllRecords")?.addEventListener("click", () => {
      ui.expandedRecordId = latest.id;
      navigate("records");
    });
    root.querySelector("#manageMetricsFromDashboard")?.addEventListener("click", () => navigate("metrics"));
    root.querySelector("#allRecordsFromDashboard")?.addEventListener("click", () => navigate("records"));
    root.querySelectorAll("[data-open-exam]").forEach((button) => {
      button.addEventListener("click", () => {
        ui.expandedRecordId = button.dataset.openExam;
        ui.recordsSearch = "";
        ui.recordsStatus = "all";
        navigate("records");
      });
    });
    bindChartTooltips(root);
  }

  function renderEmptyDashboard() {
    return `
      <section class="hero-card">
        <div class="hero-copy">
          <span class="hero-kicker">从第一次体检开始</span>
          <h2 class="hero-greeting">建立你的个人健康时间线</h2>
          <p>先维护适合自己的指标分类，或直接导入体检表格、报告图片，也可以手动录入本次结果。</p>
          <div class="hero-actions">
            <button class="primary-button" type="button" id="heroAddRecord">＋ 手动记录</button>
            <button class="secondary-button" type="button" id="heroImportFile">导入体检资料</button>
          </div>
        </div>
      </section>
      <section class="content-card" style="margin-top:18px">
        <div class="empty-state">
          <div class="empty-illustration">${icon("chart")}</div>
          <h3>还没有体检记录</h3>
          <p>记录至少两次体检后，这里会出现趋势线、指标变化和分类分析。</p>
          <button class="primary-button" type="button" id="emptyAddRecord">添加第一条记录</button>
        </div>
      </section>`;
  }

  function bindEmptyDashboard() {
    ["heroAddRecord", "emptyAddRecord"].forEach((id) => document.getElementById(id)?.addEventListener("click", () => openRecordModal()));
    document.getElementById("heroImportFile")?.addEventListener("click", () => navigate("import"));
  }

  function greetingText() {
    const hour = new Date().getHours();
    if (hour < 6) return "夜深了";
    if (hour < 11) return "早上好";
    if (hour < 14) return "中午好";
    if (hour < 18) return "下午好";
    return "晚上好";
  }

  function relativeDateText(dateString) {
    const target = new Date(`${dateString}T00:00:00`);
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const days = Math.round((start - target) / 86400000);
    if (days === 0) return "今天";
    if (days === 1) return "昨天";
    if (days > 1 && days < 45) return `${days} 天前`;
    return `${Math.max(1, Math.round(days / 30))} 个月前`;
  }

  function statusSeverity(metric, value) {
    if (!metric || metric.type === "text") return 1;
    const numeric = toNumber(value);
    if (numeric === null) return 0;
    let score = 0;
    if (metric.refMin !== null && numeric < metric.refMin) {
      score = ((metric.refMin - numeric) / Math.max(Math.abs(metric.refMin), 1)) * 100 + 1;
    }
    if (metric.refMax !== null && numeric > metric.refMax) {
      score = ((numeric - metric.refMax) / Math.max(Math.abs(metric.refMax), 1)) * 100 + 1;
    }
    return score;
  }

  function metricValues(metricId) {
    return sortedExamsAscending()
      .map((exam) => {
        const raw = exam.values?.[metricId]?.value;
        const value = toNumber(raw);
        return value === null ? null : { examId: exam.id, date: exam.date, title: exam.title, value, status: getStatus(getMetric(metricId), value) };
      })
      .filter(Boolean);
  }

  function lineChartSvg(points, metric, options = {}) {
    if (!points.length) {
      return `<div class="empty-state"><div class="empty-illustration">${icon("chart")}</div><h3>还没有可绘制的数据</h3><p>为「${esc(metric?.name || "该指标")}」记录至少一次数值后，这里会出现趋势图。</p></div>`;
    }
    const width = 720;
    const height = options.height || 290;
    const margin = { top: 20, right: 22, bottom: 42, left: 54 };
    const plotW = width - margin.left - margin.right;
    const plotH = height - margin.top - margin.bottom;
    const values = points.map((point) => point.value);
    const bounds = [...values];
    if (metric?.refMin !== null && metric?.refMin !== undefined) bounds.push(metric.refMin);
    if (metric?.refMax !== null && metric?.refMax !== undefined) bounds.push(metric.refMax);
    let min = Math.min(...bounds);
    let max = Math.max(...bounds);
    const initialSpan = Math.max(max - min, Math.abs(max) * 0.08, 1);
    min -= initialSpan * 0.12;
    max += initialSpan * 0.12;
    const span = max - min || 1;
    const times = points.map((point) => new Date(`${point.date}T00:00:00`).getTime());
    const minTime = Math.min(...times);
    const maxTime = Math.max(...times);
    const xScale = (time) => margin.left + (maxTime === minTime ? plotW / 2 : ((time - minTime) / (maxTime - minTime)) * plotW);
    const yScale = (value) => margin.top + ((max - value) / span) * plotH;
    const coords = points.map((point, index) => ({ ...point, x: xScale(times[index]), y: yScale(point.value) }));
    const path = coords.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
    const area = `${path} L ${coords.at(-1).x.toFixed(1)} ${(margin.top + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(margin.top + plotH).toFixed(1)} Z`;
    const gradientId = `area-${metric?.id || "m"}-${options.unique || "main"}`;
    const chartColor = metric?.color || "var(--primary)";
    const average = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
    const averageLine = options.showAverage && average !== null
      ? `<g class="average-reference">
          <line class="average-line" x1="${margin.left}" y1="${yScale(average).toFixed(1)}" x2="${width - margin.right}" y2="${yScale(average).toFixed(1)}"></line>
          <text class="average-label" x="${width - margin.right - 3}" y="${Math.max(margin.top + 12, yScale(average) - 7).toFixed(1)}" text-anchor="end">平均 ${esc(formatNumber(average, 2))} ${esc(metric?.unit || "")}</text>
        </g>`
      : "";
    const gridLines = Array.from({ length: 5 }, (_, index) => {
      const ratio = index / 4;
      const value = max - ratio * span;
      const y = margin.top + ratio * plotH;
      return `<line class="grid-line" x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}"></line>
        <text x="${margin.left - 10}" y="${y + 4}" text-anchor="end">${esc(trimTick(value))}</text>`;
    }).join("");
    const tickIndexes = uniqueIndexes(Array.from({ length: Math.min(points.length, 6) }, (_, i) => {
      if (points.length <= 1) return 0;
      return Math.round((i / (Math.min(points.length, 6) - 1)) * (points.length - 1));
    }));
    const xLabels = tickIndexes.map((index) => {
      const point = coords[index];
      return `<line class="axis-line" x1="${point.x}" y1="${margin.top + plotH}" x2="${point.x}" y2="${margin.top + plotH + 4}"></line>
        <text x="${point.x}" y="${height - 13}" text-anchor="middle">${esc(formatShortDate(point.date))}</text>`;
    }).join("");
    const refBand = metric?.refMin !== null && metric?.refMax !== null && metric?.refMin !== undefined && metric?.refMax !== undefined
      ? `<rect class="ref-band" x="${margin.left}" y="${Math.max(margin.top, yScale(metric.refMax))}" width="${plotW}" height="${Math.max(0, Math.min(margin.top + plotH, yScale(metric.refMin)) - Math.max(margin.top, yScale(metric.refMax)))}"></rect>`
      : "";
    const dots = coords.map((point) => {
      const status = point.status;
      const statusLabel = status?.label || "";
      const abnormal = ["high", "low", "abnormal"].includes(status?.code);
      return `<g class="data-hover" data-tip-title="${esc(formatDisplayDate(point.date))} · ${esc(point.title)}" data-tip-text="${esc(`${metric.name} ${formatValue(metric, point.value)} ${metric.unit || ""} · ${statusLabel}`)}">
        <circle class="data-hit" cx="${point.x}" cy="${point.y}" r="18"></circle>
        ${abnormal ? `<circle class="abnormal-halo" cx="${point.x}" cy="${point.y}" r="9"></circle>` : ""}
        <circle class="data-dot ${abnormal ? "abnormal" : ""}" cx="${point.x}" cy="${point.y}" r="${abnormal ? 5.4 : 4.5}" style="--chart-color:${esc(chartColor)}"></circle>
      </g>`;
    }).join("");

    return `
      <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(metric?.name || "指标")}趋势图" style="--chart-color:${esc(chartColor)}">
        <defs>
          <linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${esc(chartColor)}" stop-opacity="0.65"></stop>
            <stop offset="100%" stop-color="${esc(chartColor)}" stop-opacity="0"></stop>
          </linearGradient>
        </defs>
        ${refBand}
        ${gridLines}
        ${xLabels}
        <path class="series-area" d="${area}" style="fill:url(#${gradientId})"></path>
        ${averageLine}
        <path class="series-line" d="${path}" style="--chart-color:${esc(chartColor)}"></path>
        ${dots}
      </svg>`;
  }

  function uniqueIndexes(values) {
    return [...new Set(values)];
  }

  function trimTick(value) {
    const abs = Math.abs(value);
    if (abs >= 100) return value.toFixed(0);
    if (abs >= 10) return value.toFixed(1).replace(/\.0$/, "");
    return value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  }

  function sparklineSvg(points) {
    if (!points.length) return "";
    const width = 220;
    const height = 68;
    const pad = 6;
    const values = points.map((point) => point.value);
    let min = Math.min(...values);
    let max = Math.max(...values);
    if (max === min) {
      min -= 1;
      max += 1;
    }
    const coords = points.map((point, index) => ({
      x: pad + (points.length === 1 ? (width - pad * 2) / 2 : (index / (points.length - 1)) * (width - pad * 2)),
      y: pad + ((max - point.value) / (max - min)) * (height - pad * 2),
    }));
    const path = coords.map((point, index) => `${index ? "L" : "M"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
    const fill = `${path} L ${coords.at(-1).x.toFixed(1)} ${height - pad} L ${coords[0].x.toFixed(1)} ${height - pad} Z`;
    return `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true"><path class="sparkline-fill" d="${fill}"></path><path class="sparkline-path" d="${path}"></path></svg>`;
  }

  function bindChartTooltips(container) {
    const tooltip = document.getElementById("chartTooltip");
    container.querySelectorAll("[data-tip-title]").forEach((element) => {
      element.addEventListener("pointerenter", (event) => {
        tooltip.innerHTML = `<strong>${element.dataset.tipTitle}</strong><span>${element.dataset.tipText}</span>`;
        tooltip.style.display = "block";
        positionTooltip(tooltip, event);
      });
      element.addEventListener("pointermove", (event) => positionTooltip(tooltip, event));
      element.addEventListener("pointerleave", () => {
        tooltip.style.display = "none";
      });
    });
  }

  function positionTooltip(tooltip, event) {
    const margin = 12;
    const rect = tooltip.getBoundingClientRect();
    let left = event.clientX + 14;
    let top = event.clientY - rect.height - 12;
    if (left + rect.width > window.innerWidth - margin) left = event.clientX - rect.width - 14;
    if (top < margin) top = event.clientY + 14;
    tooltip.style.left = `${Math.max(margin, left)}px`;
    tooltip.style.top = `${Math.max(margin, top)}px`;
  }

  function icon(name) {
    const icons = {
      search: `<svg viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 1-4.6 11.1L2.8 18.2 1.4 16.8l3.1-3.1A6.5 6.5 0 0 1 10.5 4Zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"/></svg>`,
      calendar: `<svg viewBox="0 0 24 24"><path d="M7 2h2v2h6V2h2v2h2a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h2V2Zm11 7H6v9h12V9Z"/></svg>`,
      chart: `<svg viewBox="0 0 24 24"><path d="M4 19V5h2v12h14v2H4Zm4-3V9h3v7H8Zm5 0V5h3v11h-3Zm5 0v-5h2v5h-2Z"/></svg>`,
      alert: `<svg viewBox="0 0 24 24"><path d="M12 3 2.5 20h19L12 3Zm-1 6h2v5h-2V9Zm0 7h2v2h-2v-2Z"/></svg>`,
      trend: `<svg viewBox="0 0 24 24"><path d="m4 17 5-5 3 3 7-8 1.5 1.3-8.3 9.5-3.1-3.1L5.4 18.4 4 17Z"/></svg>`,
      check: `<svg viewBox="0 0 24 24"><path d="m9.2 16.4-4-4L3.8 13.8l5.4 5.4L20.2 8.2l-1.4-1.4-9.6 9.6Z"/></svg>`,
      expand: `<svg viewBox="0 0 24 24"><path d="m7 9 5 5 5-5 1.4 1.4-6.4 6.4-6.4-6.4L7 9Z"/></svg>`,
      edit: `<svg viewBox="0 0 24 24"><path d="m15.7 4.3 4 4L8 20H4v-4L15.7 4.3Zm0 2.8L6 16.8V18h1.2L17.9 7.1l-2.2-2.2Z"/></svg>`,
      trash: `<svg viewBox="0 0 24 24"><path d="M8 3h8l1 2h4v2H3V5h4l1-2Zm-2 6h12l-1 12H7L6 9Zm3 2 .5 8h2L11 11H9Zm4 0-.5 8h2l.5-8h-2Z"/></svg>`,
      close: `<svg viewBox="0 0 24 24"><path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5Z"/></svg>`,
      upload: `<svg viewBox="0 0 24 24"><path d="M11 16V8l-3 3-1.4-1.4L12 4.2l5.4 5.4L16 11l-3-3v8h-2Zm-6 1h14v2H5v-2Z"/></svg>`,
      download: `<svg viewBox="0 0 24 24"><path d="M11 4h2v8l3-3 1.4 1.4L12 15.8l-5.4-5.4L8 9l3 3V4ZM5 18h14v2H5v-2Z"/></svg>`,
      folder: `<svg viewBox="0 0 24 24"><path d="M3 5h7l2 2h9v12H3V5Zm2 4v8h14V9H5Z"/></svg>`,
      plus: `<svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5Z"/></svg>`,
      shield: `<svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5.2 3.4 9.2 8 11 4.6-1.8 8-5.8 8-11V5l-8-3Zm0 2.2L18 6.5V11c0 4.1-2.4 7.3-6 9-3.6-1.7-6-4.9-6-9V6.5l6-2.3Z"/></svg>`,
      drag: `<svg viewBox="0 0 24 24"><path d="M8 5h2v2H8V5Zm6 0h2v2h-2V5ZM8 9h2v2H8V9Zm6 0h2v2h-2V9Zm-6 4h2v2H8v-2Zm6 0h2v2h-2v-2Zm-6 4h2v2H8v-2Zm6 0h2v2h-2v-2Z"/></svg>`,
      star: `<svg viewBox="0 0 24 24"><path d="m22 9.24-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24ZM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4Z"/></svg>`,
      starFilled: `<svg viewBox="0 0 24 24"><path d="m22 9.24-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24Z"/></svg>`,
      eye: `<svg viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5ZM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5Zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3Z"/></svg>`,
      eyeOff: `<svg viewBox="0 0 24 24"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7ZM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27ZM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2Zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01Z"/></svg>`,
    };
    return icons[name] || "";
  }

  function renderRecords(root, options = {}) {
    const embedded = Boolean(options.embedded);
    const search = ui.recordsSearch.trim().toLowerCase();
    let exams = sortedExamsDescending();
    if (search) {
      exams = exams.filter((exam) => {
        const metricText = state.metrics.map((metric) => {
          const value = exam.values?.[metric.id]?.value;
          return value === undefined ? "" : `${metric.name} ${value} ${metric.unit}`;
        }).join(" ");
        return `${exam.date} ${exam.title} ${exam.note} ${metricText}`.toLowerCase().includes(search);
      });
    }
    if (ui.recordsStatus === "attention") exams = exams.filter((exam) => summarizeExam(exam).abnormal.length > 0);
    if (ui.recordsStatus === "normal") exams = exams.filter((exam) => summarizeExam(exam).total > 0 && summarizeExam(exam).abnormal.length === 0);
    if (ui.recordsStatus === "incomplete") exams = exams.filter((exam) => summarizeExam(exam).total < state.metrics.length);

    root.innerHTML = `
      <div class="section-heading maintenance-subheading">
        <div><h2>${embedded ? "已有体检记录" : "体检时间线"}</h2><p>可查看、补录、编辑、删除或导出已有体检。</p></div>
        <div class="inline-actions">
          <button class="secondary-button" type="button" id="exportRecordsCsv">${icon("download")}导出表格</button>
          ${embedded ? "" : `<button class="primary-button" type="button" id="addRecordButton">${icon("plus")}新增体检</button>`}
        </div>
      </div>
      <div class="content-card table-card">
        <div style="padding:18px 18px 0">
          <div class="filter-bar">
            <label class="search-field">
              ${icon("search")}
              <input id="recordSearchInput" type="search" value="${esc(ui.recordsSearch)}" placeholder="搜索日期、指标或备注…" />
            </label>
            <select class="filter-select" id="recordStatusFilter" aria-label="按状态筛选">
              <option value="all" ${ui.recordsStatus === "all" ? "selected" : ""}>全部记录</option>
              <option value="attention" ${ui.recordsStatus === "attention" ? "selected" : ""}>含需关注指标</option>
              <option value="normal" ${ui.recordsStatus === "normal" ? "selected" : ""}>状态平稳</option>
              <option value="incomplete" ${ui.recordsStatus === "incomplete" ? "selected" : ""}>记录不完整</option>
            </select>
            <span class="preview-summary">共 ${exams.length} 条体检记录</span>
          </div>
        </div>
        ${
          exams.length
            ? `<div class="table-scroll">
                <table class="data-table">
                  <thead><tr><th>体检日期</th><th>体检名称</th><th>记录指标</th><th>参考范围表现</th><th>来源</th><th style="text-align:right">操作</th></tr></thead>
                  <tbody>
                    ${exams.map((exam) => renderRecordRows(exam)).join("")}
                  </tbody>
                </table>
              </div>`
            : `<div class="empty-state"><div class="empty-illustration">${icon("folder")}</div><h3>${search || ui.recordsStatus !== "all" ? "没有符合条件的记录" : "还没有体检记录"}</h3><p>${search || ui.recordsStatus !== "all" ? "试试更换关键词或筛选条件。" : "点击右上角新增一次体检，或从表格和图片导入。"}</p></div>`
        }
      </div>`;

    root.querySelector("#recordSearchInput")?.addEventListener("input", (event) => {
      ui.recordsSearch = event.target.value;
      render();
      const input = document.getElementById("recordSearchInput");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });
    root.querySelector("#recordStatusFilter")?.addEventListener("change", (event) => {
      ui.recordsStatus = event.target.value;
      render();
    });
    root.querySelector("#addRecordButton")?.addEventListener("click", () => openRecordModal());
    root.querySelector("#exportRecordsCsv")?.addEventListener("click", exportRecordsCsv);
    root.querySelectorAll("[data-record-action]").forEach((button) => {
      button.addEventListener("click", () => handleRecordAction(button.dataset.recordAction, button.dataset.id));
    });
  }

  function renderRecordRows(exam) {
    const summary = summarizeExam(exam);
    const sourceLabel = { manual: "手动录入", table: "表格导入", image: "图片导入", report: "体检报告" }[exam.source] || "手动录入";
    const sourceIcon = { manual: icon("edit"), table: icon("chart"), image: icon("upload"), report: icon("folder") }[exam.source] || icon("edit");
    const expanded = ui.expandedRecordId === exam.id;
    return `
      <tr>
        <td><span class="record-date">${formatDisplayDate(exam.date)}</span></td>
        <td><div class="record-title"><strong>${esc(exam.title)}</strong><span>${esc(exam.note || "无备注")}</span></div></td>
        <td><span class="count-badge">${summary.total} / ${state.metrics.length} 项</span></td>
        <td>${summary.total ? `<span class="status-badge status-${summary.abnormal.length ? "high" : "normal"}">${summary.abnormal.length ? `${summary.abnormal.length} 项需关注` : "状态平稳"}</span>` : `<span class="status-badge status-missing">暂无数据</span>`}</td>
        <td><span class="source-badge">${sourceLabel}</span></td>
        <td>
          <div class="row-actions">
            <button class="small-icon-button" type="button" title="${expanded ? "收起详情" : "展开详情"}" data-record-action="toggle" data-id="${exam.id}">${icon("expand")}</button>
            <button class="small-icon-button" type="button" title="编辑" data-record-action="edit" data-id="${exam.id}">${icon("edit")}</button>
            <button class="small-icon-button danger" type="button" title="删除" data-record-action="delete" data-id="${exam.id}">${icon("trash")}</button>
          </div>
        </td>
      </tr>
      ${expanded ? `<tr class="record-detail-row"><td colspan="6">${renderRecordDetail(exam)}</td></tr>` : ""}`;
  }

  function renderRecordDetail(exam) {
    const groups = state.categories.map((category) => {
      const entries = state.metrics
        .filter((metric) => metric.categoryId === category.id)
        .map((metric) => ({ metric, value: exam.values?.[metric.id]?.value }))
        .filter((item) => item.value !== undefined && item.value !== null && String(item.value).trim() !== "");
      return { category, entries };
    }).filter((group) => group.entries.length);
    if (!groups.length) return `<div class="record-detail-inner"><p class="preview-summary">这条记录还没有填写指标。</p></div>`;
    return `<div class="record-detail-inner">
      ${groups.map(({ category, entries }) => `
        <section class="detail-group">
          <h5><i style="background:${esc(category.color)}"></i>${esc(category.name)}</h5>
          <div class="mini-metrics">
            ${entries.map(({ metric, value }) => {
              const status = getStatus(metric, value);
              return `<div class="mini-metric"><span title="${esc(metric.name)}">${esc(metric.name)}</span><strong class="${["high", "low", "abnormal"].includes(status.code) ? "negative-text" : ""}">${formatValue(metric, value)} ${esc(metric.unit)}</strong></div>`;
            }).join("")}
          </div>
        </section>`).join("")}
      ${exam.note ? `<section class="detail-group"><h5><i style="background:var(--accent)"></i>本次备注</h5><p class="preview-summary">${esc(exam.note)}</p></section>` : ""}
    </div>`;
  }

  function handleRecordAction(action, examId) {
    if (action === "toggle") {
      ui.expandedRecordId = ui.expandedRecordId === examId ? null : examId;
      render();
    }
    if (action === "edit") openRecordModal(examId);
    if (action === "delete") {
      const exam = getExam(examId);
      if (!exam) return;
      confirmAction({
        title: "删除这次体检？",
        message: `将删除 ${formatDisplayDate(exam.date)} 的「${exam.title}」以及该次记录的全部指标。`,
        confirmLabel: "删除记录",
        onConfirm: () => {
          const index = state.exams.findIndex((item) => item.id === examId);
          const removed = state.exams[index];
          state.exams.splice(index, 1);
          state.isDemo = false;
          saveState();
          showToast("体检记录已删除", "success", {
            label: "撤销",
            callback: () => {
              state.exams.splice(index, 0, removed);
              saveState();
              render();
            },
          });
          render();
        },
      });
    }
  }

  function openRecordModal(examId = null) {
    const existing = examId ? getExam(examId) : null;
    const defaults = {
      date: existing?.date || localDateISO(new Date()),
      title: existing?.title || "年度体检",
      note: existing?.note || "",
    };
    const body = `
      <form id="recordForm">
        <div class="form-grid">
          <div class="form-field">
            <label for="recordDate">体检日期 <em>*</em></label>
            <input class="form-control" id="recordDate" name="date" type="date" required value="${esc(defaults.date)}" />
          </div>
          <div class="form-field">
            <label for="recordTitle">体检名称</label>
            <input class="form-control" id="recordTitle" name="title" type="text" value="${esc(defaults.title)}" placeholder="例如：年度体检" />
          </div>
          <div class="form-field full">
            <label for="recordNote">备注</label>
            <textarea class="form-control" id="recordNote" name="note" rows="2" placeholder="睡眠、运动、用药情况，或想留到下次对比的备注…">${esc(defaults.note)}</textarea>
          </div>
        </div>
        ${state.categories.map((category) => {
          const metrics = state.metrics.filter((metric) => metric.categoryId === category.id);
          if (!metrics.length) return "";
          return `
            <div class="form-section-title" style="--section-color:${esc(category.color)}"><i></i>${esc(category.name)}</div>
            <div class="exam-entry-grid">
              ${metrics.map((metric) => {
                const current = existing?.values?.[metric.id]?.value ?? "";
                const series = metricValues(metric.id);
                const previousCandidates = existing
                  ? series.filter((point) => point.examId !== existing.id && point.date <= existing.date)
                  : series;
                const previous = previousCandidates.at(-1) || null;
                return `<div class="exam-entry">
                  <label for="metric-${metric.id}" title="${esc(metric.description || metric.name)}">${esc(metric.name)}</label>
                  <input class="metric-input" id="metric-${metric.id}" data-metric-id="${metric.id}" value="${esc(current)}" type="${metric.type === "text" ? "text" : "text"}" inputmode="${metric.type === "text" ? "text" : "decimal"}" placeholder="${previous ? `上次 ${esc(formatValue(metric, previous.value))}` : "未记录"}" />
                  <span>${esc(metric.unit)}</span>
                </div>`;
              }).join("")}
            </div>`;
        }).join("")}
        <div class="modal-footer split">
          <span class="form-hint">留空的指标不会覆盖已有记录；带小数的结果请输入数字。</span>
          <div class="inline-actions">
            <button class="ghost-button" type="button" data-close-modal>取消</button>
            <button class="primary-button" type="submit">${existing ? "保存修改" : "保存体检记录"}</button>
          </div>
        </div>
      </form>`;
    openModal({
      title: existing ? "编辑体检记录" : "记录本次体检",
      subtitle: existing ? "修改后将更新该日期对应的档案。" : "按需填写已知的指标，未填写的项目可以以后补录。",
      body,
      size: "wide",
    });
    document.getElementById("recordForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const date = form.querySelector("#recordDate").value;
      if (!parseDateValue(date)) {
        showToast("请选择有效的体检日期", "error");
        return;
      }
      const values = {};
      form.querySelectorAll(".metric-input").forEach((input) => {
        const raw = input.value.trim();
        if (!raw) return;
        const metric = getMetric(input.dataset.metricId);
        const parsed = metric?.type === "text" ? raw : toNumber(raw);
        if (metric?.type !== "text" && parsed === null) return;
        values[input.dataset.metricId] = { value: parsed ?? raw };
      });
      if (existing) {
        existing.date = date;
        existing.title = form.querySelector("#recordTitle").value.trim() || "体检记录";
        existing.note = form.querySelector("#recordNote").value.trim();
        existing.values = values;
        state.isDemo = false;
        saveState();
        closeModal();
        ui.expandedRecordId = existing.id;
        showToast("体检记录已更新");
        render();
        return;
      }
      const sameDate = state.exams.find((exam) => exam.date === date);
      if (sameDate) {
        Object.assign(sameDate.values, values);
        sameDate.title = form.querySelector("#recordTitle").value.trim() || sameDate.title;
        if (form.querySelector("#recordNote").value.trim()) sameDate.note = form.querySelector("#recordNote").value.trim();
        state.isDemo = false;
        saveState();
        closeModal();
        ui.expandedRecordId = sameDate.id;
        showToast(`已合并到 ${formatDisplayDate(date)} 的体检记录`);
        render();
        return;
      }
      const exam = {
        id: uid("e"),
        date,
        title: form.querySelector("#recordTitle").value.trim() || "体检记录",
        note: form.querySelector("#recordNote").value.trim(),
        source: "manual",
        createdAt: new Date().toISOString(),
        values,
      };
      state.exams.push(exam);
      state.isDemo = false;
      saveState();
      closeModal();
      ui.expandedRecordId = exam.id;
      showToast("体检记录已保存");
      render();
    });
  }

  function renderMaintenance(root) {
    root.innerHTML = `
      <div id="maintenanceImport"></div>
      <div id="maintenanceRecords" class="maintenance-records"></div>`;
    renderImport(root.querySelector("#maintenanceImport"));
    renderRecords(root.querySelector("#maintenanceRecords"), { embedded: true });
  }

  function renderImport(root) {
    const selectedRows = ui.importRows.filter((row) => row.selected);
    const dates = new Set(selectedRows.map((row) => row.date).filter(Boolean));
    const newCount = selectedRows.filter((row) => row.metricId === "__create__").length;
    root.innerHTML = `
      <div class="section-heading">
        <div><h2>数据维护</h2><p>新增一次体检，或导入表格和报告图片；写入前都可以先核对。</p></div>
        <div class="inline-actions">
          <button class="secondary-button" type="button" id="downloadTemplateButton">${icon("download")}下载表格模板</button>
        </div>
      </div>
      <section class="maintenance-actions" aria-label="数据维护操作">
        <button class="maintenance-action primary" type="button" id="maintenanceAddRecord">
          <span class="maintenance-action-icon">${icon("plus")}</span>
          <span><strong>新增体检记录</strong><span>手动录入本次体检指标和日期</span></span>
        </button>
        <button class="maintenance-action" type="button" id="maintenanceImportPick">
          <span class="maintenance-action-icon">${icon("upload")}</span>
          <span><strong>导入表格及图片</strong><span>CSV、TSV、XLSX、PNG、JPG、WEBP</span></span>
        </button>
      </section>
      <div class="import-layout">
        <section class="content-card">
          <div class="upload-zone" id="uploadZone">
            <input id="importFileInput" type="file" accept=".csv,.tsv,.txt,.xlsx,image/png,image/jpeg,image/webp,image/heic,image/heif" />
            ${
              ui.importBusy
                ? `<div><div class="upload-icon">${icon("shield")}</div><h3>${esc(ui.importBusyText || "正在读取体检资料…")}</h3><p>解析完成后会先展示预览，你可以核对匹配结果再写入档案。</p></div>`
                : `<div><div class="upload-icon">${icon("upload")}</div><h3>点击选择文件，或拖到这里</h3><p>表格中的每个日期会分别生成体检记录；图片会调用本机文字识别并整理为指标。</p><div class="upload-formats"><span>CSV</span><span>TSV</span><span>XLSX</span><span>PNG</span><span>JPG</span><span>WEBP</span></div></div>`
            }
          </div>
        </section>
        <section class="content-card import-options">
          <div>
            <div class="card-header" style="margin-bottom:12px"><div><h3>表格没有日期时</h3><p>将使用下面这个体检日期</p></div></div>
            <div class="form-field">
              <label for="importFallbackDate">默认体检日期</label>
              <input class="form-control" id="importFallbackDate" type="date" value="${esc(ui.importFallbackDate)}" />
            </div>
          </div>
          <div class="guide-steps">
            <div class="guide-step"><b>1</b><div><strong>选择体检资料</strong><span>支持“日期 + 指标 + 结果”的长表，或每个指标一列的宽表。</span></div></div>
            <div class="guide-step"><b>2</b><div><strong>核对识别结果</strong><span>已有指标会自动匹配，新项目可以选择新建到哪个分类。</span></div></div>
            <div class="guide-step"><b>3</b><div><strong>按日期写入档案</strong><span>同一日期已有记录时会合并更新，其他日期的记录不会受影响。</span></div></div>
          </div>
          <div style="padding:13px 14px;border-radius:var(--radius-md);background:var(--surface-2);border:1px solid var(--line)">
            <strong style="display:block;font-size:12px;margin-bottom:3px">图片识别的本地能力</strong>
            <span class="form-hint">通过随项目提供的本地服务识别中文体检单。服务未启动时，图片仍会保留在预览窗口，你可以粘贴识别文字后继续整理。</span>
          </div>
        </section>

        ${
          ui.importRows.length
            ? `<section class="content-card preview-panel" id="importPreviewPanel">
                <div class="card-header">
                  <div><h3>导入预览</h3><p>${esc(ui.importFileName)} · 已识别 ${ui.importRows.length} 行，写入前可修改日期、数值、单位和对应指标。</p></div>
                  <div class="preview-meta">
                    <span class="count-badge">${selectedRows.length} 行已选择</span>
                    <span class="count-badge">${dates.size} 个体检日期</span>
                    ${newCount ? `<span class="count-badge">${newCount} 个新指标</span>` : ""}
                    <button class="ghost-button" type="button" id="clearImportPreview">清空预览</button>
                  </div>
                </div>
                <div class="preview-table-wrap">
                  <table class="preview-table">
                    <thead><tr>
                      <th>采用</th><th>体检日期</th><th>指标名称</th><th>数值/结果</th><th>单位</th><th>参考区间</th><th>对应指标 / 分类</th><th>状态</th><th></th>
                    </tr></thead>
                    <tbody>
                      ${ui.importRows.map((row) => renderImportRow(row)).join("")}
                    </tbody>
                  </table>
                </div>
                <div class="preview-footer">
                  <span class="preview-summary" id="importSummaryText">${selectedRows.length} 行将写入 ${dates.size} 次体检；同日期已有记录时会合并更新对应指标。</span>
                  <div class="inline-actions">
                    <button class="ghost-button" type="button" id="cancelImportButton">取消</button>
                    <button class="primary-button" type="button" id="confirmImportButton" ${selectedRows.length ? "" : "disabled"}>${icon("check")}确认导入 ${selectedRows.length} 行</button>
                  </div>
                </div>
              </section>`
            : ""
        }
      </div>
      <details class="maintenance-backup">
        <summary><span>备份与恢复</span><small>导出完整备份、从备份恢复或恢复演示档案</small></summary>
        <div class="backup-grid">
          <button class="backup-action" type="button" id="backupJsonButton">
            <span class="backup-action-icon">${icon("download")}</span>
            <span><strong>导出完整备份</strong><span>包含分类、指标、体检记录与设置</span></span>
          </button>
          <button class="backup-action" type="button" id="restoreJsonButton">
            <span class="backup-action-icon">${icon("upload")}</span>
            <span><strong>从备份恢复</strong><span>选择之前导出的 JSON 文件</span></span>
          </button>
          <button class="backup-action" type="button" id="clearExamsButton">
            <span class="backup-action-icon">${icon("trash")}</span>
            <span><strong>清空全部体检记录</strong><span>保留当前分类与指标设置</span></span>
          </button>
        </div>
        <input id="restoreJsonInput" type="file" accept=".json,application/json" hidden />
        <div style="display:flex;justify-content:flex-end;margin-top:12px">
          <button class="ghost-button" type="button" id="resetDemoButton">恢复演示档案</button>
        </div>
      </details>`;

    const fileInput = root.querySelector("#importFileInput");
    if (fileInput && !ui.importBusy) {
      fileInput.addEventListener("change", (event) => {
        const file = event.target.files?.[0];
        if (file) handleImportFile(file);
      });
    }
    const zone = root.querySelector("#uploadZone");
    if (zone && !ui.importBusy) {
      ["dragenter", "dragover"].forEach((eventName) => {
        zone.addEventListener(eventName, (event) => {
          event.preventDefault();
          zone.classList.add("dragging");
        });
      });
      ["dragleave", "drop"].forEach((eventName) => {
        zone.addEventListener(eventName, (event) => {
          event.preventDefault();
          zone.classList.remove("dragging");
        });
      });
      zone.addEventListener("drop", (event) => {
        const file = event.dataTransfer?.files?.[0];
        if (file) handleImportFile(file);
      });
    }
    root.querySelector("#importFallbackDate")?.addEventListener("change", (event) => {
      ui.importFallbackDate = parseDateValue(event.target.value) || localDateISO(new Date());
    });
    root.querySelector("#downloadTemplateButton")?.addEventListener("click", downloadImportTemplate);
    root.querySelector("#maintenanceAddRecord")?.addEventListener("click", () => openRecordModal());
    root.querySelector("#maintenanceImportPick")?.addEventListener("click", () => document.getElementById("importFileInput")?.click());
    root.querySelector("#backupJsonButton")?.addEventListener("click", exportJsonBackup);
    root.querySelector("#restoreJsonButton")?.addEventListener("click", () => document.getElementById("restoreJsonInput")?.click());
    root.querySelector("#restoreJsonInput")?.addEventListener("change", restoreJsonBackup);
    root.querySelector("#clearExamsButton")?.addEventListener("click", clearAllExams);
    root.querySelector("#resetDemoButton")?.addEventListener("click", restoreDemoData);
    root.querySelector("#clearImportPreview")?.addEventListener("click", clearImportPreview);
    root.querySelector("#cancelImportButton")?.addEventListener("click", clearImportPreview);
    root.querySelector("#confirmImportButton")?.addEventListener("click", confirmImport);

    root.querySelectorAll(".preview-row").forEach((rowElement) => {
      const row = ui.importRows.find((item) => item.id === rowElement.dataset.rowId);
      if (!row) return;
      rowElement.querySelectorAll("[data-field]").forEach((control) => {
        const eventName = control.tagName === "SELECT" || control.type === "checkbox" ? "change" : "input";
        control.addEventListener(eventName, () => {
          const field = control.dataset.field;
          if (field === "selected") row.selected = control.checked;
          else if (field === "metricId") {
            row.metricId = control.value;
            render();
            return;
          } else if (field === "refMin" || field === "refMax") {
            row[field] = numberOrNull(control.value);
          } else {
            row[field] = control.value;
          }
          if (["selected", "date", "value", "refMin", "refMax"].includes(field)) updateImportPreviewSummary();
        });
      });
      rowElement.querySelector("[data-remove-import-row]")?.addEventListener("click", () => {
        ui.importRows = ui.importRows.filter((item) => item.id !== row.id);
        render();
      });
    });
  }

  function renderImportRow(row) {
    const matchedMetric = row.metricId !== "__create__" ? getMetric(row.metricId) : null;
    const targetMetric = matchedMetric || {
      id: "__preview__",
      name: row.name,
      unit: row.unit,
      type: "number",
      refMin: row.refMin,
      refMax: row.refMax,
      normalText: "",
    };
    const status = getStatus(targetMetric, row.value);
    const groupedOptions = state.categories.map((category) => {
      const options = state.metrics
        .filter((metric) => metric.categoryId === category.id)
        .map((metric) => `<option value="${metric.id}" ${row.metricId === metric.id ? "selected" : ""}>${esc(metric.name)}${metric.unit ? ` · ${esc(metric.unit)}` : ""}</option>`)
        .join("");
      return options ? `<optgroup label="${esc(category.name)}">${options}</optgroup>` : "";
    }).join("");
    const isNew = row.metricId === "__create__";
    return `
      <tr class="preview-row" data-row-id="${row.id}">
        <td><input type="checkbox" data-field="selected" ${row.selected ? "checked" : ""} aria-label="采用此行" /></td>
        <td><input type="date" data-field="date" value="${esc(row.date)}" /></td>
        <td><input class="preview-name" data-field="name" value="${esc(row.name)}" /></td>
        <td><input type="text" data-field="value" value="${esc(row.value)}" inputmode="decimal" /></td>
        <td><input data-field="unit" value="${esc(row.unit)}" /></td>
        <td style="min-width:150px"><div style="display:flex;gap:5px"><input data-field="refMin" value="${esc(row.refMin ?? "")}" placeholder="下限" /><input data-field="refMax" value="${esc(row.refMax ?? "")}" placeholder="上限" /></div></td>
        <td style="min-width:210px">
          <select data-field="metricId" aria-label="对应指标">
            ${groupedOptions}
            <option value="__create__" ${isNew ? "selected" : ""}>＋ 新建指标</option>
          </select>
          ${isNew ? `<select data-field="categoryId" style="margin-top:5px" aria-label="新指标分类">${state.categories.map((category) => `<option value="${category.id}" ${row.categoryId === category.id ? "selected" : ""}>归入：${esc(category.name)}</option>`).join("")}</select>` : ""}
        </td>
        <td><span class="status-badge status-${status.code}" data-preview-status>${status.label}</span></td>
        <td><button class="small-icon-button danger" type="button" data-remove-import-row title="移除此行">${icon("trash")}</button></td>
      </tr>`;
  }

  function updateImportPreviewSummary() {
    const selectedRows = ui.importRows.filter((row) => row.selected);
    const dates = new Set(selectedRows.map((row) => row.date).filter(Boolean));
    const panel = document.getElementById("importPreviewPanel");
    if (!panel) return;
    const badges = panel.querySelectorAll(".preview-meta .count-badge");
    if (badges[0]) badges[0].textContent = `${selectedRows.length} 行已选择`;
    if (badges[1]) badges[1].textContent = `${dates.size} 个体检日期`;
    const summary = document.getElementById("importSummaryText");
    if (summary) summary.textContent = `${selectedRows.length} 行将写入 ${dates.size} 次体检；同日期已有记录时会合并更新对应指标。`;
    const confirm = document.getElementById("confirmImportButton");
    if (confirm) {
      confirm.disabled = selectedRows.length === 0;
      confirm.innerHTML = `${icon("check")}确认导入 ${selectedRows.length} 行`;
    }
  }

  function clearImportPreview() {
    ui.importRows = [];
    ui.importFileName = "";
    ui.importType = null;
    ui.importBusy = false;
    render();
  }

  async function handleImportFile(file) {
    const maxBytes = 15 * 1024 * 1024;
    if (file.size > maxBytes) {
      showToast("文件超过 15 MB，请压缩或拆分后再导入。", "error");
      return;
    }
    const extension = file.name.split(".").pop()?.toLowerCase() || "";
    const isImage = file.type.startsWith("image/") || ["png", "jpg", "jpeg", "webp", "heic", "heif"].includes(extension);
    const dateInput = document.getElementById("importFallbackDate");
    if (dateInput?.value) ui.importFallbackDate = dateInput.value;
    ui.importRows = [];
    ui.importFileName = file.name;
    ui.importType = isImage ? "image" : "table";
    ui.importBusy = true;
    ui.importBusyText = isImage ? "正在识别报告图片中的文字…" : "正在读取表格并匹配体检指标…";
    render();

    try {
      if (isImage) {
        const dataUrl = await readFileAsDataUrl(file);
        await recognizeImageData(dataUrl, file.name);
      } else if (["csv", "tsv", "txt"].includes(extension) || file.type.startsWith("text/")) {
        const text = await file.text();
        const matrix = parseDelimitedText(text);
        const rows = matrixToImportRows(matrix, ui.importFallbackDate);
        if (!rows.length) {
          const ocrRows = parseOcrText(text, ui.importFallbackDate);
          ui.importRows = ocrRows;
        } else ui.importRows = rows;
      } else if (["xlsx"].includes(extension)) {
        const matrix = await parseXlsx(await file.arrayBuffer());
        ui.importRows = matrixToImportRows(matrix, ui.importFallbackDate);
      } else {
        throw new Error("暂不支持这种文件格式，请使用 CSV、TSV、XLSX 或图片。");
      }
      ui.importBusy = false;
      if (!ui.importRows.length) {
        render();
        showToast("没有读取到指标。请检查表头或调整模板后重试。", "error");
        return;
      }
      render();
      showToast(`已识别 ${ui.importRows.length} 行，请在预览中确认`);
      setTimeout(() => document.getElementById("importPreviewPanel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    } catch (error) {
      ui.importBusy = false;
      render();
      console.error(error);
      showToast(error.message || "文件解析失败，请检查文件内容。", "error");
    }
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("无法读取图片文件"));
      reader.readAsDataURL(file);
    });
  }

  async function recognizeImageData(dataUrl, fileName) {
    let text = "";
    let serviceError = "";
    if (location.protocol.startsWith("http")) {
      try {
        const response = await fetch("/api/ocr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: dataUrl }),
        });
        if (!response.ok) throw new Error(`识别服务返回 ${response.status}`);
        const payload = await response.json();
        text = payload.text || "";
      } catch (error) {
        serviceError = error.message || "无法连接本地识别服务";
      }
    } else {
      serviceError = "当前以文件方式打开页面，图片自动识别需要通过本地服务启动网站";
    }
    const rows = parseOcrText(text, ui.importFallbackDate);
    if (rows.length) {
      ui.importRows = rows;
      return;
    }
    openImageOcrModal(dataUrl, fileName, text, serviceError);
  }

  function openImageOcrModal(dataUrl, fileName, initialText, message) {
    const body = `
      <div class="image-preview">
        <div class="image-preview-box"><img src="${dataUrl}" alt="${esc(fileName)}" /></div>
        <div>
          <div style="padding:13px 14px;border-radius:var(--radius-md);background:var(--warning-soft);color:var(--warning);font-size:12px;margin-bottom:12px">
            <strong style="display:block;margin-bottom:3px">还没有整理出指标</strong>
            <span>${esc(message || "图片中的文字较模糊，未匹配到足够的指标。你可以补充或修正下方文字，再生成预览。")}</span>
          </div>
          <div class="form-field">
            <label for="ocrTextInput">报告文字（每行一个指标，例如：空腹血糖 5.8 mmol/L）</label>
            <textarea class="form-control ocr-text-area" id="ocrTextInput" placeholder="体重 64.8 kg&#10;BMI 22.3 kg/m²&#10;空腹血糖 5.8 mmol/L&#10;低密度脂蛋白 3.62 mmol/L">${esc(initialText)}</textarea>
          </div>
          <p class="form-hint" style="margin:9px 0 0">若本机识别未启动，可在系统“预览”等工具中提取文字后粘贴到这里。</p>
        </div>
      </div>
      <div class="modal-footer">
        <button class="ghost-button" type="button" data-close-modal>稍后再导入</button>
        <button class="primary-button" type="button" id="parseOcrButton">整理为指标预览</button>
      </div>`;
    openModal({
      title: "核对图片识别结果",
      subtitle: "保留原始报告图片，同时把识别文字整理成可编辑的指标。",
      body,
      size: "wide",
    });
    document.getElementById("parseOcrButton").addEventListener("click", () => {
      const text = document.getElementById("ocrTextInput").value;
      const rows = parseOcrText(text, ui.importFallbackDate);
      if (!rows.length) {
        showToast("仍没有识别到数值，请按“指标名称 + 数值”的格式补充。", "error");
        return;
      }
      ui.importRows = rows;
      closeModal();
      render();
      showToast(`已整理 ${rows.length} 项指标，请核对后导入`);
    });
  }

  function parseOcrText(text, fallbackDate) {
    const lines = String(text || "")
      .replace(/\r/g, "\n")
      .split("\n")
      .map((line) => line.replace(/\s+/g, " ").trim())
      .filter((line) => line.length >= 2);
    const rows = [];
    const seenMetricIds = new Set();
    const sortedMetrics = state.metrics.flatMap((metric) => {
      const aliases = new Set([metric.name, ...(METRIC_ALIASES[metric.name] || [])]);
      return [...aliases].sort((a, b) => b.length - a.length).map((alias) => ({ metric, alias: alias.toLowerCase() }));
    }).sort((a, b) => b.alias.length - a.alias.length);

    lines.forEach((line) => {
      const lower = line.toLowerCase();
      const match = sortedMetrics.find(({ alias }) => lower.includes(alias));
      if (match) {
        if (seenMetricIds.has(match.metric.id)) return;
        const aliasIndex = lower.indexOf(match.alias);
        const afterAlias = line.slice(aliasIndex + match.alias.length);
        const numberMatch = afterAlias.match(/[+-]?(?:\d+(?:\.\d+)?|\.\d+)/);
        if (!numberMatch) return;
        const value = numberMatch[0];
        const numeric = Number(value);
        const lineNumbers = [...line.matchAll(/[+-]?(?:\d+(?:\.\d+)?|\.\d+)/g)].map((item) => Number(item[0]));
        let refMin = match.metric.refMin;
        let refMax = match.metric.refMax;
        const rangeMatch = line.match(/([+-]?\d+(?:\.\d+)?)\s*[-~～—至到]\s*([+-]?\d+(?:\.\d+)?)/);
        if (rangeMatch) {
          const a = Number(rangeMatch[1]);
          const b = Number(rangeMatch[2]);
          if (Math.min(a, b) !== numeric && Math.max(a, b) !== numeric && lineNumbers.length >= 2) {
            refMin = Math.min(a, b);
            refMax = Math.max(a, b);
          }
        }
        seenMetricIds.add(match.metric.id);
        rows.push(createImportRow({
          date: fallbackDate,
          name: match.metric.name,
          value,
          unit: match.metric.unit,
          refMin,
          refMax,
          metricId: match.metric.id,
          categoryId: match.metric.categoryId,
          raw: line,
        }));
        return;
      }
      const generic = line.match(/^([\u4e00-\u9fa5A-Za-z][\u4e00-\u9fa5A-Za-z0-9（）()·/\s]{1,18}?)(?:\s|[:：])([+-]?(?:\d+(?:\.\d+)?|\.\d+))(?:\s*([%％A-Za-zμµ/²⁹0-9·]+))?/);
      if (generic) {
        const name = generic[1].trim();
        if (["日期", "体检日期", "检查日期", "年龄", "编号"].some((word) => name.includes(word))) return;
        const matched = matchMetric(name);
        rows.push(createImportRow({
          date: fallbackDate,
          name,
          value: generic[2],
          unit: cleanUnit(generic[3]) || matched?.unit || "",
          refMin: matched?.refMin ?? null,
          refMax: matched?.refMax ?? null,
          metricId: matched?.id || "__create__",
          categoryId: matched?.categoryId || state.categories[0]?.id || "",
          raw: line,
        }));
      }
    });
    return rows;
  }

  function createImportRow(data) {
    return {
      id: uid("row"),
      selected: true,
      date: parseDateValue(data.date) || ui.importFallbackDate,
      name: String(data.name || "").trim(),
      value: String(data.value ?? "").trim(),
      unit: cleanUnit(data.unit),
      refMin: numberOrNull(data.refMin),
      refMax: numberOrNull(data.refMax),
      metricId: data.metricId || "__create__",
      categoryId: data.categoryId || state.categories[0]?.id || "",
      raw: data.raw || "",
    };
  }

  function cleanUnit(unit) {
    return String(unit || "")
      .trim()
      .replace(/^[（(]|[）)]$/g, "")
      .replace(/^单位[:：]?/, "")
      .slice(0, 24);
  }

  function parseDelimitedText(text) {
    const cleaned = String(text || "").replace(/^\uFEFF/, "");
    const firstLines = cleaned.split(/\r?\n/).slice(0, 10).join("\n");
    const tabCount = (firstLines.match(/\t/g) || []).length;
    const commaCount = (firstLines.match(/,/g) || []).length;
    const semicolonCount = (firstLines.match(/;/g) || []).length;
    const delimiter = tabCount > Math.max(commaCount, semicolonCount) ? "\t" : semicolonCount > commaCount ? ";" : ",";
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;
    for (let index = 0; index < cleaned.length; index += 1) {
      const char = cleaned[index];
      const next = cleaned[index + 1];
      if (char === '"' && quoted && next === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        quoted = !quoted;
      } else if (char === delimiter && !quoted) {
        row.push(cell.trim());
        cell = "";
      } else if ((char === "\n" || char === "\r") && !quoted) {
        if (char === "\r" && next === "\n") index += 1;
        row.push(cell.trim());
        if (row.some((value) => value !== "")) rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += char;
      }
    }
    row.push(cell.trim());
    if (row.some((value) => value !== "")) rows.push(row);
    return rows;
  }

  function normHeader(value) {
    return String(value ?? "")
      .toLowerCase()
      .replace(/[（(][^）)]*[）)]/g, "")
      .replace(/[\s_:：/\-—]/g, "");
  }

  function findColumn(headers, aliases) {
    const normalized = headers.map(normHeader);
    for (const alias of aliases) {
      const target = normHeader(alias);
      const exact = normalized.findIndex((header) => header === target);
      if (exact >= 0) return exact;
    }
    for (const alias of aliases) {
      const target = normHeader(alias);
      const partial = normalized.findIndex((header) => header && (header.includes(target) || target.includes(header)) && Math.min(header.length, target.length) >= 2);
      if (partial >= 0) return partial;
    }
    return -1;
  }

  function parseReferenceRange(value) {
    const raw = String(value ?? "").trim().replace(/～|—|–|至|到/g, "~");
    if (!raw) return { min: null, max: null };
    const range = raw.match(/([+-]?\d+(?:\.\d+)?)\s*[-~]\s*([+-]?\d+(?:\.\d+)?)/);
    if (range) return { min: Math.min(Number(range[1]), Number(range[2])), max: Math.max(Number(range[1]), Number(range[2])) };
    const upper = raw.match(/^(?:<|≤|<=)\s*([+-]?\d+(?:\.\d+)?)/);
    if (upper) return { min: null, max: Number(upper[1]) };
    const lower = raw.match(/^(?:>|≥|>=)\s*([+-]?\d+(?:\.\d+)?)/);
    if (lower) return { min: Number(lower[1]), max: null };
    return { min: null, max: null };
  }

  function matrixToImportRows(matrix, fallbackDate) {
    const rows = matrix.map((row) => row.map((cell) => String(cell ?? "").trim())).filter((row) => row.some(Boolean));
    if (!rows.length) return [];
    const headers = rows[0];
    const dateIndex = findColumn(headers, ["体检日期", "检查日期", "报告日期", "日期", "date", "检查时间"]);
    const nameIndex = findColumn(headers, ["指标名称", "检查项目", "项目名称", "指标", "项目", "indicator", "name"]);
    const valueIndex = findColumn(headers, ["检查结果", "检测结果", "数值", "结果", "value", "result"]);
    const unitIndex = findColumn(headers, ["计量单位", "单位", "unit"]);
    const minIndex = findColumn(headers, ["参考下限", "参考最小值", "下限", "refmin", "min"]);
    const maxIndex = findColumn(headers, ["参考上限", "参考最大值", "上限", "refmax", "max"]);
    const rangeIndex = findColumn(headers, ["参考范围", "参考区间", "参考值", "reference"]);
    const categoryIndex = findColumn(headers, ["指标分类", "分类", "类别", "category"]);

    if (nameIndex >= 0 && valueIndex >= 0) {
      const longRows = [];
      rows.slice(1).forEach((cells) => {
        const name = cells[nameIndex] || "";
        const value = cells[valueIndex] || "";
        if (!name || !value || isHeaderLikeName(name)) return;
        const matched = matchMetric(name);
        const parsedRange = rangeIndex >= 0 ? parseReferenceRange(cells[rangeIndex]) : { min: null, max: null };
        const categoryName = categoryIndex >= 0 ? cells[categoryIndex] : "";
        const category = state.categories.find((item) => normalizeName(item.name) === normalizeName(categoryName));
        const date = dateIndex >= 0 ? parseDateValue(cells[dateIndex]) : "";
        longRows.push(createImportRow({
          date: date || fallbackDate,
          name: matched?.name || name,
          value,
          unit: cells[unitIndex] || matched?.unit || "",
          refMin: minIndex >= 0 ? cells[minIndex] : parsedRange.min ?? matched?.refMin ?? null,
          refMax: maxIndex >= 0 ? cells[maxIndex] : parsedRange.max ?? matched?.refMax ?? null,
          metricId: matched?.id || "__create__",
          categoryId: matched?.categoryId || category?.id || state.categories[0]?.id || "",
          raw: cells.join(" | "),
        }));
      });
      if (longRows.length) return longRows;
    }

    const wideRows = [];
    const columns = headers.map((header, index) => {
      if (index === dateIndex || !header || /^(序号|编号|姓名|性别|年龄)$/.test(header)) return null;
      const { name, unit } = splitHeaderUnit(header);
      const matched = matchMetric(name);
      if (!matched && /日期|时间|备注|医院|机构|状态|异常/.test(header)) return null;
      return { index, header, name: matched?.name || name, unit: unit || matched?.unit || "", metric: matched };
    }).filter(Boolean);
    if (columns.length === 1 && columns[0].header === headers[0] && headers.length === 2) columns.length = 0;
    rows.slice(1).forEach((cells) => {
      const rowDate = dateIndex >= 0 ? parseDateValue(cells[dateIndex]) : "";
      const targetDate = rowDate || fallbackDate;
      columns.forEach((column) => {
        const value = cells[column.index] || "";
        if (!value || /^(-|--|—|未测|未查|无)$/i.test(value)) return;
        const matched = column.metric;
        wideRows.push(createImportRow({
          date: targetDate,
          name: column.name,
          value,
          unit: column.unit,
          refMin: matched?.refMin ?? null,
          refMax: matched?.refMax ?? null,
          metricId: matched?.id || "__create__",
          categoryId: matched?.categoryId || state.categories[0]?.id || "",
          raw: `${column.header}: ${value}`,
        }));
      });
    });
    if (wideRows.length) return wideRows;

    const noRangeIndex = /参考|区间|范围|提示|单位|分类|日期/.test(headers.join(" "));
    if (rows[0].length >= 2 && !noRangeIndex) {
      const simple = [];
      rows.forEach((cells) => {
        const name = cells[0];
        const value = cells[1];
        if (!name || !value || isHeaderLikeName(name)) return;
        const matched = matchMetric(name);
        simple.push(createImportRow({
          date: fallbackDate,
          name: matched?.name || name,
          value,
          unit: matched?.unit || cells[2] || "",
          refMin: matched?.refMin ?? null,
          refMax: matched?.refMax ?? null,
          metricId: matched?.id || "__create__",
          categoryId: matched?.categoryId || state.categories[0]?.id || "",
          raw: cells.join(" | "),
        }));
      });
      return simple;
    }
    return [];
  }

  function splitHeaderUnit(header) {
    const match = String(header).trim().match(/^(.*?)[（(]([^()（）]+)[）)]\s*$/);
    if (match) return { name: match[1].trim(), unit: match[2].trim() };
    return { name: String(header).trim(), unit: "" };
  }

  function isHeaderLikeName(name) {
    return /^(指标名称|项目名称|检查项目|指标|项目|result)$/i.test(String(name).trim());
  }

  function matchMetric(rawName) {
    const name = normalizeName(splitHeaderUnit(rawName).name);
    if (!name) return null;
    const exact = state.metrics.find((metric) => normalizeName(metric.name) === name);
    if (exact) return exact;
    const aliasMatch = state.metrics.find((metric) => {
      const aliases = METRIC_ALIASES[metric.name] || [];
      return aliases.some((alias) => normalizeName(alias) === name);
    });
    if (aliasMatch) return aliasMatch;
    const fuzzy = state.metrics
      .filter((metric) => {
        const metricName = normalizeName(metric.name);
        return name.length >= 2 && metricName.length >= 2 && (name.includes(metricName) || metricName.includes(name));
      })
      .sort((a, b) => Math.abs(b.name.length - name.length) - Math.abs(a.name.length - name.length));
    return fuzzy[0] || null;
  }

  async function parseXlsx(arrayBuffer) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("当前浏览器无法解压 XLSX，请另存为 CSV 后导入。");
    }
    const entries = await readZipEntries(arrayBuffer);
    const decoder = new TextDecoder("utf-8");
    const sharedXml = entries.get("xl/sharedStrings.xml");
    const sharedStrings = sharedXml ? parseSharedStrings(decoder.decode(sharedXml)) : [];
    const sheetNames = [...entries.keys()]
      .filter((name) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(name))
      .sort((a, b) => Number(a.match(/\d+/)?.[0] || 0) - Number(b.match(/\d+/)?.[0] || 0));
    if (!sheetNames.length) throw new Error("Excel 文件中没有找到工作表。");
    const sheetXml = decoder.decode(entries.get(sheetNames[0]));
    const documentXml = new DOMParser().parseFromString(sheetXml, "application/xml");
    if (documentXml.querySelector("parsererror")) throw new Error("Excel 工作表内容无法解析。");
    const rowElements = [...documentXml.getElementsByTagName("row")];
    return rowElements.map((rowElement) => {
      const cells = [...rowElement.getElementsByTagName("c")];
      const row = [];
      cells.forEach((cell) => {
        const reference = cell.getAttribute("r") || "";
        const columnLetters = reference.replace(/\d+/g, "");
        let columnIndex = 0;
        for (const char of columnLetters) columnIndex = columnIndex * 26 + char.charCodeAt(0) - 64;
        columnIndex = Math.max(0, columnIndex - 1);
        const type = cell.getAttribute("t") || "";
        let value = "";
        if (type === "inlineStr") {
          value = [...cell.getElementsByTagName("t")].map((node) => node.textContent || "").join("");
        } else {
          const valueNode = cell.getElementsByTagName("v")[0];
          const raw = valueNode?.textContent || "";
          if (type === "s") value = sharedStrings[Number(raw)] ?? "";
          else if (type === "b") value = raw === "1" ? "TRUE" : "FALSE";
          else value = raw;
        }
        row[columnIndex] = value;
      });
      return Array.from(row, (item) => item ?? "");
    });
  }

  function parseSharedStrings(xml) {
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    return [...doc.getElementsByTagName("si")].map((item) => [...item.getElementsByTagName("t")].map((node) => node.textContent || "").join(""));
  }

  async function readZipEntries(buffer) {
    const bytes = new Uint8Array(buffer);
    const view = new DataView(buffer);
    let eocd = -1;
    for (let offset = bytes.length - 22; offset >= Math.max(0, bytes.length - 65557); offset -= 1) {
      if (view.getUint32(offset, true) === 0x06054b50) {
        eocd = offset;
        break;
      }
    }
    if (eocd < 0) throw new Error("文件不是有效的 XLSX 表格。");
    const totalEntries = view.getUint16(eocd + 10, true);
    const centralOffset = view.getUint32(eocd + 16, true);
    const entries = new Map();
    let offset = centralOffset;
    for (let index = 0; index < totalEntries; index += 1) {
      if (view.getUint32(offset, true) !== 0x02014b50) break;
      const method = view.getUint16(offset + 10, true);
      const compressedSize = view.getUint32(offset + 20, true);
      const nameLength = view.getUint16(offset + 28, true);
      const extraLength = view.getUint16(offset + 30, true);
      const commentLength = view.getUint16(offset + 32, true);
      const localOffset = view.getUint32(offset + 42, true);
      const name = new TextDecoder("utf-8").decode(bytes.slice(offset + 46, offset + 46 + nameLength));
      if (view.getUint32(localOffset, true) === 0x04034b50) {
        const localNameLength = view.getUint16(localOffset + 26, true);
        const localExtraLength = view.getUint16(localOffset + 28, true);
        const dataStart = localOffset + 30 + localNameLength + localExtraLength;
        const compressed = bytes.slice(dataStart, dataStart + compressedSize);
        if (method === 0) entries.set(name, compressed);
        else if (method === 8) entries.set(name, await inflateZipEntry(compressed));
      }
      offset += 46 + nameLength + extraLength + commentLength;
    }
    return entries;
  }

  async function inflateZipEntry(bytes) {
    let stream;
    try {
      stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    } catch (error) {
      stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate"));
    }
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function confirmImport() {
    const selected = ui.importRows.filter((row) => row.selected && parseDateValue(row.date) && row.name.trim() && String(row.value).trim() !== "");
    if (!selected.length) {
      showToast("请至少选择一行包含日期、指标名称和结果的记录。", "error");
      return;
    }
    const createdMetricKeys = new Map();
    selected.forEach((row) => {
      if (row.metricId === "__create__") {
        const key = `${normalizeName(row.name)}|${cleanUnit(row.unit)}`;
        if (!createdMetricKeys.has(key)) {
          const category = getCategory(row.categoryId) || state.categories[0];
          if (!category) return;
          let metric = matchMetric(row.name);
          if (!metric || normalizeName(metric.name) !== normalizeName(row.name)) {
            metric = {
              id: uid("m"),
              categoryId: category.id,
              name: row.name.trim(),
              unit: cleanUnit(row.unit),
              type: toNumber(row.value) === null ? "text" : "number",
              refMin: row.refMin,
              refMax: row.refMax,
              normalText: "",
              color: PALETTE[state.metrics.length % PALETTE.length],
              description: "由体检资料导入时创建",
              decimals: 1,
            };
            state.metrics.push(metric);
          }
          createdMetricKeys.set(key, metric.id);
        }
        row.metricId = createdMetricKeys.get(key);
      }
    });

    const grouped = new Map();
    selected.forEach((row) => {
      const metric = getMetric(row.metricId);
      if (!metric) return;
      const date = parseDateValue(row.date);
      if (!grouped.has(date)) grouped.set(date, []);
      grouped.get(date).push({ row, metric });
    });
    const importedExamIds = [];
    let createdExams = 0;
    let mergedExams = 0;
    grouped.forEach((items, date) => {
      let exam = state.exams.find((item) => item.date === date);
      if (exam) {
        mergedExams += 1;
      } else {
        exam = {
          id: uid("e"),
          date,
          title: ui.importType === "image" ? "体检报告图片导入" : "体检表格导入",
          note: "",
          source: ui.importType === "image" ? "image" : "table",
          createdAt: new Date().toISOString(),
          values: {},
        };
        state.exams.push(exam);
        createdExams += 1;
      }
      items.forEach(({ row, metric }) => {
        const numeric = toNumber(row.value);
        const value = metric.type === "text" ? row.value.trim() : numeric ?? row.value.trim();
        exam.values[metric.id] = { value };
      });
      if (!exam.note.includes(ui.importFileName)) exam.note = `${exam.note ? `${exam.note} ` : ""}由 ${ui.importFileName} 导入。`;
      importedExamIds.push(exam.id);
    });
    state.isDemo = false;
    saveState();
    ui.importRows = [];
    ui.importFileName = "";
    ui.importType = null;
    ui.expandedRecordId = importedExamIds.at(-1) || null;
    ui.recordsSearch = "";
    ui.recordsStatus = "all";
    showToast(`导入完成：新增 ${createdExams} 次、合并 ${mergedExams} 次体检记录`);
    navigate("maintenance");
  }

  function downloadImportTemplate() {
    const headers = ["体检日期", "分类", "指标名称", "数值", "单位", "参考下限", "参考上限"];
    const sample = [
      ["2026-12-12", "身体成分", "体重", "64.8", "kg", "50", "72"],
      ["2026-12-12", "身体成分", "BMI", "22.3", "kg/m²", "18.5", "23.9"],
      ["2026-12-12", "血糖代谢", "空腹血糖", "5.8", "mmol/L", "3.9", "6.1"],
      ["2026-12-12", "血糖代谢", "糖化血红蛋白", "5.7", "%", "4", "6"],
    ];
    const csv = [headers, ...sample].map((row) => row.map(csvCell).join(",")).join("\r\n");
    downloadBlob(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }), "家庭健康看板-表格导入模板.csv");
    showToast("模板已下载，可直接修改后导入");
  }

  function exportRecordsCsv() {
    const rows = [["体检日期", "体检名称", "指标分类", "指标名称", "数值", "单位", "参考下限", "参考上限", "状态", "备注", "来源"]];
    sortedExamsDescending().forEach((exam) => {
      state.metrics.forEach((metric) => {
        const entry = exam.values?.[metric.id];
        if (!entry || entry.value === undefined || entry.value === null || entry.value === "") return;
        const status = getStatus(metric, entry.value);
        rows.push([
          exam.date,
          exam.title,
          getCategory(metric.categoryId)?.name || "",
          metric.name,
          entry.value,
          metric.unit,
          metric.refMin ?? "",
          metric.refMax ?? "",
          status.label,
          exam.note,
          { manual: "手动录入", table: "表格导入", image: "图片导入", report: "体检报告" }[exam.source] || "",
        ]);
      });
    });
    const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
    downloadBlob(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }), `家庭健康看板-体检记录-${localDateISO(new Date())}.csv`);
    showToast(`已导出 ${Math.max(0, rows.length - 1)} 条指标记录`);
  }

  function csvCell(value) {
    const text = String(value ?? "");
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  }

  function renderSettings(root) {
    const profiles = state.profiles?.length ? state.profiles : [currentProfileEntry()].filter(Boolean);
    root.innerHTML = `
      <div class="section-heading settings-heading">
        <div><h2>系统设置</h2><p>维护人员档案，以及每个人的分类、指标和显示顺序。</p></div>
        <button class="primary-button" type="button" id="addProfileButton">${icon("plus")}新增人员</button>
      </div>

      <section class="settings-panel" aria-label="人员维护">
        <div class="settings-panel-head">
          <div><h3>人员维护</h3><p>点击人员切换到下方维护；也可以编辑姓名、备注或删除人员。</p></div>
          <span class="count-badge">${profiles.length} 位人员</span>
        </div>
        <div class="profile-manage-grid">
          ${profiles.map((profile) => {
            const active = profile.id === state.activeProfileId;
            const name = profile.profile?.personName || profile.name || "未命名";
            const relation = profile.profile?.relation || "个人健康档案";
            return `<article class="profile-manage-card ${active ? "active" : ""}">
              <button class="profile-manage-main" type="button" data-settings-profile="${esc(profile.id)}" aria-pressed="${active}">
                <span class="profile-manage-avatar" aria-hidden="true">${esc(name.slice(0, 1))}</span>
                <span class="profile-manage-copy">
                  <strong>${esc(name)}${active ? " <em>正在维护</em>" : ""}</strong>
                  <span>${esc(relation)}</span>
                  <small>${profile.categories.length} 个分类 · ${profile.metrics.length} 项指标 · ${profile.exams.length} 次体检</small>
                </span>
              </button>
              <div class="profile-manage-actions">
                <button class="small-icon-button" type="button" title="编辑人员" data-profile-edit="${esc(profile.id)}">${icon("edit")}</button>
                <button class="small-icon-button danger" type="button" title="删除人员" data-profile-delete="${esc(profile.id)}">${icon("trash")}</button>
              </div>
            </article>`;
          }).join("")}
        </div>
      </section>

      <div id="settingsMetrics" class="settings-metrics"></div>`;

    root.querySelector("#addProfileButton")?.addEventListener("click", () => openProfileEditor());
    root.querySelectorAll("[data-settings-profile]").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.settingsProfile !== state.activeProfileId) switchProfile(button.dataset.settingsProfile);
      });
    });
    root.querySelectorAll("[data-profile-edit]").forEach((button) => {
      button.addEventListener("click", () => openProfileEditor(button.dataset.profileEdit));
    });
    root.querySelectorAll("[data-profile-delete]").forEach((button) => {
      button.addEventListener("click", () => deleteProfile(button.dataset.profileDelete));
    });
    const metricsRoot = root.querySelector("#settingsMetrics");
    if (metricsRoot) renderMetrics(metricsRoot);
  }

  function openProfileEditor(profileId = null) {
    const existing = profileId ? state.profiles?.find((profile) => profile.id === profileId) : null;
    const personName = existing?.profile?.personName || existing?.name || "";
    const relation = existing?.profile?.relation || "";
    const body = `
      <form id="profileForm">
        <div class="form-grid">
          <div class="form-field full">
            <label for="profilePersonName">姓名或显示名称 <em>*</em></label>
            <input class="form-control" id="profilePersonName" required maxlength="24" value="${esc(personName)}" placeholder="例如：爸爸、妈妈、孩子或本人" />
          </div>
          <div class="form-field full">
            <label for="profileRelation">关系或备注</label>
            <input class="form-control" id="profileRelation" maxlength="40" value="${esc(relation)}" placeholder="例如：本人、家人、父亲" />
          </div>
        </div>
        <p class="form-hint" style="margin:13px 0 0">每位人员的分类、指标和体检记录彼此独立；新增人员后会自动切换为当前维护对象。</p>
        <div class="modal-footer">
          <button class="ghost-button" type="button" data-close-modal>取消</button>
          <button class="primary-button" type="submit">${existing ? "保存人员" : "新增人员"}</button>
        </div>
      </form>`;
    openModal({
      title: existing ? "编辑人员" : "新增人员",
      subtitle: existing ? "修改后会同步更新顶部人员标签。" : "为这位人员建立一份独立的健康档案。",
      body,
      size: "narrow",
    });
    document.getElementById("profileForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("profilePersonName").value.trim();
      const nextRelation = document.getElementById("profileRelation").value.trim();
      if (!name) {
        showToast("请填写人员名称。", "error");
        return;
      }
      if (state.profiles.some((profile) => profile.id !== existing?.id && normalizeName(profile.profile?.personName || profile.name) === normalizeName(name))) {
        showToast("已存在同名人员，请换一个名称。", "error");
        return;
      }
      if (existing) {
        const oldName = existing.profile?.personName || existing.name;
        existing.name = name;
        existing.profile = existing.profile || {};
        existing.profile.personName = name;
        if (!existing.profile.name || existing.profile.name === oldName || existing.profile.name === `${oldName}的健康档案`) {
          existing.profile.name = `${name}的健康档案`;
        }
        existing.profile.relation = nextRelation;
        if (existing.id === state.activeProfileId) state.profile = existing.profile;
      } else {
        syncActiveProfile();
        const entry = {
          id: uid("p"),
          name,
          profile: { name: `${name}的健康档案`, personName: name, relation: nextRelation },
          categories: [],
          metrics: [],
          exams: [],
          reports: [],
          reportComparisonMetricIds: [],
        };
        state.profiles.push(entry);
        state.activeProfileId = entry.id;
        state.profile = entry.profile;
        state.categories = entry.categories;
        state.metrics = entry.metrics;
        state.exams = entry.exams;
        state.reports = [];
        state.reportComparisonMetricIds = [];
        state.isDemo = false;
        ui.dashboardMetricId = "";
        ui.trendCategoryId = "";
        ui.trendMetricId = "";
        resetKeyDateFilter();
        ui.recordsSearch = "";
        ui.recordsStatus = "all";
        ui.expandedRecordId = null;
        ui.metricsSearch = "";
        ui.importRows = [];
        ui.importFileName = "";
      }
      state.isDemo = false;
      saveState();
      closeModal();
      showToast(existing ? "人员信息已更新" : `已新增人员：${name}`);
      render();
    });
  }

  function deleteProfile(profileId) {
    const profiles = state.profiles || [];
    const target = profiles.find((profile) => profile.id === profileId);
    if (!target) return;
    if (profiles.length <= 1) {
      showToast("至少需要保留一位人员。", "error");
      return;
    }
    const name = target.profile?.personName || target.name || "未命名";
    confirmAction({
      title: "删除这位人员？",
      message: `「${name}」的 ${target.categories.length} 个分类、${target.metrics.length} 项指标和 ${target.exams.length} 次体检将一并删除，且无法恢复。`,
      confirmLabel: "删除人员",
      onConfirm: () => {
        syncActiveProfile();
        const index = state.profiles.findIndex((profile) => profile.id === profileId);
        const wasActive = profileId === state.activeProfileId;
        state.profiles.splice(index, 1);
        if (wasActive) {
          const next = state.profiles[Math.min(index, state.profiles.length - 1)] || state.profiles[0];
          state.activeProfileId = next.id;
          state.profile = next.profile;
          state.categories = next.categories;
          state.metrics = next.metrics;
          state.exams = next.exams;
          state.reports = next.reports || [];
          state.reportComparisonMetricIds = next.reportComparisonMetricIds || [];
          state.isDemo = false;
          ui.dashboardMetricId = metricIdByName("体重") || state.metrics.find((metric) => metric.type === "number")?.id || "";
          ui.trendCategoryId = "";
          ui.trendMetricId = metricIdByName("体重") || state.metrics.find((metric) => metric.type === "number")?.id || "";
          resetKeyDateFilter();
          ui.recordsSearch = "";
          ui.recordsStatus = "all";
          ui.expandedRecordId = null;
          ui.metricsSearch = "";
          ui.importRows = [];
          ui.importFileName = "";
        }
        saveState();
        render();
        showToast(`已删除人员：${name}`);
      },
    });
  }

  function renderMetrics(root) {
    const personName = state.profile?.personName || state.profile?.name?.replace(/的健康档案$/, "") || "当前人员";
    const search = ui.metricsSearch.trim().toLowerCase();
    const visibleMetrics = state.metrics.filter((metric) => {
      if (!search) return true;
      const category = getCategory(metric.categoryId);
      return `${metric.name} ${metric.unit} ${metric.description} ${metric.normalText} ${category?.name || ""}`.toLowerCase().includes(search);
    });
    const blocks = state.categories.map((category) => {
      const metrics = visibleMetrics.filter((metric) => metric.categoryId === category.id);
      if (search && !metrics.length) return "";
      return renderCategoryBlock(category, metrics);
    }).join("");

    root.innerHTML = `
      <div class="section-heading settings-metrics-heading">
        <div><h2>分类与指标</h2><p>正在维护「${esc(personName)}」的分类、参考范围和指标；拖动指标左侧手柄可调整顺序。</p></div>
        <div class="inline-actions">
          <button class="secondary-button" type="button" id="addCategoryButton">${icon("folder")}新建分类</button>
          <button class="primary-button" type="button" id="addMetricButton">${icon("plus")}新建指标</button>
        </div>
      </div>
      <div class="filter-bar">
        <label class="search-field">
          ${icon("search")}
          <input id="metricSearchInput" type="search" value="${esc(ui.metricsSearch)}" placeholder="搜索指标名称、分类或单位…" />
        </label>
        <span class="preview-summary">${state.categories.length} 个分类 · ${state.metrics.length} 项指标</span>
      </div>
      <div class="metric-category-grid">
        ${blocks || `<div class="content-card"><div class="empty-state"><div class="empty-illustration">${icon("folder")}</div><h3>没有找到匹配的指标</h3><p>更换关键词，或新建一个属于你的指标。</p><button class="primary-button" type="button" id="emptyAddMetricButton">新建指标</button></div></div>`}
      </div>`;

    root.querySelector("#addCategoryButton")?.addEventListener("click", () => openCategoryModal());
    root.querySelector("#addMetricButton")?.addEventListener("click", () => openMetricModal());
    root.querySelector("#emptyAddMetricButton")?.addEventListener("click", () => openMetricModal());
    const searchInput = root.querySelector("#metricSearchInput");
    searchInput?.addEventListener("input", (event) => {
      ui.metricsSearch = event.target.value;
      render();
      const input = document.getElementById("metricSearchInput");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });
    root.querySelectorAll("[data-metric-action]").forEach((button) => {
      button.addEventListener("click", () => handleMetricAction(button.dataset.metricAction, button.dataset.id));
    });
    bindMetricSorting(root);
  }

  function renderCategoryBlock(category, metrics) {
    return `
      <section class="category-block ${category.hidden ? "is-hidden" : ""}" style="--cat-color:${esc(category.color)}">
        <header class="category-block-header">
          <div class="category-identity">
            <span class="category-symbol">${esc(category.symbol || category.name.slice(0, 1))}</span>
            <div>
              <strong>${esc(category.name)}${category.hidden ? `<span class="visibility-badge">已隐藏</span>` : ""}</strong>
              <span>${esc(category.description || `${metrics.length} 项指标`)} · ${metrics.length} 项${category.hidden ? " · 展示页不可见" : ""}</span>
            </div>
          </div>
          <div class="inline-actions">
            <button class="ghost-button" type="button" data-metric-action="add-in-category" data-id="${category.id}">${icon("plus")}添加指标</button>
            <button class="small-icon-button visibility-toggle ${category.hidden ? "is-off" : ""}" type="button" title="${category.hidden ? "显示分类" : "隐藏分类"}" aria-pressed="${!category.hidden}" data-metric-action="toggle-category-visibility" data-id="${category.id}">${icon(category.hidden ? "eyeOff" : "eye")}</button>
            <button class="small-icon-button" type="button" title="编辑分类" data-metric-action="edit-category" data-id="${category.id}">${icon("edit")}</button>
            <button class="small-icon-button danger" type="button" title="删除分类" data-metric-action="delete-category" data-id="${category.id}">${icon("trash")}</button>
          </div>
        </header>
        ${
          metrics.length
            ? `<div class="metric-list">${metrics.map((metric) => `
                <div class="metric-row ${metric.hidden ? "is-hidden" : ""}" data-metric-row data-metric-id="${esc(metric.id)}">
                  <div class="metric-main">
                    <button class="metric-drag-handle" type="button" title="拖动排序" aria-label="拖动 ${esc(metric.name)} 排序">${icon("drag")}</button>
                    <i class="metric-color" style="--metric-color:${esc(metric.color)}"></i>
                    <div>
                      <strong>${esc(metric.name)}${metric.isKey ? `<span class="metric-key-badge">${icon("starFilled")}关键</span>` : ""}${metric.hidden ? `<span class="visibility-badge">已隐藏</span>` : ""}</strong>
                      <span>${esc(metric.description || "暂无说明")}${metric.hidden ? " · 展示页不可见" : ""}</span>
                    </div>
                  </div>
                  <span class="metric-unit">${esc(metric.unit || "无单位")}</span>
                  <span class="metric-ref">${metric.type === "text" ? `期望：${esc(metric.normalText || "未设置")}` : `${getReferenceText(metric)} ${esc(metric.unit)}`}</span>
                  <span class="source-badge">${metric.type === "text" ? "文字结果" : "数值指标"}</span>
                  <div class="row-actions">
                    <button class="small-icon-button key-toggle ${metric.isKey ? "active" : ""}" type="button" title="${metric.isKey ? "取消关键指标" : "设为关键指标"}" aria-pressed="${Boolean(metric.isKey)}" data-metric-action="toggle-key" data-id="${metric.id}">${icon(metric.isKey ? "starFilled" : "star")}</button>
                    <button class="small-icon-button visibility-toggle ${metric.hidden ? "is-off" : ""}" type="button" title="${metric.hidden ? "显示指标" : "隐藏指标"}" aria-pressed="${!metric.hidden}" data-metric-action="toggle-metric-visibility" data-id="${metric.id}">${icon(metric.hidden ? "eyeOff" : "eye")}</button>
                    <button class="small-icon-button" type="button" title="编辑指标" data-metric-action="edit-metric" data-id="${metric.id}">${icon("edit")}</button>
                    <button class="small-icon-button danger" type="button" title="删除指标" data-metric-action="delete-metric" data-id="${metric.id}">${icon("trash")}</button>
                  </div>
                </div>`).join("")}</div>`
            : `<div class="empty-state" style="padding:30px 20px"><div class="empty-illustration" style="width:54px;height:54px;border-radius:17px">${icon("plus")}</div><h3>这个分类还没有指标</h3><p>添加你在这个分类下关心的检查项目。</p><button class="secondary-button" type="button" data-metric-action="add-in-category" data-id="${category.id}">添加指标</button></div>`
        }
      </section>`;
  }

  function handleMetricAction(action, id) {
    if (action === "add-in-category") openMetricModal(null, id);
    if (action === "edit-category") openCategoryModal(id);
    if (action === "delete-category") deleteCategory(id);
    if (action === "toggle-category-visibility") toggleCategoryVisibility(id);
    if (action === "edit-metric") openMetricModal(id);
    if (action === "delete-metric") deleteMetric(id);
    if (action === "toggle-key") toggleKeyMetric(id);
    if (action === "toggle-metric-visibility") toggleMetricVisibility(id);
  }

  function toggleKeyMetric(metricId) {
    const metric = getMetric(metricId);
    if (!metric) return;
    metric.isKey = !metric.isKey;
    state.isDemo = false;
    saveState();
    render();
    showToast(metric.isKey ? `已将「${metric.name}」设为关键指标` : `已取消「${metric.name}」的关键指标`);
  }

  function toggleMetricVisibility(metricId) {
    const metric = getMetric(metricId);
    if (!metric) return;
    metric.hidden = !metric.hidden;
    state.isDemo = false;
    saveState();
    render();
    showToast(metric.hidden ? `已隐藏指标「${metric.name}」` : `已显示指标「${metric.name}」`);
  }

  function toggleCategoryVisibility(categoryId) {
    const category = getCategory(categoryId);
    if (!category) return;
    category.hidden = !category.hidden;
    state.isDemo = false;
    saveState();
    render();
    showToast(category.hidden ? `已隐藏分类「${category.name}」` : `已显示分类「${category.name}」`);
  }

  function reorderMetric(draggedId, targetId) {
    if (!draggedId || !targetId || draggedId === targetId) return false;
    const dragged = getMetric(draggedId);
    const target = getMetric(targetId);
    if (!dragged || !target || dragged.categoryId !== target.categoryId) return false;
    const categoryId = dragged.categoryId;
    const ordered = state.metrics.filter((metric) => metric.categoryId === categoryId);
    const fromIndex = ordered.findIndex((metric) => metric.id === draggedId);
    const toIndex = ordered.findIndex((metric) => metric.id === targetId);
    if (fromIndex < 0 || toIndex < 0) return false;
    const [moved] = ordered.splice(fromIndex, 1);
    ordered.splice(toIndex, 0, moved);
    let cursor = 0;
    state.metrics = state.metrics.map((metric) => metric.categoryId === categoryId ? ordered[cursor++] : metric);
    state.isDemo = false;
    saveState();
    render();
    showToast("指标顺序已更新");
    return true;
  }

  function bindMetricSorting(root) {
    root.querySelectorAll(".metric-drag-handle").forEach((handle) => {
      handle.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        const row = handle.closest("[data-metric-row]");
        const list = handle.closest(".metric-list");
        if (!row || !list) return;
        event.preventDefault();
        const draggedId = row.dataset.metricId;
        let targetRow = null;
        try {
          handle.setPointerCapture(event.pointerId);
        } catch {}
        row.classList.add("dragging");
        document.body.classList.add("metric-sorting");

        const move = (moveEvent) => {
          const element = document.elementFromPoint?.(moveEvent.clientX, moveEvent.clientY);
          const next = element?.closest?.("[data-metric-row]");
          const valid = next && list.contains(next) && next !== row ? next : null;
          if (valid === targetRow) return;
          targetRow?.classList.remove("drag-over");
          targetRow = valid;
          targetRow?.classList.add("drag-over");
        };

        const finish = (endEvent) => {
          handle.removeEventListener("pointermove", move);
          handle.removeEventListener("pointerup", finish);
          handle.removeEventListener("pointercancel", finish);
          row.classList.remove("dragging");
          targetRow?.classList.remove("drag-over");
          document.body.classList.remove("metric-sorting");
          if (endEvent.type === "pointerup" && targetRow) reorderMetric(draggedId, targetRow.dataset.metricId);
        };

        handle.addEventListener("pointermove", move);
        handle.addEventListener("pointerup", finish);
        handle.addEventListener("pointercancel", finish);
      });
    });
  }

  function openCategoryModal(categoryId = null) {
    const existing = categoryId ? getCategory(categoryId) : null;
    const selectedColor = existing?.color || PALETTE[state.categories.length % PALETTE.length];
    const body = `
      <form id="categoryForm">
        <div class="form-grid">
          <div class="form-field">
            <label for="categoryName">分类名称 <em>*</em></label>
            <input class="form-control" id="categoryName" required maxlength="20" value="${esc(existing?.name || "")}" placeholder="例如：睡眠与恢复" />
          </div>
          <div class="form-field">
            <label for="categorySymbol">分类标记</label>
            <input class="form-control" id="categorySymbol" maxlength="2" value="${esc(existing?.symbol || "")}" placeholder="默认取名称首字" />
          </div>
          <div class="form-field full">
            <label for="categoryDescription">分类说明</label>
            <input class="form-control" id="categoryDescription" maxlength="60" value="${esc(existing?.description || "")}" placeholder="这类指标主要用于观察什么？" />
          </div>
          <div class="form-field full">
            <label>分类颜色</label>
            <input type="hidden" id="categoryColor" value="${esc(selectedColor)}" />
            <div class="color-options" id="categoryColorOptions">
              ${PALETTE.map((color) => `<button class="color-option ${color === selectedColor ? "selected" : ""}" type="button" style="background:${color}" data-color="${color}" aria-label="选择颜色 ${color}"></button>`).join("")}
            </div>
          </div>
          <div class="form-field full">
            <label class="check-field" for="categoryHidden">
              <input id="categoryHidden" type="checkbox" ${existing?.hidden ? "checked" : ""} />
              <span><strong>隐藏此分类</strong><small>隐藏后不在关键指标、趋势分析和全部指标页展示；分类下的数据和维护入口仍保留。</small></span>
            </label>
          </div>
        </div>
        <div class="modal-footer">
          <button class="ghost-button" type="button" data-close-modal>取消</button>
          <button class="primary-button" type="submit">${existing ? "保存分类" : "创建分类"}</button>
        </div>
      </form>`;
    openModal({
      title: existing ? "编辑指标分类" : "新建指标分类",
      subtitle: "分类会显示在总览、录入表单和趋势分析中。",
      body,
      size: "narrow",
    });
    bindColorOptions("categoryColorOptions", "categoryColor");
    document.getElementById("categoryForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("categoryName").value.trim();
      if (existing && state.categories.some((item) => item.id !== existing.id && normalizeName(item.name) === normalizeName(name))) {
        showToast("已存在同名分类，请换一个名称。", "error");
        return;
      }
      if (existing) {
        existing.name = name;
        existing.symbol = document.getElementById("categorySymbol").value.trim() || name.slice(0, 1);
        existing.description = document.getElementById("categoryDescription").value.trim();
        existing.color = document.getElementById("categoryColor").value;
        existing.hidden = document.getElementById("categoryHidden").checked;
      } else {
        state.categories.push({
          id: uid("c"),
          name,
          symbol: document.getElementById("categorySymbol").value.trim() || name.slice(0, 1),
          description: document.getElementById("categoryDescription").value.trim(),
          color: document.getElementById("categoryColor").value,
          hidden: document.getElementById("categoryHidden").checked,
        });
      }
      state.isDemo = false;
      saveState();
      closeModal();
      showToast(existing ? "分类已更新" : "新分类已创建");
      render();
    });
  }

  function openMetricModal(metricId = null, presetCategoryId = null) {
    const existing = metricId ? getMetric(metricId) : null;
    if (!state.categories.length) {
      showToast("请先创建一个指标分类。", "error");
      openCategoryModal();
      return;
    }
    const selectedCategory = existing?.categoryId || presetCategoryId || state.categories[0].id;
    const selectedColor = existing?.color || PALETTE[state.metrics.length % PALETTE.length];
    const type = existing?.type || "number";
    const body = `
      <form id="metricForm">
        <div class="form-grid">
          <div class="form-field">
            <label for="metricCategory">所属分类 <em>*</em></label>
            <select class="form-select" id="metricCategory">${state.categories.map((category) => `<option value="${category.id}" ${category.id === selectedCategory ? "selected" : ""}>${esc(category.name)}</option>`).join("")}</select>
          </div>
          <div class="form-field">
            <label for="metricName">指标名称 <em>*</em></label>
            <input class="form-control" id="metricName" required maxlength="30" value="${esc(existing?.name || "")}" placeholder="例如：静息心率" />
          </div>
          <div class="form-field">
            <label for="metricUnit">单位</label>
            <input class="form-control" id="metricUnit" maxlength="20" value="${esc(existing?.unit || "")}" placeholder="例如：次/分" />
          </div>
          <div class="form-field">
            <label for="metricType">结果类型</label>
            <select class="form-select" id="metricType">
              <option value="number" ${type === "number" ? "selected" : ""}>数值（适合趋势图）</option>
              <option value="text" ${type === "text" ? "selected" : ""}>文字/定性结果</option>
            </select>
          </div>
          <div class="form-field numeric-ref-field">
            <label for="metricRefMin">参考下限</label>
            <input class="form-control" id="metricRefMin" inputmode="decimal" value="${esc(existing?.refMin ?? "")}" placeholder="留空表示不限制" />
          </div>
          <div class="form-field numeric-ref-field">
            <label for="metricRefMax">参考上限</label>
            <input class="form-control" id="metricRefMax" inputmode="decimal" value="${esc(existing?.refMax ?? "")}" placeholder="留空表示不限制" />
          </div>
          <div class="form-field full">
            <label for="metricNormalText">正常文字结果</label>
            <input class="form-control" id="metricNormalText" maxlength="60" value="${esc(existing?.normalText || "")}" placeholder="数值指标可留空；文字结果可填：阴性、正常" />
            <span class="form-hint">文字指标用逗号、顿号或分号分隔多个可接受结果。</span>
          </div>
          <div class="form-field full">
            <label for="metricDescription">指标说明</label>
            <input class="form-control" id="metricDescription" maxlength="100" value="${esc(existing?.description || "")}" placeholder="测量方式、备注或需要留意的地方" />
          </div>
          <div class="form-field full">
            <label>趋势图颜色</label>
            <input type="hidden" id="metricColor" value="${esc(selectedColor)}" />
            <div class="color-options" id="metricColorOptions">
              ${PALETTE.map((color) => `<button class="color-option ${color === selectedColor ? "selected" : ""}" type="button" style="background:${color}" data-color="${color}" aria-label="选择颜色 ${color}"></button>`).join("")}
            </div>
          </div>
          <div class="form-field full">
            <label class="check-field" for="metricIsKey">
              <input id="metricIsKey" type="checkbox" ${existing?.isKey ? "checked" : ""} />
              <span><strong>设为关键指标</strong><small>关键指标会显示在顶部“关键指标”页的汇总表和趋势图中。</small></span>
            </label>
            <label class="check-field" for="metricHidden">
              <input id="metricHidden" type="checkbox" ${existing?.hidden ? "checked" : ""} />
              <span><strong>隐藏此指标</strong><small>隐藏后不在关键指标、趋势分析和全部指标页展示；记录数据仍保留。</small></span>
            </label>
          </div>
        </div>
        <div class="modal-footer">
          <button class="ghost-button" type="button" data-close-modal>取消</button>
          <button class="primary-button" type="submit">${existing ? "保存指标" : "创建指标"}</button>
        </div>
      </form>`;
    openModal({
      title: existing ? "编辑体检指标" : "新建体检指标",
      subtitle: "参考范围用于判断偏高、偏低以及绘制趋势图中的绿色区间。",
      body,
    });
    bindColorOptions("metricColorOptions", "metricColor");
    const typeSelect = document.getElementById("metricType");
    const syncRefFields = () => {
      const isText = typeSelect.value === "text";
      document.querySelectorAll(".numeric-ref-field").forEach((field) => {
        field.style.opacity = isText ? "0.45" : "1";
      });
    };
    typeSelect.addEventListener("change", syncRefFields);
    syncRefFields();
    document.getElementById("metricForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("metricName").value.trim();
      const formType = typeSelect.value;
      const refMin = numberOrNull(document.getElementById("metricRefMin").value);
      const refMax = numberOrNull(document.getElementById("metricRefMax").value);
      if (formType === "number" && refMin !== null && refMax !== null && refMin > refMax) {
        showToast("参考下限不能大于参考上限。", "error");
        return;
      }
      if (!existing && state.metrics.some((item) => normalizeName(item.name) === normalizeName(name))) {
        showToast("指标库中已有同名指标，请直接编辑原指标或换一个名称。", "error");
        return;
      }
      const data = {
        categoryId: document.getElementById("metricCategory").value,
        name,
        unit: document.getElementById("metricUnit").value.trim(),
        type: formType,
        refMin: formType === "number" ? refMin : null,
        refMax: formType === "number" ? refMax : null,
        normalText: document.getElementById("metricNormalText").value.trim(),
        description: document.getElementById("metricDescription").value.trim(),
        color: document.getElementById("metricColor").value,
        decimals: existing?.decimals ?? 1,
        isKey: document.getElementById("metricIsKey").checked,
        hidden: document.getElementById("metricHidden").checked,
      };
      if (existing) Object.assign(existing, data);
      else state.metrics.push({ id: uid("m"), ...data });
      state.isDemo = false;
      saveState();
      closeModal();
      showToast(existing ? "指标已更新" : "新指标已加入个人指标库");
      render();
    });
  }

  function bindColorOptions(containerId, inputId) {
    const container = document.getElementById(containerId);
    const input = document.getElementById(inputId);
    container?.querySelectorAll(".color-option").forEach((button) => {
      button.addEventListener("click", () => {
        container.querySelectorAll(".color-option").forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
        input.value = button.dataset.color;
      });
    });
  }

  function deleteCategory(categoryId) {
    const category = getCategory(categoryId);
    if (!category) return;
    const metrics = state.metrics.filter((metric) => metric.categoryId === categoryId);
    const message = metrics.length
      ? `「${category.name}」下有 ${metrics.length} 项指标。删除分类时也会移除这些指标及其在所有体检记录中的数值。`
      : `确定删除「${category.name}」分类吗？`;
    confirmAction({
      title: "删除这个分类？",
      message,
      confirmLabel: metrics.length ? `删除分类及 ${metrics.length} 项指标` : "删除分类",
      onConfirm: () => {
        const categoryIndex = state.categories.findIndex((item) => item.id === categoryId);
        const removedCategory = state.categories[categoryIndex];
        const removedMetrics = [];
        state.metrics.forEach((metric, index) => {
          if (metric.categoryId !== categoryId) return;
          const values = state.exams.map((exam) => {
            const entry = exam.values?.[metric.id];
            if (entry !== undefined) delete exam.values[metric.id];
            return entry !== undefined ? { examId: exam.id, entry } : null;
          }).filter(Boolean);
          removedMetrics.push({ metric, index, values });
        });
        state.categories.splice(categoryIndex, 1);
        const removedIds = new Set(removedMetrics.map((item) => item.metric.id));
        state.metrics = state.metrics.filter((metric) => !removedIds.has(metric.id));
        state.isDemo = false;
        saveState();
        showToast("分类已删除", "success", {
          label: "撤销",
          callback: () => {
            state.categories.splice(categoryIndex, 0, removedCategory);
            removedMetrics.forEach(({ metric, index, values }) => {
              state.metrics.splice(Math.min(index, state.metrics.length), 0, metric);
              values.forEach(({ examId, entry }) => {
                const exam = getExam(examId);
                if (exam) exam.values[metric.id] = entry;
              });
            });
            saveState();
            render();
          },
        });
        render();
      },
    });
  }

  function deleteMetric(metricId) {
    const metric = getMetric(metricId);
    if (!metric) return;
    const usedCount = state.exams.filter((exam) => exam.values?.[metricId] !== undefined).length;
    confirmAction({
      title: "删除这个指标？",
      message: usedCount
        ? `「${metric.name}」已出现在 ${usedCount} 次体检中。删除后会同时移除这些记录中的该项数值。`
        : `确定删除「${metric.name}」指标吗？`,
      confirmLabel: "删除指标",
      onConfirm: () => {
        const metricIndex = state.metrics.findIndex((item) => item.id === metricId);
        const removedMetric = state.metrics[metricIndex];
        const removedValues = [];
        state.exams.forEach((exam) => {
          if (exam.values?.[metricId] !== undefined) {
            removedValues.push({ examId: exam.id, entry: exam.values[metricId] });
            delete exam.values[metricId];
          }
        });
        state.metrics.splice(metricIndex, 1);
        state.isDemo = false;
        saveState();
        showToast("指标已删除", "success", {
          label: "撤销",
          callback: () => {
            state.metrics.splice(Math.min(metricIndex, state.metrics.length), 0, removedMetric);
            removedValues.forEach(({ examId, entry }) => {
              const exam = getExam(examId);
              if (exam) exam.values[metricId] = entry;
            });
            saveState();
            render();
          },
        });
        render();
      },
    });
  }

  function latestTextMetricResult(metricId) {
    for (const exam of sortedExamsDescending()) {
      const value = exam.values?.[metricId]?.value;
      if (value !== undefined && value !== null && String(value).trim() !== "") {
        return { value, date: exam.date, title: exam.title };
      }
    }
    return null;
  }

  function renderKeyMetrics(root) {
    const keyMetrics = state.metrics.filter((metric) => metric.isKey && isMetricVisible(metric));
    const openSettings = () => navigate("settings");
    const reportOwner = (state.reports || []).length
      ? currentProfileEntry()
      : (state.profiles || []).find((profile) => (profile.reports || []).length);
    const archivedReports = [...(reportOwner?.reports || [])].sort((a, b) => b.date.localeCompare(a.date));
    const reportOwnerName = reportOwner?.profile?.personName || reportOwner?.name || "";
    const reportShortcut = archivedReports.length
      ? `<a class="report-shortcut-card" href="./medical-reports.html?profile=${encodeURIComponent(reportOwner.id)}#reportArchive">
          <span class="report-shortcut-icon">${icon("folder")}</span>
          <span><strong>${esc(reportOwnerName)} · ${archivedReports.length} 份年度体检报告</strong><small>${esc(formatDisplayDate(archivedReports[0].date))} 最新 · 查看原报告与历年对比</small></span>
          <span class="report-shortcut-arrow">前往报告档案 →</span>
        </a>`
      : "";

    if (!keyMetrics.length) {
      root.innerHTML = `
        <div class="section-heading key-metrics-heading">
          <h2>关键指标</h2>
          <p>集中查看重点指标的数据和长期趋势。</p>
        </div>
        ${reportShortcut}
        <section class="content-card key-metrics-empty">
          <div class="empty-state">
            <div class="empty-illustration">${icon("star")}</div>
            <h3>还没有关键指标</h3>
            <p>在“系统设置 → 分类与指标”中点击星标，或将指标编辑为关键指标后，这里会展示汇总表和趋势图。</p>
            <button class="primary-button" type="button" id="emptyManageKeyMetrics">${icon("edit")}去设置关键指标</button>
          </div>
        </section>`;
      root.querySelector("#emptyManageKeyMetrics")?.addEventListener("click", openSettings);
      return;
    }

    const details = keyMetrics.map((metric) => {
      const category = getCategory(metric.categoryId);
      const points = metric.type === "number" ? metricValues(metric.id) : [];
      const latest = metric.type === "number" ? points.at(-1) || null : latestTextMetricResult(metric.id);
      const status = latest ? getStatus(metric, latest.value) : { code: "missing", label: "未记录" };
      return { metric, category, points, latest, status };
    });

    const examRows = sortedExamsDescending();
    const allAvailableDates = [...new Set(sortedExamsAscending().map((exam) => exam.date))].sort();
    const selectedDateSet = new Set(ui.keySelectedDates);
    const filteredAvailableDates = allAvailableDates.filter((date) => {
      if (ui.keyDateMode === "range") {
        return (!ui.keyRangeStart || date >= ui.keyRangeStart) && (!ui.keyRangeEnd || date <= ui.keyRangeEnd);
      }
      if (ui.keyDateMode === "dates") return selectedDateSet.has(date);
      return true;
    });
    const chronologicalDates = [...filteredAvailableDates].sort();
    const dates = ui.keyDateOrder === "asc" ? chronologicalDates : [...chronologicalDates].reverse();
    const dateIndex = new Map(allAvailableDates.map((date, index) => [date, index + 1]));
    const filteredDateSet = new Set(filteredAvailableDates);
    const examByDate = new Map(examRows.map((exam) => [exam.date, exam]));

    const matrixRows = details.map(({ metric, category }) => {
      const hasChart = metric.type === "number";
      const color = metric.color || category?.color || "var(--primary)";
      return `<tr>
        <th class="key-matrix-metric-cell" scope="row">
          <div class="key-matrix-metric">
            <i style="--metric-color:${esc(color)}"></i>
            <div>
              ${hasChart
                ? `<button class="key-matrix-name-button" type="button" data-key-jump="${esc(metric.id)}" title="查看 ${esc(metric.name)} 趋势图">${esc(metric.name)}</button>`
                : `<strong>${esc(metric.name)}</strong>`}
              <span>${esc(category?.name || "未分类")}${metric.unit ? ` · ${esc(metric.unit)}` : ""}</span>
            </div>
          </div>
        </th>
        ${dates.map((date) => {
          const raw = examByDate.get(date)?.values?.[metric.id]?.value;
          const status = getStatus(metric, raw);
          const hasValue = status.code !== "missing";
          const title = `${formatDisplayDate(date)} · ${metric.name}：${hasValue ? `${formatValue(metric, raw)} ${metric.unit || ""}` : "未记录"} · ${status.label}`;
          return `<td class="key-matrix-cell">
            <span class="key-cell-value status-${status.code}" title="${esc(title)}">
              <strong>${hasValue ? esc(formatValue(metric, raw)) : "—"}</strong>
              <small>${hasValue ? esc(status.label) : "未记录"}</small>
            </span>
          </td>`;
        }).join("")}
      </tr>`;
    }).join("");

    const numericDetails = details.filter(({ metric }) => metric.type === "number");
    const firstAvailableDate = allAvailableDates[0] || "";
    const lastAvailableDate = allAvailableDates.at(-1) || "";
    const charts = numericDetails.map(({ metric, category, points }, index) => {
      const visiblePoints = points.filter((point) => filteredDateSet.has(point.date));
      const latestVisible = visiblePoints.at(-1) || null;
      const latestStatus = latestVisible ? getStatus(metric, latestVisible.value) : { code: "missing", label: "未记录" };
      return `
        <article class="content-card key-trend-card" id="key-chart-${esc(metric.id)}" style="--metric-color:${esc(metric.color || category?.color || "var(--primary)")}">
          <header class="key-trend-card-head">
            <div>
              <span class="eyebrow">${String(index + 1).padStart(2, "0")} · ${esc(category?.name || "未分类")}</span>
              <h3>${esc(metric.name)}趋势</h3>
            </div>
            <div class="key-trend-latest">
              <strong>${latestVisible ? `${formatValue(metric, latestVisible.value)} <small>${esc(metric.unit || "")}</small>` : "—"}</strong>
              <span class="status-badge status-${latestStatus.code}">${esc(latestStatus.label)}</span>
            </div>
          </header>
          <div class="key-trend-chart">${lineChartSvg(visiblePoints, metric, { height: 240, unique: `key-${metric.id}`, showAverage: true })}</div>
          <footer class="key-trend-foot">${visiblePoints.length} 次有效记录 · 参考区间 ${getReferenceText(metric)} ${esc(metric.unit || "")}</footer>
        </article>`;
    }).join("");

    root.innerHTML = `
      <div class="section-heading key-metrics-heading">
        <h2>关键指标</h2>
        <p>集中查看重点指标在所有体检日期中的数据与长期趋势。</p>
        <div class="key-heading-actions">
          <span class="count-badge">${keyMetrics.length} 项关键指标</span>
          <button class="secondary-button compact" type="button" id="manageKeyMetricsButton">${icon("edit")}管理关键指标</button>
        </div>
      </div>
      ${reportShortcut}

      <section class="date-filter-card" aria-label="关键指标日期筛选">
        <div class="date-filter-head">
          <div class="date-filter-copy">
            <span class="date-filter-eyebrow">日期筛选</span>
            <strong>当前显示 ${dates.length} / ${allAvailableDates.length} 次体检</strong>
          </div>
          <div class="segmented-control date-filter-modes" role="group" aria-label="日期筛选方式">
            <button type="button" data-key-date-mode="all" class="${ui.keyDateMode === "all" ? "active" : ""}">全部日期</button>
            <button type="button" data-key-date-mode="range" class="${ui.keyDateMode === "range" ? "active" : ""}">日期区间</button>
            <button type="button" data-key-date-mode="dates" class="${ui.keyDateMode === "dates" ? "active" : ""}">指定日期</button>
          </div>
        </div>
        ${ui.keyDateMode === "range"
          ? `<div class="date-range-fields">
              <label><span>开始日期</span><input type="date" id="keyRangeStart" min="${esc(firstAvailableDate)}" max="${esc(lastAvailableDate)}" value="${esc(ui.keyRangeStart || firstAvailableDate)}" /></label>
              <span class="date-range-sep">至</span>
              <label><span>结束日期</span><input type="date" id="keyRangeEnd" min="${esc(firstAvailableDate)}" max="${esc(lastAvailableDate)}" value="${esc(ui.keyRangeEnd || lastAvailableDate)}" /></label>
              <span class="date-filter-count">命中 <strong>${dates.length}</strong> 次体检</span>
              <button class="ghost-button date-filter-reset" type="button" id="keyDateReset">重置</button>
            </div>`
          : ""}
        ${ui.keyDateMode === "dates"
          ? `<div class="date-chips-wrap">
              <div class="date-chips-head">
                <span>点击日期可选择或取消，已选 <strong>${dates.length}</strong> 个</span>
                <div class="inline-actions">
                  <button class="ghost-button" type="button" id="keyDateSelectAll">全选</button>
                  <button class="ghost-button" type="button" id="keyDateClear">清空</button>
                  <button class="ghost-button" type="button" id="keyDateReset">重置</button>
                </div>
              </div>
              <div class="date-chip-list">
                ${allAvailableDates.map((date) => `
                  <button class="date-chip ${selectedDateSet.has(date) ? "active" : ""}" type="button" data-key-date-chip="${esc(date)}" aria-pressed="${selectedDateSet.has(date)}">
                    <i></i><span><strong>${esc(formatShortDate(date))}</strong><small>${esc(date)}</small></span>
                  </button>`).join("")}
              </div>
            </div>`
          : ""}
        ${ui.keyDateMode === "all"
          ? `<div class="date-filter-note">${allAvailableDates.length ? `已显示该人员全部 ${allAvailableDates.length} 次体检日期，可切换为日期区间或指定日期。` : "当前人员还没有可筛选的体检日期。"}</div>`
          : ""}
      </section>

      <section class="content-card key-metrics-table-card">
        <div class="key-matrix-toolbar">
          <div>
            <h3>全日期关键指标</h3>
            <p>行是关键指标，列是全部体检日期；点击数值型指标名称可定位趋势图。</p>
          </div>
          <div class="segmented-control" aria-label="关键指标日期排序">
            <button type="button" data-key-date-order="desc" class="${ui.keyDateOrder === "desc" ? "active" : ""}">从新到旧</button>
            <button type="button" data-key-date-order="asc" class="${ui.keyDateOrder === "asc" ? "active" : ""}">从旧到新</button>
          </div>
        </div>
        ${dates.length
          ? `<div class="key-matrix-scroll">
              <table class="key-metrics-table key-date-matrix" style="min-width:${Math.max(760, 260 + dates.length * 118)}px">
                <thead>
                  <tr>
                    <th class="key-matrix-corner" scope="col">关键指标</th>
                    ${dates.map((date) => `<th class="key-matrix-date" scope="col"><strong>${esc(date)}</strong><span>第 ${dateIndex.get(date)} 次</span></th>`).join("")}
                  </tr>
                </thead>
                <tbody>${matrixRows}</tbody>
              </table>
            </div>`
          : allAvailableDates.length
            ? `<div class="key-matrix-empty"><div class="empty-illustration">${icon("calendar")}</div><h3>当前日期筛选没有匹配日期</h3><p>请调整日期区间，或重新选择要显示的体检日期。</p></div>`
            : `<div class="key-matrix-empty"><div class="empty-illustration">${icon("calendar")}</div><h3>还没有关键指标记录</h3><p>在“数据维护”中新增体检或导入资料后，这里会按全部日期显示关键指标。</p></div>`}
      </section>

      <section class="key-trends-section">
        <div class="key-trends-heading">
          <div><h3>关键指标趋势</h3><p>每张卡片展示该指标的全部历史记录；虚线为平均值，红色圆点表示异常结果。</p></div>
        </div>
        ${numericDetails.length
          ? `<div class="key-trend-grid">${charts}</div>`
          : `<div class="content-card"><div class="empty-state"><div class="empty-illustration">${icon("chart")}</div><h3>暂无趋势图</h3><p>当前关键指标都是文字结果，添加数值型关键指标后会在这里显示趋势图。</p></div></div>`}
      </section>`;

    root.querySelectorAll("[data-key-date-mode]").forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.keyDateMode;
        ui.keyDateMode = ["all", "range", "dates"].includes(mode) ? mode : "all";
        if (ui.keyDateMode === "range") {
          if (!ui.keyRangeStart) ui.keyRangeStart = allAvailableDates[0] || "";
          if (!ui.keyRangeEnd) ui.keyRangeEnd = allAvailableDates.at(-1) || "";
        }
        if (ui.keyDateMode === "dates" && ui.keySelectedDates.length === 0) {
          ui.keySelectedDates = [...allAvailableDates];
        }
        render();
      });
    });
    const syncKeyRange = () => {
      let start = document.getElementById("keyRangeStart")?.value || "";
      let end = document.getElementById("keyRangeEnd")?.value || "";
      if (start && end && start > end) [start, end] = [end, start];
      ui.keyRangeStart = start || allAvailableDates[0] || "";
      ui.keyRangeEnd = end || allAvailableDates.at(-1) || "";
      render();
    };
    root.querySelector("#keyRangeStart")?.addEventListener("change", syncKeyRange);
    root.querySelector("#keyRangeEnd")?.addEventListener("change", syncKeyRange);
    root.querySelector("#keyDateReset")?.addEventListener("click", () => {
      resetKeyDateFilter();
      render();
    });
    root.querySelectorAll("[data-key-date-chip]").forEach((button) => {
      button.addEventListener("click", () => {
        const selected = new Set(ui.keySelectedDates);
        const date = button.dataset.keyDateChip;
        if (selected.has(date)) selected.delete(date);
        else selected.add(date);
        ui.keySelectedDates = allAvailableDates.filter((item) => selected.has(item));
        render();
      });
    });
    root.querySelector("#keyDateSelectAll")?.addEventListener("click", () => {
      ui.keySelectedDates = [...allAvailableDates];
      render();
    });
    root.querySelector("#keyDateClear")?.addEventListener("click", () => {
      ui.keySelectedDates = [];
      render();
    });
    root.querySelector("#manageKeyMetricsButton")?.addEventListener("click", openSettings);
    root.querySelectorAll("[data-key-date-order]").forEach((button) => {
      button.addEventListener("click", () => {
        ui.keyDateOrder = button.dataset.keyDateOrder === "asc" ? "asc" : "desc";
        render();
      });
    });
    root.querySelectorAll("[data-key-jump]").forEach((button) => {
      const jump = () => {
        const card = document.getElementById(`key-chart-${button.dataset.keyJump}`);
        if (!card) return;
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.remove("key-chart-flash");
        void card.offsetWidth;
        card.classList.add("key-chart-flash");
      };
      button.addEventListener("click", jump);
    });
    bindChartTooltips(root);
  }

  function renderTrends(root) {
    const numericMetrics = visibleMetrics().filter((metric) => metric.type === "number");
    if (!numericMetrics.length) {
      root.innerHTML = `<div class="content-card"><div class="empty-state"><div class="empty-illustration">${icon("chart")}</div><h3>还没有数值指标</h3><p>创建数值类型的指标并记录体检结果后，就能查看长期趋势和变化。</p><button class="primary-button" type="button" id="trendsAddMetric">新建数值指标</button></div></div>`;
      document.getElementById("trendsAddMetric")?.addEventListener("click", () => openMetricModal());
      return;
    }

    const trendCategories = state.categories
      .filter(isCategoryVisible)
      .map((category) => ({
        ...category,
        metrics: numericMetrics.filter((metric) => metric.categoryId === category.id),
      }))
      .filter((category) => category.metrics.length);

    let selectedMetric = getMetric(ui.trendMetricId)?.type === "number" ? getMetric(ui.trendMetricId) : null;
    let activeCategory = trendCategories.find((category) => category.id === ui.trendCategoryId)
      || trendCategories.find((category) => category.id === selectedMetric?.categoryId)
      || trendCategories[0];

    if (!activeCategory) {
      root.innerHTML = `<div class="content-card"><div class="empty-state"><div class="empty-illustration">${icon("chart")}</div><h3>还没有可分析的指标分类</h3><p>先为数值指标设置分类，再回来查看趋势。</p></div></div>`;
      return;
    }

    if (!selectedMetric || selectedMetric.categoryId !== activeCategory.id) {
      selectedMetric = activeCategory.metrics.find((metric) => metric.name === "体重") || activeCategory.metrics[0];
    }
    ui.trendCategoryId = activeCategory.id;
    ui.trendMetricId = selectedMetric.id;

    let allPoints = metricValues(selectedMetric.id);
    const latestAnyDate = sortedExamsDescending()[0]?.date;
    if (ui.trendRange === "1y" && latestAnyDate) {
      const cutoff = new Date(`${latestAnyDate}T00:00:00`);
      cutoff.setFullYear(cutoff.getFullYear() - 1);
      const cutoffIso = localDateISO(cutoff);
      allPoints = allPoints.filter((point) => point.date >= cutoffIso);
    } else if (ui.trendRange === "5") {
      allPoints = allPoints.slice(-5);
    }
    const latestPoint = allPoints.at(-1);
    const previousPoint = allPoints.at(-2);
    const delta = latestPoint && previousPoint ? latestPoint.value - previousPoint.value : null;
    const avg = allPoints.length ? allPoints.reduce((sum, point) => sum + point.value, 0) / allPoints.length : null;
    const categoryMetrics = activeCategory.metrics.map((metric) => {
      const points = metricValues(metric.id);
      return { metric, latest: points.at(-1) || null, count: points.length };
    });
    const abnormalCount = allPoints.filter((point) => ["high", "low", "abnormal"].includes(point.status?.code)).length;

    root.innerHTML = `
      <div class="section-heading trend-heading">
        <h2>趋势分析</h2>
        <p>选择分类和指标，查看长期趋势。</p>
      </div>

      <nav class="trend-category-tabs" aria-label="指标分类">
        ${trendCategories.map((category) => `
          <button class="trend-category-tab ${category.id === activeCategory.id ? "active" : ""}" type="button" data-trend-category="${esc(category.id)}" style="--cat-color:${esc(category.color || "var(--primary)")}">
            <i></i>
            <span>${esc(category.name)}</span>
            <b>${category.metrics.length}</b>
          </button>`).join("")}
      </nav>

      <div class="trend-workspace">
        <aside class="content-card trend-metric-panel" aria-label="${esc(activeCategory.name)}指标">
          <div class="trend-panel-head">
            <div><span class="eyebrow">当前分类</span><h3>${esc(activeCategory.name)}</h3></div>
            <span class="count-badge">${categoryMetrics.length} 项</span>
          </div>
          <div class="trend-metric-list">
            <div class="trend-metric-columns" aria-hidden="true">
              <span></span><span>指标</span><span>数值</span><span class="column-spacer"></span><span>状态</span>
            </div>
            ${categoryMetrics.map(({ metric, latest, count }) => {
              const status = latest ? getStatus(metric, latest.value) : null;
              const statusCode = status?.code || "missing";
              return `<button class="trend-metric-item ${metric.id === selectedMetric.id ? "active" : ""}" type="button" data-trend-metric="${esc(metric.id)}" style="--metric-color:${esc(metric.color || activeCategory.color || "var(--primary)")}">
                <i class="trend-metric-marker"></i>
                <span class="trend-metric-name">
                  <strong>${esc(metric.name)}</strong>
                </span>
                <span class="trend-metric-value">
                  <strong>${latest ? formatValue(metric, latest.value) : "—"}</strong>
                  ${latest && metric.unit ? `<small>${esc(metric.unit)}</small>` : ""}
                </span>
                <span class="status-badge status-${statusCode}">${esc(status?.label || "未记录")}</span>
              </button>`;
            }).join("")}
          </div>
        </aside>

        <section class="content-card trend-chart-card">
          <div class="card-header trend-chart-header">
            <div>
              <span class="eyebrow">${esc(activeCategory.name)}</span>
              <h3>${esc(selectedMetric.name)}趋势</h3>
              <p>${allPoints.length} 次有效记录 · 浅绿色带为参考区间 ${getReferenceText(selectedMetric)} ${esc(selectedMetric.unit)}${abnormalCount ? ` · <strong class="abnormal-point-note"><i></i>${abnormalCount} 次异常</strong>` : ""}</p>
            </div>
            <div class="segmented-control" aria-label="趋势范围">
              <button type="button" data-trend-range="all" class="${ui.trendRange === "all" ? "active" : ""}">全部</button>
              <button type="button" data-trend-range="1y" class="${ui.trendRange === "1y" ? "active" : ""}">近一年</button>
              <button type="button" data-trend-range="5" class="${ui.trendRange === "5" ? "active" : ""}">近五次</button>
            </div>
          </div>
          <div class="chart-wrap">${lineChartSvg(allPoints, selectedMetric, { height: 360, unique: "trend", showAverage: true })}</div>
          <div class="chart-legend trend-chart-legend">
            <span><i class="avg"></i>平均值 ${avg === null ? "—" : `${formatNumber(avg, 2)} ${esc(selectedMetric.unit)}`}</span>
            <span><i class="ref"></i>参考区间</span>
            <span><i class="danger"></i>红色圆点表示异常结果</span>
          </div>
          <div class="trend-stats">
            <div class="trend-stat"><span>最新结果</span><strong>${latestPoint ? `${formatValue(selectedMetric, latestPoint.value)} <small>${esc(selectedMetric.unit)}</small>` : "—"}</strong><span>${latestPoint ? formatDisplayDate(latestPoint.date) : "暂无记录"}</span></div>
            <div class="trend-stat"><span>较上次变化</span><strong class="${delta !== null && delta < 0 ? "positive-text" : ""}">${delta === null ? "—" : `${delta > 0 ? "+" : ""}${formatNumber(delta, 2)} <small>${esc(selectedMetric.unit)}</small>`}</strong><span>${delta === null ? "需要至少两次记录" : previousPoint ? `上次为 ${formatNumber(previousPoint.value, 2)}` : ""}</span></div>
            <div class="trend-stat"><span>区间平均</span><strong>${avg === null ? "—" : `${formatNumber(avg, 2)} <small>${esc(selectedMetric.unit)}</small>`}</strong><span>当前所选的 ${allPoints.length} 次记录</span></div>
          </div>
        </section>
      </div>
      `;

    root.querySelectorAll("[data-trend-category]").forEach((button) => {
      button.addEventListener("click", () => {
        const category = trendCategories.find((item) => item.id === button.dataset.trendCategory);
        if (!category) return;
        ui.trendCategoryId = category.id;
        const nextMetric = category.metrics.find((metric) => metric.id === ui.trendMetricId)
          || category.metrics.find((metric) => metric.name === "体重")
          || category.metrics[0];
        ui.trendMetricId = nextMetric.id;
        render();
      });
    });
    root.querySelectorAll("[data-trend-metric]").forEach((button) => {
      button.addEventListener("click", () => {
        ui.trendMetricId = button.dataset.trendMetric;
        render();
      });
    });
    root.querySelectorAll("[data-trend-range]").forEach((button) => {
      button.addEventListener("click", () => {
        ui.trendRange = button.dataset.trendRange;
        render();
      });
    });
    bindChartTooltips(root);
  }

  function buildRadarData(exam) {
    return state.categories.map((category) => {
      const metrics = state.metrics.filter((metric) => metric.categoryId === category.id);
      const scores = [];
      metrics.forEach((metric) => {
        const value = exam.values?.[metric.id]?.value;
        if (value === undefined || value === null || String(value).trim() === "") return;
        const status = getStatus(metric, value);
        if (status.code === "normal") scores.push(100);
        else if (status.code === "neutral") scores.push(90);
        else {
          const severity = statusSeverity(metric, value);
          scores.push(Math.max(48, 92 - severity * 1.25));
        }
      });
      if (!scores.length) return null;
      const score = Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length);
      return { label: category.name, color: category.color, score };
    }).filter(Boolean);
  }

  function radarSvg(data) {
    const size = 320;
    const center = size / 2;
    const radius = 78;
    const count = data.length;
    const point = (index, ratio) => {
      const angle = -Math.PI / 2 + (index / count) * Math.PI * 2;
      return [center + Math.cos(angle) * radius * ratio, center + Math.sin(angle) * radius * ratio];
    };
    const rings = [0.25, 0.5, 0.75, 1].map((ratio) => {
      const points = data.map((_, index) => point(index, ratio).map((value) => value.toFixed(1)).join(",")).join(" ");
      return `<polygon class="radar-grid" points="${points}"></polygon>`;
    }).join("");
    const axes = data.map((_, index) => {
      const [x, y] = point(index, 1);
      return `<line class="radar-axis" x1="${center}" y1="${center}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"></line>`;
    }).join("");
    const scorePoints = data.map((item, index) => point(index, Math.max(0.12, item.score / 100)));
    const polygon = scorePoints.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    const dots = scorePoints.map(([x, y]) => `<circle class="radar-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"></circle>`).join("");
    const labels = data.map((item, index) => {
      const [x, y] = point(index, 1.3);
      const anchor = Math.abs(x - center) < 12 ? "middle" : x > center ? "start" : "end";
      return `<text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="${anchor}">${esc(item.label)} ${item.score}</text>`;
    }).join("");
    return `<svg class="radar-svg" viewBox="-34 -18 ${size + 68} ${size + 38}" role="img" aria-label="分类状态雷达图">${rings}${axes}<polygon class="radar-area" points="${polygon}"></polygon>${dots}${labels}</svg>`;
  }

  function buildTrendInsights() {
    const exams = sortedExamsAscending();
    const latest = exams.at(-1);
    const previous = exams.at(-2);
    if (!latest || !previous) return [];
    const items = [];
    state.metrics.forEach((metric) => {
      if (metric.type !== "number") return;
      const latestRaw = latest.values?.[metric.id]?.value;
      const previousRaw = previous.values?.[metric.id]?.value;
      const latestValue = toNumber(latestRaw);
      const previousValue = toNumber(previousRaw);
      if (latestValue === null || previousValue === null) return;
      const delta = latestValue - previousValue;
      const latestStatus = getStatus(metric, latestValue);
      const previousStatus = getStatus(metric, previousValue);
      const prevSeverity = statusSeverity(metric, previousValue);
      const nextSeverity = statusSeverity(metric, latestValue);
      let direction = "same";
      if (nextSeverity + 0.5 < prevSeverity) direction = "better";
      if (nextSeverity > prevSeverity + 0.5) direction = "worse";
      items.push({
        metric,
        latest: { date: latest.date, value: latestValue, status: latestStatus },
        previous: { date: previous.date, value: previousValue, status: previousStatus },
        delta,
        relative: previousValue ? Math.abs(delta / previousValue) : Math.abs(delta),
        direction,
      });
    });
    return items.sort((a, b) => {
      const attentionOrder = { worse: 2, better: 1, same: 0 };
      return attentionOrder[b.direction] - attentionOrder[a.direction] || b.relative - a.relative;
    }).slice(0, 6);
  }

  function renderThemes(root) {
    root.innerHTML = `
      <div class="section-heading">
        <div><h2>外观风格</h2><p>十种风格使用同一份档案和全部功能，切换后会记住你的选择。</p></div>
        <span class="count-badge">当前：${esc(THEMES.find((theme) => theme.id === state.theme)?.name || THEMES[0].name)}</span>
      </div>
      <section class="theme-grid" aria-label="界面风格">
        ${THEMES.map((theme) => `
          <button class="theme-card ${theme.id === state.theme ? "active" : ""}" type="button" data-theme-id="${theme.id}">
            <div class="theme-preview" style="background:${theme.bg}">
              <div class="theme-preview-top" style="background:${theme.sidebar};border-color:${theme.line}">
                <span class="theme-preview-logo" style="background:${theme.primary}"></span>
                <span class="theme-preview-navline active" style="background:${theme.primary}"></span>
                <span class="theme-preview-navline" style="background:${theme.ink}"></span>
                <span class="theme-preview-navline" style="background:${theme.ink}"></span>
                <span class="theme-preview-navline" style="background:${theme.ink}"></span>
                <span class="theme-preview-person" style="background:${theme.primary}"></span>
              </div>
              <div class="theme-preview-content">
                <div class="theme-preview-heading" style="background:${theme.ink}"></div>
                <div class="theme-preview-hero" style="background:${theme.hero};border-radius:${theme.radius}"></div>
                <div class="theme-preview-cards">
                  <span style="background:${theme.surface};border:1px solid ${theme.line};border-radius:${theme.radius}"></span>
                  <span style="background:${theme.surface};border:1px solid ${theme.line};border-radius:${theme.radius}"></span>
                </div>
              </div>
            </div>
            <div class="theme-card-copy" style="background:${theme.surface};color:${theme.ink};border-color:${theme.line}">
              <div><strong>${esc(theme.name)}</strong><span>${esc(theme.subtitle)}</span></div>
              <span class="theme-check">${icon("check")}</span>
            </div>
          </button>`).join("")}
      </section>`;

    root.querySelectorAll("[data-theme-id]").forEach((button) => {
      button.addEventListener("click", () => {
        const selected = THEMES.find((theme) => theme.id === button.dataset.themeId);
        if (!selected) return;
        applyTheme(selected.id);
        saveState();
        render();
        showToast(`已切换到「${selected.name}」`);
      });
    });
  }

  function exportJsonBackup() {
    syncActiveProfile();
    const payload = JSON.stringify({ app: "家庭健康看板", exportedAt: new Date().toISOString(), data: state }, null, 2);
    downloadBlob(new Blob([payload], { type: "application/json;charset=utf-8" }), `家庭健康看板-完整备份-${localDateISO(new Date())}.json`);
    showToast("完整备份已导出");
  }

  async function restoreJsonBackup(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const incoming = parsed?.data || parsed;
      if (!incoming || !Array.isArray(incoming.categories) || !Array.isArray(incoming.metrics) || !Array.isArray(incoming.exams)) {
        throw new Error("文件内容不是家庭健康看板的有效备份");
      }
      confirmAction({
        title: "用备份替换当前档案？",
        message: `备份中包含 ${incoming.exams.length} 次体检和 ${incoming.metrics.length} 项指标，恢复后会替换当前全部本地数据。`,
        confirmLabel: "恢复这份备份",
        onConfirm: () => {
          state = normalizeState(incoming);
          state.isDemo = false;
          applyTheme(state.theme);
          saveState();
          ui.expandedRecordId = null;
          showToast("备份已恢复");
          render();
        },
      });
    } catch (error) {
      showToast(error.message || "备份文件无法读取。", "error");
    }
  }

  function clearAllExams() {
    if (!state.exams.length) {
      showToast("当前没有体检记录");
      return;
    }
    confirmAction({
      title: "清空全部体检记录？",
      message: `将移除 ${state.exams.length} 次体检及其中的全部指标数值。分类和指标库会继续保留。`,
      confirmLabel: "清空体检记录",
      onConfirm: () => {
        const removed = state.exams;
        const removedReports = state.reports || [];
        state.exams = [];
        state.reports = [];
        state.isDemo = false;
        saveState();
        showToast("体检记录已清空", "success", {
          label: "撤销",
          callback: () => {
            state.exams = removed;
            state.reports = removedReports;
            saveState();
            render();
          },
        });
        render();
      },
    });
  }

  function restoreDemoData() {
    confirmAction({
      title: "恢复演示档案？",
      message: "这会用 7 次演示体检和默认指标库替换当前本地档案。若想保留现有记录，请先导出完整备份。",
      confirmLabel: "恢复演示数据",
      onConfirm: () => {
        const theme = state.theme;
        state = seedState();
        state.theme = theme;
        state.isDemo = true;
        applyTheme(theme);
        saveState();
        ui.expandedRecordId = null;
        showToast("演示档案已恢复");
        render();
      },
    });
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function openProfileModal() {
    syncActiveProfile();
    const profiles = state.profiles || [];
    const body = `
      <div class="profile-choice-grid">
        ${profiles.map((profile) => {
          const valuesCount = profile.exams.reduce((total, exam) => total + Object.keys(exam.values || {}).length, 0);
          const active = profile.id === state.activeProfileId;
          const initial = (profile.name || "人").slice(0, 1);
          return `<button class="profile-choice ${active ? "active" : ""}" type="button" data-switch-profile="${esc(profile.id)}">
            <span class="profile-choice-avatar">${esc(initial)}</span>
            <span class="profile-choice-copy">
              <strong>${esc(profile.name)}${active ? ` <em>当前</em>` : ""}</strong>
              <span>${profile.categories.length} 个分类 · ${profile.metrics.length} 项指标</span>
              <span>${profile.exams.length} 次体检 · ${valuesCount} 条历史值</span>
            </span>
            <span class="theme-check">${icon("check")}</span>
          </button>`;
        }).join("")}
      </div>
      <p class="form-hint" style="margin:14px 2px 0">每位人员的分类、指标、参考范围和体检历史分别保存，切换后总览、趋势与导入都会应用到当前人员。</p>
      <div class="modal-footer">
        <button class="ghost-button" type="button" data-close-modal>关闭</button>
      </div>`;
    openModal({
      title: "切换健康档案",
      subtitle: "原站的三位人员已完整迁入，可在这里随时切换。",
      body,
    });
    document.querySelectorAll("[data-switch-profile]").forEach((button) => {
      button.addEventListener("click", () => switchProfile(button.dataset.switchProfile));
    });
  }

  function openModal({ title, subtitle = "", body = "", size = "" }) {
    const layer = document.getElementById("modalLayer");
    const modal = document.getElementById("modal");
    modal.className = `modal ${size}`.trim();
    modal.innerHTML = `
      <header class="modal-header">
        <div><h2 id="modalTitle">${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ""}</div>
        <button class="modal-close" type="button" data-close-modal aria-label="关闭弹窗">${icon("close")}</button>
      </header>
      ${body}`;
    layer.classList.add("open");
    layer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", closeModal));
    setTimeout(() => {
      const firstField = modal.querySelector("input:not([type=hidden])")
        || modal.querySelector("textarea")
        || modal.querySelector("select")
        || modal.querySelector(".primary-button");
      firstField?.focus();
    }, 30);
  }

  function closeModal() {
    const layer = document.getElementById("modalLayer");
    layer.classList.remove("open");
    layer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function confirmAction({ title, message, confirmLabel = "确认", onConfirm }) {
    const body = `
      <div style="padding:15px 16px;border:1px solid var(--line);border-radius:var(--radius-md);background:var(--surface-2);line-height:1.75;color:var(--ink-2)">${esc(message)}</div>
      <div class="modal-footer">
        <button class="ghost-button" type="button" data-close-modal>取消</button>
        <button class="danger-button" type="button" id="confirmActionButton">${esc(confirmLabel)}</button>
      </div>`;
    openModal({ title, subtitle: "这个操作会在本机立即生效。", body, size: "narrow" });
    document.getElementById("confirmActionButton").addEventListener("click", () => {
      closeModal();
      onConfirm();
    });
  }

  function showToast(message, type = "success", action = null) {
    const stack = document.getElementById("toastStack");
    const element = document.createElement("div");
    const id = `toast-${++toastSequence}`;
    element.className = `toast ${type === "error" ? "error" : ""}`;
    element.dataset.toastId = id;
    element.innerHTML = `
      <span class="toast-icon">${type === "error" ? "!" : "✓"}</span>
      <span class="toast-message">${esc(message)}</span>
      ${action ? `<button class="toast-action" type="button">${esc(action.label)}</button>` : ""}`;
    stack.appendChild(element);
    if (action) {
      toastActions.set(id, action.callback);
      element.querySelector(".toast-action").addEventListener("click", () => {
        action.callback();
        element.remove();
        toastActions.delete(id);
      });
    }
    setTimeout(() => {
      element.remove();
      toastActions.delete(id);
    }, action ? 6500 : 4200);
  }

  function openCommandPalette() {
    const layer = document.getElementById("commandLayer");
    const input = document.getElementById("commandInput");
    layer.classList.add("open");
    layer.setAttribute("aria-hidden", "false");
    input.value = "";
    renderCommandResults("");
    setTimeout(() => input.focus(), 30);
  }

  function closeCommandPalette() {
    const layer = document.getElementById("commandLayer");
    layer.classList.remove("open");
    layer.setAttribute("aria-hidden", "true");
  }

  function renderCommandResults(query) {
    const normalized = query.trim().toLowerCase();
    const exams = sortedExamsDescending().filter((exam) => {
      if (!normalized) return true;
      const values = state.metrics.map((metric) => `${metric.name} ${exam.values?.[metric.id]?.value ?? ""}`).join(" ");
      return `${exam.date} ${exam.title} ${exam.note} ${values}`.toLowerCase().includes(normalized);
    });
    const metrics = state.metrics.filter((metric) => {
      if (!normalized) return metric.type === "number";
      return `${metric.name} ${metric.unit} ${metric.description}`.toLowerCase().includes(normalized);
    });
    const results = [];
    if (metrics.length) {
      results.push(`<div class="command-group-label">指标 · 打开趋势</div>`);
      metrics.slice(0, normalized ? 5 : 3).forEach((metric) => {
        const points = metricValues(metric.id);
        results.push(`<button class="command-result" type="button" data-command-kind="trend" data-command-id="${metric.id}">
          <span class="command-result-icon">${icon("chart")}</span>
          <span><strong>${esc(metric.name)}</strong><span>${esc(getCategory(metric.categoryId)?.name || "未分类")} · ${points.length} 次记录 · ${esc(metric.unit || "无单位")}</span></span>
        </button>`);
      });
    }
    if (exams.length) {
      results.push(`<div class="command-group-label">体检记录 · 打开详情</div>`);
      exams.slice(0, normalized ? 6 : 4).forEach((exam) => {
        const summary = summarizeExam(exam);
        results.push(`<button class="command-result" type="button" data-command-kind="record" data-command-id="${exam.id}">
          <span class="command-result-icon">${icon("calendar")}</span>
          <span><strong>${formatDisplayDate(exam.date)} · ${esc(exam.title)}</strong><span>${summary.total} 项记录 · ${summary.abnormal.length ? `${summary.abnormal.length} 项需关注` : "状态平稳"}</span></span>
        </button>`);
      });
    }
    if (!results.length) {
      results.push(`<div class="empty-state" style="padding:38px 20px"><div class="empty-illustration">${icon("search")}</div><h3>没有找到相关内容</h3><p>可以搜索“体重”“血脂”或“2026”。</p></div>`);
    }
    const container = document.getElementById("commandResults");
    container.innerHTML = results.join("");
    container.querySelectorAll("[data-command-kind]").forEach((button) => {
      button.addEventListener("click", () => {
        const { commandKind: kind, commandId: id } = button.dataset;
        closeCommandPalette();
        if (kind === "trend") {
          ui.trendMetricId = id;
          navigate("trends");
        } else {
          ui.expandedRecordId = id;
          ui.recordsSearch = "";
          ui.recordsStatus = "all";
          navigate("maintenance");
        }
      });
    });
  }

  function bindGlobalEvents() {
    document.querySelectorAll("[data-view]").forEach((button) => {
      button.addEventListener("click", () => navigate(button.dataset.view));
    });
    document.getElementById("profileTabs")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-profile-tab]");
      if (button) switchProfile(button.dataset.profileTab);
    });
    document.querySelectorAll("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", closeModal);
    });
    document.querySelectorAll("[data-close-command]").forEach((button) => button.addEventListener("click", closeCommandPalette));
    document.getElementById("commandInput")?.addEventListener("input", (event) => renderCommandResults(event.target.value));
    window.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openCommandPalette();
      }
      if (event.key === "Escape") {
        if (document.getElementById("commandLayer")?.classList.contains("open")) closeCommandPalette();
        else if (document.getElementById("modalLayer").classList.contains("open")) closeModal();
      }
    });
    window.addEventListener("hashchange", () => {
      const hash = window.location.hash.replace("#", "");
      if (["key-metrics", "trends", "maintenance", "themes", "settings"].includes(hash) && hash !== ui.view) {
        navigate(hash, { scroll: false });
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    bindGlobalEvents();
    const initialView = window.location.hash.replace("#", "");
    ui.view = ["key-metrics", "trends", "maintenance", "themes", "settings"].includes(initialView) ? initialView : "key-metrics";
    const title = pageTitle(ui.view);
    const pageTitleElement = document.getElementById("pageTitle");
    if (pageTitleElement) pageTitleElement.textContent = title;
    document.title = `${title} · 家庭健康看板`;
    document.querySelectorAll("[data-view]").forEach((button) => button.classList.toggle("active", button.dataset.view === ui.view));
    render();
    saveState();
  }

  init();
})();
