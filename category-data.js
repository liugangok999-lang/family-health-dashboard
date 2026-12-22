(() => {
  "use strict";

  const STORAGE_KEY = "body-metrics-dashboard-v1";
  const THEME_KEY = "body-metrics-dashboard-theme";
  const SELECTED_METRICS_KEY = "body-metrics-dashboard-selected-metrics-v1";
  const THEMES = [
    { id: "oat", name: "燕麦晨光", color: "#2f6b55" },
    { id: "ocean", name: "海盐蓝调", color: "#087b99" },
    { id: "sunrise", name: "杏桃暖阳", color: "#df6a48" },
    { id: "midnight", name: "午夜星河", color: "#63d8bf" },
    { id: "rose", name: "山茶花房", color: "#a53f5d" },
    { id: "forest", name: "林间青岚", color: "#2f7d5b" },
    { id: "lavender", name: "紫雾鸢尾", color: "#7256b8" },
    { id: "cobalt", name: "靛蓝晨雾", color: "#2458b8" },
    { id: "terracotta", name: "赤陶暮色", color: "#b55335" },
    { id: "graphite", name: "石墨鎏金", color: "#d7b46a" },
  ];

  const params = new URLSearchParams(window.location.search);
  const dedicatedReportPage = params.get("view") === "reports"
    || window.location.pathname.endsWith("/medical-reports.html");
  const ui = {
    profileId: "",
    order: params.get("order") === "desc" ? "desc" : "asc",
    search: "",
    onlyRecorded: params.get("recorded") === "1",
    onlySelected: params.get("selected") === "1",
    onlyAbnormal: params.get("abnormal") === "1",
    metricPickerOpen: false,
    theme: localStorage.getItem(THEME_KEY) || "oat",
    dateMode: "all",
    rangeStart: "",
    rangeEnd: "",
    selectedDates: [],
    trendMetricId: "",
  };

  let dataset = loadDataset();
  let activeProfile = getActiveProfile();
  let selectedMetricMap = loadSelectedMetricMap();
  let selectedMetricIds = new Set(selectedMetricMap[dataset.activeProfileId] || []);
  let stickyMatrixSource = null;
  let stickyMatrixBar = null;
  let stickyHeaderFrame = 0;

  function loadDataset() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (window.MIGRATED_DATA && parsed.isDemo && !parsed.datasetVersion && window.MIGRATED_DATA.datasetVersion) {
          return normalizeDataset(window.MIGRATED_DATA);
        }
        if (
          window.MIGRATED_DATA?.reportImportVersion
          && (Number(parsed.reportImportVersion) || 0) < Number(window.MIGRATED_DATA.reportImportVersion)
        ) {
          return mergeReportRevision(parsed, window.MIGRATED_DATA);
        }
        return normalizeDataset(parsed);
      }
    } catch (error) {
      console.warn("无法读取本地档案，正在使用内置迁移数据。", error);
    }
    if (window.MIGRATED_DATA) return normalizeDataset(window.MIGRATED_DATA);
    return {
      version: 1,
      datasetVersion: "",
      theme: ui.theme,
      activeProfileId: "empty",
      profiles: [],
      profile: { name: "我的健康档案", personName: "本人" },
      categories: [],
      metrics: [],
      exams: [],
      isDemo: false,
    };
  }

  function normalizeDataset(raw) {
    const next = raw && typeof raw === "object" ? raw : {};
    const cleanCategories = (list) => (Array.isArray(list) ? list : []).map((item, index) => ({
      id: item.id || `c-${index}`,
      name: item.name || `分类 ${index + 1}`,
      symbol: item.symbol || item.name?.slice(0, 1) || "类",
      color: item.color || "#2f7b69",
      description: item.description || "",
      hidden: Boolean(item.hidden),
    }));
    const cleanMetrics = (list, categories) => (Array.isArray(list) ? list : []).map((item, index) => ({
      id: item.id || `m-${index}`,
      categoryId: item.categoryId || categories[0]?.id || "",
      name: item.name || `指标 ${index + 1}`,
      unit: item.unit || "",
      type: item.type === "text" ? "text" : "number",
      refMin: numberOrNull(item.refMin),
      refMax: numberOrNull(item.refMax),
      normalText: item.normalText || "",
      color: item.color || "#2f7b69",
      description: item.description || "",
      decimals: Number.isInteger(item.decimals) ? item.decimals : 1,
      isKey: Boolean(item.isKey),
      hidden: Boolean(item.hidden),
    }));
    const cleanExams = (list) => (Array.isArray(list) ? list : []).map((item, index) => ({
      id: item.id || `e-${index}`,
      date: String(item.date || "").slice(0, 10),
      title: item.title || "体检记录",
      note: item.note || "",
      source: ["manual", "table", "image", "report"].includes(item.source) ? item.source : "manual",
      values: item.values && typeof item.values === "object" ? item.values : {},
    })).filter((item) => /^\d{4}-\d{2}-\d{2}$/.test(item.date));
    const cleanReports = (list) => (Array.isArray(list) ? list : []).map((report, index) => ({
      id: report.id || `report-restored-${index}`,
      date: String(report.date || "").slice(0, 10),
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
    })).filter((report) => /^\d{4}-\d{2}-\d{2}$/.test(report.date));
    let profiles;
    if (Array.isArray(next.profiles) && next.profiles.length) {
      profiles = next.profiles.map((profile, index) => {
        const categories = cleanCategories(profile.categories);
        return {
          id: profile.id || `p-${index}`,
          name: profile.name || profile.profile?.personName || `人员 ${index + 1}`,
          profile: {
            name: profile.profile?.name || `${profile.name || `人员 ${index + 1}`}的健康档案`,
            personName: profile.profile?.personName || profile.name || `人员 ${index + 1}`,
            relation: profile.profile?.relation || "",
          },
          categories,
          metrics: cleanMetrics(profile.metrics, categories),
          exams: cleanExams(profile.exams),
          reports: cleanReports(profile.reports),
          reportComparisonMetricIds: Array.isArray(profile.reportComparisonMetricIds)
            ? profile.reportComparisonMetricIds.filter(Boolean)
            : [],
        };
      });
    } else {
      const categories = cleanCategories(next.categories);
      const personName = next.profile?.personName || next.profile?.name?.replace(/的健康档案$/, "") || "本人";
      profiles = [{
        id: next.activeProfileId || "default",
        name: personName,
        profile: {
          name: next.profile?.name || "我的健康档案",
          personName,
          relation: next.profile?.relation || "",
        },
        categories,
        metrics: cleanMetrics(next.metrics, categories),
        exams: cleanExams(next.exams),
        reports: cleanReports(next.reports),
        reportComparisonMetricIds: Array.isArray(next.reportComparisonMetricIds)
          ? next.reportComparisonMetricIds.filter(Boolean)
          : [],
      }];
    }
    const requestedId = params.get("profile");
    const reportProfile = profiles.find((profile) => (profile.reports || []).length);
    const activeId = profiles.some((profile) => profile.id === requestedId)
      ? requestedId
      : dedicatedReportPage && reportProfile
        ? reportProfile.id
      : profiles.some((profile) => profile.id === next.activeProfileId)
        ? next.activeProfileId
        : profiles[0]?.id || "";
    const active = profiles.find((profile) => profile.id === activeId) || profiles[0];
    return {
      version: 1,
      datasetVersion: next.datasetVersion || "",
      theme: THEMES.some((theme) => theme.id === next.theme) ? next.theme : "oat",
      activeProfileId: activeId,
      profiles,
      profile: active?.profile || { name: "我的健康档案", personName: "本人" },
      categories: active?.categories || [],
      metrics: active?.metrics || [],
      exams: active?.exams || [],
      reports: active?.reports || [],
      reportComparisonMetricIds: active?.reportComparisonMetricIds || [],
      reportImportVersion: Number(next.reportImportVersion) || 0,
      isDemo: Boolean(next.isDemo),
      createdAt: next.createdAt || new Date().toISOString(),
      migration: next.migration || null,
    };
  }

  function normalizeName(value) {
    return String(value ?? "")
      .toLowerCase()
      .replace(/[（(][^）)]*[）)]/g, "")
      .replace(/[\s_\-—·:：/]/g, "")
      .replace(/[%％]/g, "");
  }

  function mergeReportRevision(savedRaw, migratedRaw) {
    const saved = normalizeDataset(savedRaw);
    const migrated = normalizeDataset(migratedRaw);
    const savedVersion = Number(saved.reportImportVersion) || 0;
    const migratedVersion = Number(migrated.reportImportVersion) || 0;
    if (!migratedVersion || savedVersion >= migratedVersion) return saved;

    migrated.profiles.forEach((migratedProfile) => {
      let targetProfile = saved.profiles.find((item) => item.id === migratedProfile.id);
      if (!targetProfile) {
        targetProfile = migratedProfile;
        saved.profiles.push(targetProfile);
      }
      const categoryIdByName = new Map(targetProfile.categories.map((category) => [normalizeName(category.name), category.id]));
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
    return normalizeDataset(saved);
  }

  function numberOrNull(value) {
    if (value === "" || value === null || value === undefined) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  function getActiveProfile() {
    return dataset.profiles.find((profile) => profile.id === dataset.activeProfileId) || dataset.profiles[0] || null;
  }

  function loadSelectedMetricMap() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SELECTED_METRICS_KEY) || "{}");
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function persistSelectedMetrics() {
    if (!activeProfile?.id) return;
    selectedMetricMap[activeProfile.id] = [...selectedMetricIds];
    try {
      localStorage.setItem(SELECTED_METRICS_KEY, JSON.stringify(selectedMetricMap));
    } catch {
      // Selection still works for the current page when browser storage is unavailable.
    }
  }

  function syncSelectedMetricsForActiveProfile() {
    if (!activeProfile?.id) {
      selectedMetricIds = new Set();
      return;
    }
    selectedMetricIds = new Set(selectedMetricMap[activeProfile.id] || []);
  }

  function metricHasAbnormalInFilteredDates(metric) {
    if (!activeProfile || !metric) return false;
    const allowedDates = new Set(filteredExamDates());
    return (activeProfile.exams || []).some((exam) => {
      if (!allowedDates.has(exam.date)) return false;
      const raw = valueOf(exam, metric.id);
      if (raw === null || raw === undefined || String(raw).trim() === "") return false;
      return ["high", "low", "abnormal"].includes(getStatus(metric, raw).code);
    });
  }

  function esc(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function formatNumber(value, decimals = 1) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return String(value ?? "—");
    return numeric.toLocaleString("zh-CN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: Math.max(0, Number(decimals) || 0),
    });
  }

  function formatValue(metric, value) {
    if (value === null || value === undefined || value === "") return "—";
    if (metric.type === "text") return String(value);
    return formatNumber(value, metric.decimals);
  }

  function referenceText(metric) {
    if (metric.type === "text") return metric.normalText || "文字结果";
    if (metric.refMin !== null && metric.refMax !== null) {
      return `${formatNumber(metric.refMin, 2)}–${formatNumber(metric.refMax, 2)}`;
    }
    if (metric.refMax !== null) return `≤ ${formatNumber(metric.refMax, 2)}`;
    if (metric.refMin !== null) return `≥ ${formatNumber(metric.refMin, 2)}`;
    return "未设范围";
  }

  function getStatus(metric, value) {
    if (value === null || value === undefined || String(value).trim() === "") {
      return { code: "missing", label: "未记录" };
    }
    if (metric.type === "text") {
      const accepted = metric.normalText
        ? metric.normalText.split(/[、,，;；/]/).map((item) => item.trim().toLowerCase()).filter(Boolean)
        : [];
      if (!accepted.length) return { code: "neutral", label: "已记录" };
      return accepted.some((item) => String(value).toLowerCase().includes(item))
        ? { code: "normal", label: "正常" }
        : { code: "abnormal", label: "需关注" };
    }
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return { code: "neutral", label: "已记录" };
    if (metric.refMin !== null && numeric < metric.refMin) return { code: "low", label: "偏低" };
    if (metric.refMax !== null && numeric > metric.refMax) return { code: "high", label: "偏高" };
    if (metric.refMin !== null || metric.refMax !== null) return { code: "normal", label: "正常" };
    return { code: "neutral", label: "已记录" };
  }

  function valueOf(exam, metricId) {
    return exam.values?.[metricId]?.value;
  }

  function metricHasHistory(metricId) {
    return (activeProfile?.exams || []).some((exam) => {
      const value = valueOf(exam, metricId);
      return value !== undefined && value !== null && String(value).trim() !== "";
    });
  }

  function lineChartSvg(points, metric, options = {}) {
    if (!points.length) {
      return `<div class="empty-state category-chart-empty"><div class="empty-illustration"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5h2v12h14v2H4Zm4-3V9h3v7H8Zm5 0V5h3v11h-3Zm5 0v-5h2v5h-2Z"/></svg></div><h3>当前日期筛选下暂无趋势数据</h3><p>请调整日期范围或重新选择体检日期。</p></div>`;
    }
    const width = 780;
    const height = options.height || 290;
    const margin = { top: 20, right: 24, bottom: 42, left: 56 };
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
    const gradientId = `category-area-${options.unique || "trend"}`;
    const chartColor = metric?.color || "var(--primary)";
    const average = values.reduce((sum, value) => sum + value, 0) / values.length;
    const gridLines = Array.from({ length: 5 }, (_, index) => {
      const ratio = index / 4;
      const value = max - ratio * span;
      const y = margin.top + ratio * plotH;
      return `<line class="grid-line" x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}"></line>
        <text x="${margin.left - 10}" y="${y + 4}" text-anchor="end">${esc(trimTick(value))}</text>`;
    }).join("");
    const tickIndexes = [...new Set(Array.from({ length: Math.min(points.length, 6) }, (_, index) => {
      if (points.length <= 1) return 0;
      return Math.round((index / (Math.min(points.length, 6) - 1)) * (points.length - 1));
    }))];
    const xLabels = tickIndexes.map((index) => {
      const point = coords[index];
      return `<line class="axis-line" x1="${point.x}" y1="${margin.top + plotH}" x2="${point.x}" y2="${margin.top + plotH + 4}"></line>
        <text x="${point.x}" y="${height - 13}" text-anchor="middle">${esc(formatShortDate(point.date))}</text>`;
    }).join("");
    const refBand = metric?.refMin !== null && metric?.refMax !== null && metric?.refMin !== undefined && metric?.refMax !== undefined
      ? `<rect class="ref-band" x="${margin.left}" y="${Math.max(margin.top, yScale(metric.refMax))}" width="${plotW}" height="${Math.max(0, Math.min(margin.top + plotH, yScale(metric.refMin)) - Math.max(margin.top, yScale(metric.refMax)))}"></rect>`
      : "";
    const dots = coords.map((point) => {
      const abnormal = ["high", "low", "abnormal"].includes(point.status?.code);
      return `<g class="data-hover" data-tip-title="${esc(point.date)} · ${esc(point.title || "体检记录")}" data-tip-text="${esc(`${metric.name} ${formatValue(metric, point.value)} ${metric.unit || ""} · ${point.status?.label || ""}`)}">
        <circle class="data-hit" cx="${point.x}" cy="${point.y}" r="18"></circle>
        ${abnormal ? `<circle class="abnormal-halo" cx="${point.x}" cy="${point.y}" r="9"></circle>` : ""}
        <circle class="data-dot ${abnormal ? "abnormal" : ""}" cx="${point.x}" cy="${point.y}" r="${abnormal ? 5.4 : 4.5}" style="--chart-color:${esc(chartColor)}"></circle>
      </g>`;
    }).join("");
    return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(metric.name)}趋势图" style="--chart-color:${esc(chartColor)}">
      <defs><linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${esc(chartColor)}" stop-opacity=".65"></stop><stop offset="100%" stop-color="${esc(chartColor)}" stop-opacity="0"></stop></linearGradient></defs>
      ${refBand}${gridLines}${xLabels}
      <path class="series-area" d="${area}" style="fill:url(#${gradientId})"></path>
      <g class="average-reference"><line class="average-line" x1="${margin.left}" y1="${yScale(average).toFixed(1)}" x2="${width - margin.right}" y2="${yScale(average).toFixed(1)}"></line><text class="average-label" x="${width - margin.right - 3}" y="${Math.max(margin.top + 12, yScale(average) - 7).toFixed(1)}" text-anchor="end">平均 ${esc(formatNumber(average, 2))} ${esc(metric.unit || "")}</text></g>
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

  function applyTheme(themeId, persist = false) {
    const theme = THEMES.find((item) => item.id === themeId) || THEMES[0];
    ui.theme = theme.id;
    dataset.theme = theme.id;
    document.body.className = `theme-${theme.id}`;
    localStorage.setItem(THEME_KEY, theme.id);
    document.querySelectorAll(".theme-swatch").forEach((button) => {
      button.classList.toggle("active", button.dataset.theme === theme.id);
    });
    if (persist) saveDataset();
  }

  function renderProfileTabs() {
    const container = document.getElementById("profileTabs");
    if (!container) return;
    const profiles = dedicatedReportPage
      ? dataset.profiles.filter((profile) => (profile.reports || []).length)
      : dataset.profiles;
    container.innerHTML = profiles.map((profile) => {
      const active = profile.id === dataset.activeProfileId;
      const name = profile.profile?.personName || profile.name || "未命名";
      return `<button class="profile-tab ${active ? "active" : ""}" type="button" data-profile-tab="${esc(profile.id)}" aria-pressed="${active}">
        <span class="profile-tab-avatar" aria-hidden="true">${esc(name.slice(0, 1))}</span>
        <span>${esc(name)}</span>
      </button>`;
    }).join("");
    const selectedProfile = dataset.profiles.find((profile) => profile.id === dataset.activeProfileId);
    const reportNav = document.querySelector?.("[data-report-nav]");
    if (reportNav) reportNav.hidden = !(selectedProfile?.reports || []).length;
  }

  function availableExamDates() {
    const exams = dedicatedReportPage
      ? (activeProfile?.exams || []).filter((exam) => exam.source === "report")
      : (activeProfile?.exams || []);
    return [...new Set(exams.map((exam) => exam.date).filter(Boolean))].sort();
  }

  function reportMetricIds() {
    if (!dedicatedReportPage || !activeProfile) return null;
    return new Set(
      (activeProfile.exams || [])
        .filter((exam) => exam.source === "report")
        .flatMap((exam) => Object.keys(exam.values || {}))
    );
  }

  function filteredExamDates() {
    const available = availableExamDates();
    if (ui.dateMode === "range") {
      return available.filter((date) => (!ui.rangeStart || date >= ui.rangeStart) && (!ui.rangeEnd || date <= ui.rangeEnd));
    }
    if (ui.dateMode === "dates") {
      const selected = new Set(ui.selectedDates);
      return available.filter((date) => selected.has(date));
    }
    return available;
  }

  function formatShortDate(dateString) {
    const [, month, day] = String(dateString).split("-").map(Number);
    return month && day ? `${month}/${day}` : dateString;
  }

  function categoryDates(categoryId) {
    if (!activeProfile) return [];
    const category = activeProfile.categories.find((item) => item.id === categoryId);
    if (!category || category.hidden) return [];
    const metricIds = activeProfile.metrics.filter((metric) => metric.categoryId === categoryId && !metric.hidden).map((metric) => metric.id);
    const allowedDates = new Set(filteredExamDates());
    const dates = new Set();
    activeProfile.exams.forEach((exam) => {
      if (!allowedDates.has(exam.date)) return;
      const hasValue = metricIds.some((metricId) => {
        const value = valueOf(exam, metricId);
        return value !== undefined && value !== null && String(value).trim() !== "";
      });
      if (hasValue) dates.add(exam.date);
    });
    return [...dates].sort((a, b) => ui.order === "asc" ? a.localeCompare(b) : b.localeCompare(a));
  }

  function visibleCategoryData() {
    if (!activeProfile) return [];
    const query = ui.search.trim().toLowerCase();
    const allowedMetricIds = reportMetricIds();
    return activeProfile.categories.filter((category) => !category.hidden).map((category) => {
      const categoryMatches = query && category.name.toLowerCase().includes(query);
      const sourceMetrics = activeProfile.metrics.filter((metric) =>
        metric.categoryId === category.id
        && !metric.hidden
        && (!allowedMetricIds || allowedMetricIds.has(metric.id))
      );
      let metrics = sourceMetrics;
      if (query && !categoryMatches) {
        metrics = sourceMetrics.filter((metric) => {
          return `${metric.name} ${metric.unit} ${metric.description || ""}`.toLowerCase().includes(query);
        });
      }
      if (ui.onlySelected) metrics = metrics.filter((metric) => selectedMetricIds.has(metric.id));
      if (ui.onlyAbnormal) metrics = metrics.filter((metric) => metricHasAbnormalInFilteredDates(metric));
      if (ui.onlyRecorded) metrics = metrics.filter((metric) => metricHasHistory(metric.id));
      return { category, metrics, dates: categoryDates(category.id) };
    }).filter((entry) => entry.metrics.length > 0);
  }

  function renderCategoryNav(visibleData) {
    const nav = document.getElementById("categoryNav");
    if (!visibleData.length) {
      nav.innerHTML = "";
      nav.style.display = "none";
      return;
    }
    nav.style.display = "flex";
    nav.innerHTML = visibleData.map(({ category, metrics }) => `
      <a class="category-link" href="#category-${esc(category.id)}" style="--cat-color:${esc(category.color)}">
        <i></i><span>${esc(category.name)}</span><b>${metrics.length}</b>
      </a>`).join("");
  }

  function renderMatrices(visibleData) {
    const container = document.getElementById("matrixSections");
    if (!visibleData.length) {
      const hasFilters = ui.search.trim() || ui.onlyRecorded || ui.onlySelected || ui.onlyAbnormal;
      const noSelection = ui.onlySelected && selectedMetricIds.size === 0;
      container.innerHTML = `
        <div class="global-empty">
          <div class="empty-category-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v3H4V5Zm0 5h16v9H4v-9Zm3 3v2h4v-2H7Zm6 0v2h4v-2h-4Z"/></svg>
          </div>
          <h2>${noSelection ? "还没有勾选指标" : hasFilters ? "没有符合条件的指标" : "当前档案还没有分类指标"}</h2>
          <p>${noSelection ? "先关闭“只看已勾选”，在指标名称前勾选要持续查看的项目。" : hasFilters ? "可以清空搜索词，或调整日期、异常和勾选筛选条件。" : "可以先去“数据维护”新增体检或导入资料，再回来查看全部指标。"}</p>
        </div>`;
      return;
    }
    container.innerHTML = visibleData.map(({ category, metrics, dates }) => renderCategoryCard(category, metrics, dates)).join("");
    scheduleStickyMatrixHeader();
  }

  function renderCategoryCard(category, metrics, dates) {
    return `
      <section class="matrix-card" id="category-${esc(category.id)}" style="--cat-color:${esc(category.color)}">
        <header class="matrix-header">
          <div class="category-title">
            <span class="category-symbol">${esc(category.symbol || category.name.slice(0, 1))}</span>
            <div>
              <h2>${esc(category.name)}</h2>
              <p>${esc(category.description || "该分类下的全部体检指标与历史结果")}</p>
            </div>
          </div>
          <div class="matrix-meta">
            <span class="meta-chip">${metrics.length} 项指标</span>
            <span class="meta-chip">${dates.length} 个记录日期</span>
            <span class="meta-chip">${ui.order === "asc" ? "由早到晚" : "由新到旧"}</span>
          </div>
        </header>
        ${dates.length ? renderMatrixTable(metrics, dates, category) : renderNoHistoryTable(metrics, category)}
      </section>`;
  }

  function renderMatrixTable(metrics, dates, category) {
    if (dedicatedReportPage) return renderResponsiveReportMatrix(metrics, dates, category);
    return `
      <div class="table-scroll">
        <table class="matrix-table">
          <thead>
            <tr>
              <th class="metric-h">指标名称</th>
              <th class="ref-h">个人参考范围</th>
              ${dates.map((date, index) => `<th class="date-h"><strong>${esc(date)}</strong><span>第 ${ui.order === "asc" ? index + 1 : dates.length - index} 次</span></th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${metrics.map((metric) => `
              <tr>
                <td class="metric-cell">
                  <div class="metric-name">
                    <i class="metric-dot" style="--metric-color:${esc(metric.color || category.color)}"></i>
                    <div class="metric-copy">
                      <strong title="${esc(metric.name)}">${esc(metric.name)}</strong>
                      <span title="${esc(metric.description || "")}">${esc(metric.unit || "无单位")}${metric.description ? ` · ${esc(metric.description)}` : ""}</span>
                    </div>
                  </div>
                </td>
                <td class="ref-cell"><strong>${esc(referenceText(metric))}</strong><span>${esc(metric.unit || "")}</span></td>
                ${dates.map((date) => renderValueCell(metric, date)).join("")}
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
  }

  function renderResponsiveReportMatrix(metrics, dates, category) {
    const dateNumber = new Map(availableExamDates().map((date, index) => [date, index + 1]));
    return `
      <div class="report-matrix-wrap">
        ${metrics.map((metric) => {
          const metricColor = metric.color || category.color || "var(--primary)";
          return `<article class="report-matrix-row">
            <header class="report-matrix-metric-head">
              <div class="report-matrix-metric-name">
                <i style="--metric-color:${esc(metricColor)}"></i>
                <div>
                  <strong>${esc(metric.name)}</strong>
                  <span>${esc(metric.unit || "无单位")}${metric.description ? ` · ${esc(metric.description)}` : ""}</span>
                </div>
              </div>
              <div class="report-matrix-reference">
                <small>参考范围</small>
                <strong>${esc(referenceText(metric))}${metric.unit ? ` ${esc(metric.unit)}` : ""}</strong>
              </div>
            </header>
            <div class="report-matrix-values">
              ${dates.map((date) => {
                const exam = (activeProfile?.exams || []).find((item) => item.date === date);
                const raw = exam ? valueOf(exam, metric.id) : undefined;
                const status = getStatus(metric, raw);
                const missing = status.code === "missing";
                const title = `${date} · ${metric.name}：${missing ? "未记录" : `${formatValue(metric, raw)} ${metric.unit || ""}`} · ${status.label}`;
                return `<div class="report-date-value ${status.code}" title="${esc(title)}">
                  <div class="report-date-label">
                    <strong>${esc(date)}</strong>
                    <span>第 ${dateNumber.get(date) || "—"} 次</span>
                  </div>
                  <div class="report-date-result">
                    <strong>${missing ? "—" : esc(formatValue(metric, raw))}${!missing && metric.unit ? ` <small>${esc(metric.unit)}</small>` : ""}</strong>
                    <span>${esc(status.label)}</span>
                  </div>
                </div>`;
              }).join("")}
            </div>
          </article>`;
        }).join("")}
      </div>`;
  }

  function renderValueCell(metric, date) {
    const exam = (activeProfile?.exams || []).find((item) => item.date === date);
    const raw = exam ? valueOf(exam, metric.id) : undefined;
    const status = getStatus(metric, raw);
    if (status.code === "missing") {
      return `<td class="value-cell"><span class="missing-value" title="${esc(date)} 未记录 ${esc(metric.name)}">—</span></td>`;
    }
    const title = `${date} · ${metric.name}：${formatValue(metric, raw)} ${metric.unit || ""} · ${status.label} · 参考 ${referenceText(metric)}`;
    return `
      <td class="value-cell">
        <span class="value-wrap ${status.code}" title="${esc(title)}">
          <strong>${esc(formatValue(metric, raw))}</strong>
          <span>${esc(status.label)}${metric.unit ? ` · ${esc(metric.unit)}` : ""}</span>
        </span>
      </td>`;
  }

  function renderNoHistoryTable(metrics, category) {
    return `
      <div class="table-scroll">
        <table class="matrix-table">
          <thead><tr><th class="metric-h">指标名称</th><th class="ref-h">个人参考范围</th><th class="date-h"><strong>历史记录</strong><span>暂无日期</span></th></tr></thead>
          <tbody>
            ${metrics.map((metric) => `
              <tr>
                <td class="metric-cell">
                  <div class="metric-name">
                    <i class="metric-dot" style="--metric-color:${esc(metric.color || category.color)}"></i>
                    <div class="metric-copy"><strong>${esc(metric.name)}</strong><span>${esc(metric.unit || "无单位")}</span></div>
                  </div>
                </td>
                <td class="ref-cell"><strong>${esc(referenceText(metric))}</strong><span>${esc(metric.unit || "")}</span></td>
                <td class="value-cell"><span class="missing-value">尚未录入</span></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
  }

  function resetDateFilter() {
    ui.dateMode = "all";
    ui.rangeStart = "";
    ui.rangeEnd = "";
    ui.selectedDates = [];
  }

  function renderDateFilter() {
    const container = document.getElementById("dateFilterPanel");
    if (!container) return;
    const allDates = availableExamDates();
    const selected = new Set(ui.selectedDates);
    const filtered = filteredExamDates();
    const firstDate = allDates[0] || "";
    const lastDate = allDates.at(-1) || "";
    container.innerHTML = `
      <div class="date-filter-head">
        <div class="date-filter-copy">
          <span class="date-filter-eyebrow">日期筛选</span>
          <strong>当前显示 ${filtered.length} / ${allDates.length} 次体检日期</strong>
        </div>
        <div class="segmented-control date-filter-modes" role="group" aria-label="日期筛选方式">
          <button type="button" data-category-date-mode="all" class="${ui.dateMode === "all" ? "active" : ""}">全部日期</button>
          <button type="button" data-category-date-mode="range" class="${ui.dateMode === "range" ? "active" : ""}">日期区间</button>
          <button type="button" data-category-date-mode="dates" class="${ui.dateMode === "dates" ? "active" : ""}">指定日期</button>
        </div>
      </div>
      ${ui.dateMode === "range"
        ? `<div class="date-range-fields">
            <label><span>开始日期</span><input type="date" id="categoryRangeStart" min="${esc(firstDate)}" max="${esc(lastDate)}" value="${esc(ui.rangeStart || firstDate)}" /></label>
            <span class="date-range-sep">至</span>
            <label><span>结束日期</span><input type="date" id="categoryRangeEnd" min="${esc(firstDate)}" max="${esc(lastDate)}" value="${esc(ui.rangeEnd || lastDate)}" /></label>
            <span class="date-filter-count">命中 <strong>${filtered.length}</strong> 次体检</span>
            <button class="ghost-button date-filter-reset" type="button" id="categoryDateReset">重置</button>
          </div>`
        : ""}
      ${ui.dateMode === "dates"
        ? `<div class="date-chips-wrap">
            <div class="date-chips-head">
              <span>点击日期可选择或取消，已选 <strong>${filtered.length}</strong> 个</span>
              <div class="inline-actions">
                <button class="ghost-button" type="button" id="categoryDateSelectAll">全选</button>
                <button class="ghost-button" type="button" id="categoryDateClear">清空</button>
                <button class="ghost-button" type="button" id="categoryDateReset">重置</button>
              </div>
            </div>
            <div class="date-chip-list">
              ${allDates.map((date) => `
                <button class="date-chip ${selected.has(date) ? "active" : ""}" type="button" data-category-date-chip="${esc(date)}" aria-pressed="${selected.has(date)}">
                  <i></i><span><strong>${esc(formatShortDate(date))}</strong><small>${esc(date)}</small></span>
                </button>`).join("")}
            </div>
          </div>`
        : ""}
      ${ui.dateMode === "all"
        ? `<div class="date-filter-note">${allDates.length ? `已显示全部 ${allDates.length} 次体检日期，可切换为日期区间或指定日期。` : "当前人员还没有可筛选的体检日期。"}</div>`
        : ""}`;

    container.querySelectorAll("[data-category-date-mode]").forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.categoryDateMode;
        ui.dateMode = ["all", "range", "dates"].includes(mode) ? mode : "all";
        if (ui.dateMode === "range") {
          if (!ui.rangeStart) ui.rangeStart = firstDate;
          if (!ui.rangeEnd) ui.rangeEnd = lastDate;
        }
        if (ui.dateMode === "dates" && ui.selectedDates.length === 0) ui.selectedDates = [...allDates];
        renderAll();
      });
    });
    const syncRange = () => {
      let start = document.getElementById("categoryRangeStart")?.value || "";
      let end = document.getElementById("categoryRangeEnd")?.value || "";
      if (start && end && start > end) [start, end] = [end, start];
      ui.rangeStart = start || firstDate;
      ui.rangeEnd = end || lastDate;
      renderAll();
    };
    container.querySelector("#categoryRangeStart")?.addEventListener("change", syncRange);
    container.querySelector("#categoryRangeEnd")?.addEventListener("change", syncRange);
    container.querySelector("#categoryDateReset")?.addEventListener("click", () => {
      resetDateFilter();
      renderAll();
    });
    container.querySelectorAll("[data-category-date-chip]").forEach((button) => {
      button.addEventListener("click", () => {
        const next = new Set(ui.selectedDates);
        const date = button.dataset.categoryDateChip;
        if (next.has(date)) next.delete(date);
        else next.add(date);
        ui.selectedDates = allDates.filter((item) => next.has(item));
        renderAll();
      });
    });
    container.querySelector("#categoryDateSelectAll")?.addEventListener("click", () => {
      ui.selectedDates = [...allDates];
      renderAll();
    });
    container.querySelector("#categoryDateClear")?.addEventListener("click", () => {
      ui.selectedDates = [];
      renderAll();
    });
  }

  function renderTrendSection() {
    const container = document.getElementById("categoryTrendSection");
    if (!container) return;
    const visibleCategoryIds = new Set((activeProfile?.categories || []).filter((category) => !category.hidden).map((category) => category.id));
    const metrics = (activeProfile?.metrics || []).filter((metric) => metric.type === "number" && !metric.hidden && visibleCategoryIds.has(metric.categoryId));
    if (!metrics.length) {
      container.innerHTML = `<div class="content-card category-trend-empty"><div class="empty-state"><h3>还没有可绘制的数值指标</h3><p>添加数值型指标并记录体检结果后，这里会显示趋势图。</p></div></div>`;
      return;
    }
    const selectedMetric = metrics.find((metric) => metric.id === ui.trendMetricId)
      || metrics.find((metric) => metric.name === "体重")
      || metrics[0];
    ui.trendMetricId = selectedMetric.id;
    const selectedCategory = activeProfile.categories.find((category) => category.id === selectedMetric.categoryId);
    const allowedDates = new Set(filteredExamDates());
    const points = [...(activeProfile?.exams || [])]
      .sort((a, b) => a.date.localeCompare(b.date))
      .filter((exam) => allowedDates.has(exam.date))
      .map((exam) => {
        const raw = valueOf(exam, selectedMetric.id);
        const value = Number(raw);
        if (raw === null || raw === undefined || String(raw).trim() === "" || !Number.isFinite(value)) return null;
        return { date: exam.date, title: exam.title, value, status: getStatus(selectedMetric, value) };
      })
      .filter(Boolean);
    const latest = points.at(-1) || null;
    const latestStatus = latest ? latest.status : { code: "missing", label: "未记录" };
    const options = (activeProfile.categories || [])
      .filter((category) => !category.hidden)
      .map((category) => {
        const optionsHtml = metrics.filter((metric) => metric.categoryId === category.id).map((metric) => `<option value="${esc(metric.id)}" ${metric.id === selectedMetric.id ? "selected" : ""}>${esc(metric.name)}${metric.unit ? ` · ${esc(metric.unit)}` : ""}</option>`).join("");
        return optionsHtml ? `<optgroup label="${esc(category.name)}">${optionsHtml}</optgroup>` : "";
      }).join("");

    container.innerHTML = `
      <div class="category-trend-head">
        <div><h3>指标趋势</h3><p>趋势图会跟随上方日期筛选同步变化；红点表示异常结果。</p></div>
        <select class="filter-select" id="categoryTrendMetric" aria-label="选择趋势指标">${options}</select>
      </div>
      <article class="content-card category-trend-card" style="--metric-color:${esc(selectedMetric.color || selectedCategory?.color || "var(--primary)")}">
        <div class="category-trend-card-head">
          <div><span class="eyebrow">${esc(selectedCategory?.name || "未分类")}</span><h3>${esc(selectedMetric.name)}趋势</h3><p>${points.length} 次有效记录 · 参考区间 ${esc(referenceText(selectedMetric))} ${esc(selectedMetric.unit || "")}</p></div>
          <div class="category-trend-latest"><strong>${latest ? `${esc(formatValue(selectedMetric, latest.value))} <small>${esc(selectedMetric.unit || "")}</small>` : "—"}</strong><span class="status-badge status-${latestStatus.code}">${esc(latestStatus.label)}</span></div>
        </div>
        <div class="category-trend-chart">${lineChartSvg(points, selectedMetric, { height: 290, unique: "category-trend" })}</div>
        ${points.length ? `<div class="chart-legend category-chart-legend">
            <span><i class="avg"></i>平均值</span>
            <span><i class="ref"></i>参考区间</span>
            <span><i class="danger"></i>红色圆点表示异常结果</span>
          </div>` : ""}
      </article>`;
    container.querySelector("#categoryTrendMetric")?.addEventListener("change", (event) => {
      ui.trendMetricId = event.target.value;
      renderTrendSection();
    });
  }

  function openReportAttachment(report) {
    if (window.HealthReportArchive?.open) {
      window.HealthReportArchive.open(report.attachmentId).catch((error) => {
        showToast(error?.message || "原报告解密失败，请重新登录后再试。");
      });
      return;
    }
    if (report.attachmentHref) {
      window.open(report.attachmentHref, "_blank", "noopener");
      return;
    }
    showToast("这份报告暂时没有可查看的原件。");
  }

  function renderReportArchive() {
    const container = document.getElementById("reportArchivePanel");
    if (!container) return;
    if (!dedicatedReportPage) {
      container.innerHTML = "";
      container.hidden = true;
      return;
    }
    const reports = [...(activeProfile?.reports || [])].sort((a, b) => a.date.localeCompare(b.date));
    if (!reports.length) {
      const reportOwner = (dataset.profiles || [])
        .filter((profile) => profile.id !== activeProfile?.id && (profile.reports || []).length)
        .sort((a, b) => (b.reports?.length || 0) - (a.reports?.length || 0))[0];
      if (!reportOwner) {
        container.innerHTML = "";
        container.hidden = true;
        return;
      }
      const ownerName = reportOwner.profile?.personName || reportOwner.name || "该人员";
      const latestDate = [...reportOwner.reports].sort((a, b) => b.date.localeCompare(a.date))[0]?.date || "";
      container.hidden = false;
      container.innerHTML = `
        <button class="report-owner-shortcut" type="button" data-open-report-owner="${esc(reportOwner.id)}">
          <span class="report-owner-icon">报</span>
          <span><strong>${esc(ownerName)} · ${reportOwner.reports.length} 份年度体检报告</strong><small>${esc(latestDate)} 最新 · 当前正在查看${esc(activeProfile?.profile?.personName || activeProfile?.name || "其他人员")}，点击切换到${esc(ownerName)}查看原报告与历年对比</small></span>
          <b>查看报告档案 →</b>
        </button>`;
      container.querySelector("[data-open-report-owner]")?.addEventListener("click", () => {
        switchProfile(reportOwner.id);
        setTimeout(() => document.getElementById("reportArchive")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      });
      return;
    }
    container.hidden = false;
    const ascendingReports = reports;
    const descendingReports = [...reports].reverse();
    const latestReport = descendingReports[0];
    const examByDate = new Map((activeProfile?.exams || []).map((exam) => [exam.date, exam]));
    const comparisonMetrics = (activeProfile?.reportComparisonMetricIds || [])
      .map((id) => activeProfile.metrics.find((metric) => metric.id === id))
      .filter(Boolean);
    const findings = [
      ["thyroid", "甲状腺"],
      ["lung", "肺部与胸部"],
      ["liver", "肝脏"],
      ["bloodPressure", "血压"],
      ["heart", "心脏与心电图"],
      ["kidney", "肾脏"],
      ["prostate", "前列腺"],
      ["carotid", "颈动脉"],
      ["gallbladderPancreas", "胆囊 / 胰腺 / 脾脏"],
      ["oral", "口腔"],
    ];

    container.innerHTML = `
      <section class="report-archive" id="reportArchive">
        <div class="report-archive-head">
          <div>
            <span class="report-archive-kicker">ANNUAL HEALTH REPORTS</span>
            <h2>${esc(activeProfile?.profile?.personName || activeProfile?.name || "当前人员")}的体检报告档案</h2>
            <p>${reports.length} 份年度报告已归档，原报告可随时查看；下方可横向比较核心化验值与历年影像发现。</p>
          </div>
          <div class="report-archive-latest">
            <span>最近体检</span>
            <strong>${esc(latestReport.date)}</strong>
            <small>${esc(latestReport.institution || "体检机构")}</small>
          </div>
        </div>

        <div class="report-card-grid">
          ${descendingReports.map((report, index) => `
            <article class="report-card ${index === 0 ? "latest" : ""}">
              <div class="report-card-top">
                <span class="report-year">${esc(report.date.slice(0, 4))}</span>
                <span class="report-status">${index === 0 ? "最新报告" : `${esc(report.abnormalCount || 0)} 项关注`}</span>
              </div>
              <h3>${esc(report.title)}</h3>
              <p class="report-meta">${esc(report.date)} · ${esc(report.institution || "体检机构")}${report.pages ? ` · ${report.pages} 页` : ""}</p>
              <p class="report-summary">${esc(report.summary)}</p>
              <div class="report-highlights">
                ${(report.highlights || []).map((item) => `
                  <span class="report-highlight ${item.tone === "high" ? "attention" : "normal"}">
                    <small>${esc(item.label)}</small>
                    <strong>${esc(item.value)} <i>${esc(item.unit || "")}</i></strong>
                  </span>`).join("")}
              </div>
              ${window.HealthReportArchive?.open
                ? `<button class="report-open-button" type="button" data-report-open="${esc(report.id)}">
                    <span>浏览器打开原报告 PDF</span><b>↗</b>
                  </button>`
                : `<a class="report-open-button" href="${esc(report.attachmentHref || "#")}" target="_blank" rel="noopener">
                    <span>浏览器打开原报告 PDF</span><b>↗</b>
                  </a>`}
            </article>`).join("")}
        </div>

        ${comparisonMetrics.length ? `
          <section class="report-compare-card">
            <header class="report-compare-head">
              <div>
                <span class="report-archive-kicker">TREND COMPARISON</span>
                <h3>${ascendingReports.length} 份报告核心指标对比</h3>
                <p>按报告日期由早到晚排列；最新一列计算与上一次报告的差值，异常结果自动标色。</p>
              </div>
            </header>
            <div class="report-table-scroll">
              <table class="report-compare-table">
                <thead>
                  <tr>
                    <th>指标</th>
                    ${ascendingReports.map((report, index) => `<th class="${index === ascendingReports.length - 1 ? "latest-col" : ""}">${esc(report.date)}</th>`).join("")}
                    <th>最新变化</th>
                  </tr>
                </thead>
                <tbody>
                  ${comparisonMetrics.map((metric) => {
                    const cells = ascendingReports.map((report, index) => {
                      const raw = examByDate.get(report.date)?.values?.[metric.id]?.value;
                      const status = getStatus(metric, raw);
                      const present = status.code !== "missing";
                      return `<td class="${index === ascendingReports.length - 1 ? "latest-col" : ""}">
                        <span class="report-value ${present ? status.code : "missing"}">
                          <strong>${present ? esc(formatValue(metric, raw)) : "—"}</strong>
                          <small>${present ? `${esc(metric.unit || "")}${status.code !== "normal" && status.code !== "neutral" ? ` · ${esc(status.label)}` : ""}` : "未记录"}</small>
                        </span>
                      </td>`;
                    }).join("");
                    const latest = examByDate.get(ascendingReports.at(-1).date)?.values?.[metric.id]?.value;
                    const previous = ascendingReports.length > 1
                      ? examByDate.get(ascendingReports.at(-2).date)?.values?.[metric.id]?.value
                      : null;
                    const delta = Number.isFinite(Number(latest)) && Number.isFinite(Number(previous)) ? Number(latest) - Number(previous) : null;
                    return `<tr>
                      <th scope="row"><i style="--metric-color:${esc(metric.color || "var(--primary)")}"></i><span><strong>${esc(metric.name)}</strong><small>${esc(referenceText(metric))} ${esc(metric.unit || "")}</small></span></th>
                      ${cells}
                      <td class="report-delta">${delta === null ? "—" : `<strong class="${delta > 0 ? "up" : delta < 0 ? "down" : ""}">${delta > 0 ? "+" : ""}${esc(formatNumber(delta, 2))}</strong><small>${esc(metric.unit || "")}</small>`}</td>
                    </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>
          </section>` : ""}

        <section class="report-finding-card">
          <header class="report-compare-head">
            <div>
              <span class="report-archive-kicker">FINDINGS OVER TIME</span>
              <h3>重点发现演变</h3>
              <p>把各年度报告中的影像、超声和专科结论放在同一条时间线上，便于复查时快速对照。</p>
            </div>
          </header>
          <div class="report-table-scroll">
            <table class="report-finding-table">
              <thead><tr><th>检查部位</th>${ascendingReports.map((report) => `<th>${esc(report.date.slice(0, 4))}</th>`).join("")}</tr></thead>
              <tbody>
                ${findings.map(([key, label]) => `
                  <tr>
                    <th scope="row">${esc(label)}</th>
                    ${ascendingReports.map((report) => {
                      const finding = report.findings?.[key] || "未本次检查";
                      const silent = /未本次检查|未见明显异常|未发现明显异常/.test(finding);
                      return `<td><span class="finding-text ${silent ? "calm" : "attention"}">${esc(finding)}</span></td>`;
                    }).join("")}
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </section>`;

    container.querySelectorAll("[data-report-open]").forEach((button) => {
      button.addEventListener("click", () => {
        const report = reports.find((item) => item.id === button.dataset.reportOpen);
        if (report) openReportAttachment(report);
      });
    });
  }

  function renderMetricPicker() {
    const container = document.getElementById("metricPickerPanel");
    if (!container || dedicatedReportPage) return;
    const categories = (activeProfile?.categories || [])
      .filter((category) => !category.hidden)
      .map((category) => ({
        category,
        metrics: (activeProfile?.metrics || []).filter(
          (metric) => metric.categoryId === category.id && !metric.hidden
        ),
      }))
      .filter((group) => group.metrics.length);
    const optionCount = categories.reduce((sum, group) => sum + group.metrics.length, 0);
    const availableIds = new Set(categories.flatMap((group) => group.metrics.map((metric) => metric.id)));
    const selectedCount = [...selectedMetricIds].filter((id) => availableIds.has(id)).length;

    container.innerHTML = `
      <div class="metric-picker-head">
        <div>
          <span class="metric-picker-kicker">指标勾选</span>
          <h2>先选择要持续查看的指标</h2>
          <p>在这里按分类勾选，再点击“显示已勾选”；下方指标表格不再放置复选框。</p>
        </div>
        <div class="metric-picker-head-actions">
          <span class="metric-picker-count">已选择 <strong id="metricPickerCount">${selectedCount}</strong> / ${optionCount} 项</span>
          <button class="ghost-button metric-picker-toggle" type="button" id="toggleMetricPickerButton" aria-expanded="${ui.metricPickerOpen}">
            ${ui.metricPickerOpen ? "收起指标勾选" : "设置勾选指标"}
          </button>
        </div>
      </div>
      ${ui.metricPickerOpen ? `
        <div class="metric-picker-body">
          <div class="metric-picker-tools">
            <label class="metric-picker-search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 4a6.5 6.5 0 1 1-4.6 11.1L2.8 18.2 1.4 16.8l3.1-3.1A6.5 6.5 0 0 1 10.5 4Zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"/></svg>
              <input id="metricPickerSearch" type="search" placeholder="搜索指标或分类…" autocomplete="off" />
            </label>
            <button class="ghost-button" type="button" id="metricPickerSelectVisible">全选当前结果</button>
            <button class="ghost-button" type="button" id="metricPickerClear">清空勾选</button>
            <button class="action-button metric-picker-apply" type="button" id="metricPickerApply">显示已勾选并收起</button>
          </div>
          <div class="metric-picker-groups">
            ${categories.map(({ category, metrics }) => `
              <section class="metric-picker-group" data-picker-group data-group-name="${esc(category.name.toLowerCase())}">
                <header>
                  <span><i style="background:${esc(category.color)}"></i><strong>${esc(category.name)}</strong></span>
                  <small>${metrics.length} 项</small>
                </header>
                <div class="metric-picker-options">
                  ${metrics.map((metric) => {
                    const selected = selectedMetricIds.has(metric.id);
                    const recordCount = (activeProfile?.exams || []).filter((exam) => {
                      const value = valueOf(exam, metric.id);
                      return value !== undefined && value !== null && String(value).trim() !== "";
                    }).length;
                    const searchText = `${category.name} ${metric.name} ${metric.unit || ""}`.toLowerCase();
                    return `<label class="metric-picker-option ${selected ? "selected" : ""}" data-picker-option data-search-text="${esc(searchText)}">
                      <input type="checkbox" data-picker-metric="${esc(metric.id)}" ${selected ? "checked" : ""} />
                      <span class="metric-picker-checkmark" aria-hidden="true"></span>
                      <span class="metric-picker-option-copy">
                        <strong>${esc(metric.name)}</strong>
                        <small>${esc(metric.unit || "无单位")} · ${recordCount ? `${recordCount} 次记录` : "暂无记录"}</small>
                      </span>
                    </label>`;
                  }).join("")}
                </div>
              </section>`).join("")}
          </div>
        </div>` : ""}`;

    const refreshControls = () => {
      const count = [...selectedMetricIds].filter((id) => availableIds.has(id)).length;
      const pickerCount = document.getElementById("metricPickerCount");
      if (pickerCount) pickerCount.textContent = String(count);
      updateMetricFilterControls();
    };

    const rerenderFilteredMatrices = () => {
      const visibleData = visibleCategoryData();
      renderCategoryNav(visibleData);
      renderMatrices(visibleData);
    };

    container.querySelector("#toggleMetricPickerButton")?.addEventListener("click", () => {
      ui.metricPickerOpen = !ui.metricPickerOpen;
      renderMetricPicker();
      if (ui.metricPickerOpen) {
        setTimeout(() => document.getElementById("metricPickerSearch")?.focus(), 30);
      }
    });

    if (!ui.metricPickerOpen) return;

    container.querySelectorAll("[data-picker-metric]").forEach((input) => {
      input.addEventListener("change", () => {
        const metricId = input.dataset.pickerMetric;
        if (input.checked) selectedMetricIds.add(metricId);
        else selectedMetricIds.delete(metricId);
        input.closest("[data-picker-option]")?.classList.toggle("selected", input.checked);
        persistSelectedMetrics();
        refreshControls();
        if (ui.onlySelected) rerenderFilteredMatrices();
      });
    });

    const search = container.querySelector("#metricPickerSearch");
    search?.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      container.querySelectorAll("[data-picker-group]").forEach((group) => {
        let visibleCount = 0;
        group.querySelectorAll("[data-picker-option]").forEach((option) => {
          const matched = !query || option.dataset.searchText.includes(query);
          option.hidden = !matched;
          if (matched) visibleCount += 1;
        });
        group.hidden = visibleCount === 0;
      });
    });

    container.querySelector("#metricPickerSelectVisible")?.addEventListener("click", () => {
      container.querySelectorAll("[data-picker-option]:not([hidden]) [data-picker-metric]").forEach((input) => {
        input.checked = true;
        input.closest("[data-picker-option]")?.classList.add("selected");
        selectedMetricIds.add(input.dataset.pickerMetric);
      });
      persistSelectedMetrics();
      refreshControls();
      if (ui.onlySelected) rerenderFilteredMatrices();
    });

    container.querySelector("#metricPickerClear")?.addEventListener("click", () => {
      selectedMetricIds.clear();
      container.querySelectorAll("[data-picker-metric]").forEach((input) => {
        input.checked = false;
        input.closest("[data-picker-option]")?.classList.remove("selected");
      });
      persistSelectedMetrics();
      refreshControls();
      if (ui.onlySelected) rerenderFilteredMatrices();
    });

    container.querySelector("#metricPickerApply")?.addEventListener("click", () => {
      if (selectedMetricIds.size === 0) {
        showToast("请先勾选需要显示的指标", "error");
        return;
      }
      ui.onlySelected = true;
      ui.metricPickerOpen = false;
      updateUrl();
      rerenderFilteredMatrices();
      renderMetricPicker();
      updateMetricFilterControls();
      showToast(`已显示勾选的 ${selectedMetricIds.size} 项指标`);
    });
  }

  function renderAll() {
    activeProfile = getActiveProfile();
    if (dedicatedReportPage) document.title = "体检报告 · 家庭健康看板";
    dataset.categories = activeProfile?.categories || [];
    dataset.metrics = activeProfile?.metrics || [];
    dataset.exams = activeProfile?.exams || [];
    dataset.profile = activeProfile?.profile || { name: "我的健康档案", personName: "本人" };
    renderProfileTabs();
    renderReportArchive();
    renderDateFilter();
    renderMetricPicker();
    const visibleData = visibleCategoryData();
    renderCategoryNav(visibleData);
    renderMatrices(visibleData);
    renderTrendSection();
    document.getElementById("searchInput").value = ui.search;
    document.getElementById("onlyRecordedToggle").checked = ui.onlyRecorded;
    updateMetricFilterControls();
    document.querySelectorAll("[data-order]").forEach((button) => button.classList.toggle("active", button.dataset.order === ui.order));
  }

  function switchProfile(profileId) {
    const target = dataset.profiles.find((profile) => profile.id === profileId);
    if (!target) return;
    persistSelectedMetrics();
    dataset.activeProfileId = target.id;
    dataset.profile = target.profile;
    dataset.categories = target.categories;
    dataset.metrics = target.metrics;
    dataset.exams = target.exams;
    resetDateFilter();
    ui.trendMetricId = "";
    ui.onlySelected = false;
    ui.onlyAbnormal = false;
    ui.metricPickerOpen = false;
    syncSelectedMetricsForActiveProfile();
    saveDataset();
    updateUrl();
    renderAll();
    showToast(`已切换到 ${target.name} 的分类指标数据`);
  }

  function saveDataset() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataset));
      localStorage.setItem(THEME_KEY, ui.theme);
    } catch (error) {
      showToast("浏览器本地存储空间不足，切换未保存。");
    }
  }

  function updateUrl() {
    const next = new URLSearchParams();
    next.set("profile", dataset.activeProfileId);
    if (dedicatedReportPage) next.set("view", "reports");
    if (ui.order === "desc") next.set("order", "desc");
    if (ui.onlyRecorded) next.set("recorded", "1");
    if (ui.onlySelected) next.set("selected", "1");
    if (ui.onlyAbnormal) next.set("abnormal", "1");
    try {
      history.replaceState(null, "", `${window.location.pathname}?${next.toString()}`);
    } catch {
      // Local file URLs may restrict history changes; the page state still works.
    }
  }

  function exportCurrentView() {
    const visibleData = visibleCategoryData();
    if (!visibleData.length) {
      showToast("当前筛选条件下没有可导出的数据。");
      return;
    }
    const rows = [["分类", "指标名称", "单位", "参考范围", "体检日期", "数值", "状态"]];
    visibleData.forEach(({ category, metrics, dates }) => {
      metrics.forEach((metric) => {
        if (!dates.length) {
          rows.push([category.name, metric.name, metric.unit, referenceText(metric), "", "", "未记录"]);
          return;
        }
        dates.forEach((date) => {
          const exam = (activeProfile?.exams || []).find((item) => item.date === date);
          const value = exam ? valueOf(exam, metric.id) : undefined;
          const status = getStatus(metric, value);
          rows.push([
            category.name,
            metric.name,
            metric.unit,
            referenceText(metric),
            date,
            status.code === "missing" ? "" : formatValue(metric, value),
            status.label,
          ]);
        });
      });
    });
    const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
    const filename = `${activeProfile?.name || "当前档案"}-分类指标数据-${ui.order === "asc" ? "由早到晚" : "由新到旧"}.csv`;
    downloadBlob(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }), filename);
    showToast(`已导出 ${rows.length - 1} 条分类指标数据`);
  }

  function csvCell(value) {
    const text = String(value ?? "");
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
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

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function bindEvents() {
    document.getElementById("profileTabs").addEventListener("click", (event) => {
      const button = event.target.closest("[data-profile-tab]");
      if (button) switchProfile(button.dataset.profileTab);
    });
    document.getElementById("searchInput").addEventListener("input", (event) => {
      ui.search = event.target.value;
      const visibleData = visibleCategoryData();
      renderCategoryNav(visibleData);
      renderMatrices(visibleData);
    });
    document.getElementById("onlyRecordedToggle").addEventListener("change", (event) => {
      ui.onlyRecorded = event.target.checked;
      updateUrl();
      const visibleData = visibleCategoryData();
      renderCategoryNav(visibleData);
      renderMatrices(visibleData);
    });
    document.getElementById("onlySelectedToggle").addEventListener("change", (event) => {
      ui.onlySelected = event.target.checked;
      updateUrl();
      const visibleData = visibleCategoryData();
      renderCategoryNav(visibleData);
      renderMatrices(visibleData);
      renderMetricPicker();
      updateMetricFilterControls();
    });
    document.getElementById("onlyAbnormalToggle").addEventListener("change", (event) => {
      ui.onlyAbnormal = event.target.checked;
      updateUrl();
      const visibleData = visibleCategoryData();
      renderCategoryNav(visibleData);
      renderMatrices(visibleData);
      updateMetricFilterControls();
    });
    document.getElementById("clearSelectedMetricsButton").addEventListener("click", () => {
      selectedMetricIds.clear();
      persistSelectedMetrics();
      updateMetricFilterControls();
      const visibleData = visibleCategoryData();
      renderCategoryNav(visibleData);
      renderMatrices(visibleData);
      renderMetricPicker();
      showToast("已清空勾选指标");
    });
    document.querySelectorAll("[data-order]").forEach((button) => {
      button.addEventListener("click", () => {
        ui.order = button.dataset.order;
        updateUrl();
        const visibleData = visibleCategoryData();
        renderCategoryNav(visibleData);
        renderMatrices(visibleData);
        document.querySelectorAll("[data-order]").forEach((item) => item.classList.toggle("active", item === button));
      });
    });
    document.getElementById("exportCsvButton").addEventListener("click", exportCurrentView);
    window.addEventListener?.("scroll", scheduleStickyMatrixHeader, { passive: true });
    window.addEventListener?.("resize", scheduleStickyMatrixHeader);
    document.addEventListener?.("scroll", scheduleStickyMatrixHeader, { capture: true, passive: true });
  }

  function updateMetricFilterControls() {
    const selectedToggle = document.getElementById("onlySelectedToggle");
    const abnormalToggle = document.getElementById("onlyAbnormalToggle");
    const count = document.getElementById("selectedMetricCount");
    const clearButton = document.getElementById("clearSelectedMetricsButton");
    if (selectedToggle) selectedToggle.checked = ui.onlySelected;
    if (abnormalToggle) abnormalToggle.checked = ui.onlyAbnormal;
    if (count) count.textContent = String(selectedMetricIds.size);
    if (clearButton) {
      clearButton.disabled = selectedMetricIds.size === 0;
      clearButton.setAttribute("aria-disabled", String(selectedMetricIds.size === 0));
    }
  }

  function scheduleStickyMatrixHeader() {
    const frame = window.requestAnimationFrame || globalThis.requestAnimationFrame;
    const cancel = window.cancelAnimationFrame || globalThis.cancelAnimationFrame;
    if (!frame) return;
    if (stickyHeaderFrame && cancel) cancel(stickyHeaderFrame);
    stickyHeaderFrame = frame(() => {
      stickyHeaderFrame = 0;
      updateStickyMatrixHeader();
    });
  }

  function ensureStickyMatrixBar() {
    if (stickyMatrixBar) return stickyMatrixBar;
    stickyMatrixBar = document.createElement("div");
    stickyMatrixBar.id = "matrixStickyHeader";
    stickyMatrixBar.className = "matrix-sticky-header";
    stickyMatrixBar.setAttribute("aria-hidden", "true");
    stickyMatrixBar.hidden = true;
    document.body.appendChild(stickyMatrixBar);
    return stickyMatrixBar;
  }

  function buildStickyMatrixHeader(scroller, table) {
    const bar = ensureStickyMatrixBar();
    const head = table.querySelector("thead");
    if (!head) return;
    const widths = [...head.querySelectorAll("th")].map((cell) => cell.getBoundingClientRect().width);
    const cloneTable = table.cloneNode(false);
    cloneTable.classList.add("matrix-sticky-table");
    cloneTable.style.width = `${table.scrollWidth}px`;
    const cloneHead = head.cloneNode(true);
    [...cloneHead.querySelectorAll("th")].forEach((cell, index) => {
      const width = widths[index];
      if (width) {
        cell.style.width = `${width}px`;
        cell.style.minWidth = `${width}px`;
        cell.style.maxWidth = `${width}px`;
      }
    });
    cloneTable.appendChild(cloneHead);
    bar.replaceChildren(cloneTable);
    stickyMatrixSource = table;
  }

  function updateStickyMatrixHeader() {
    const scrollers = [...document.querySelectorAll(".matrix-card .table-scroll")];
    if (!scrollers.length) {
      if (stickyMatrixBar) stickyMatrixBar.hidden = true;
      stickyMatrixSource = null;
      return;
    }
    const topbar = document.querySelector(".topbar.site-topbar");
    const stickyTop = topbar && getComputedStyle(topbar).position === "sticky"
      ? Math.max(0, Math.round(topbar.getBoundingClientRect().bottom))
      : 0;
    let activeScroller = null;
    for (const scroller of scrollers) {
      const rect = scroller.getBoundingClientRect();
      const headHeight = scroller.querySelector("thead")?.getBoundingClientRect().height || 0;
      if (rect.top <= stickyTop && rect.bottom > stickyTop + headHeight) {
        activeScroller = scroller;
        break;
      }
    }
    const bar = ensureStickyMatrixBar();
    if (!activeScroller) {
      bar.hidden = true;
      stickyMatrixSource = null;
      return;
    }
    const table = activeScroller.querySelector(".matrix-table");
    const head = table?.querySelector("thead");
    if (!table || !head) {
      bar.hidden = true;
      return;
    }
    if (stickyMatrixSource !== table || !bar.querySelector(".matrix-sticky-table")) {
      buildStickyMatrixHeader(activeScroller, table);
    }
    const rect = activeScroller.getBoundingClientRect();
    const headHeight = head.getBoundingClientRect().height;
    bar.hidden = false;
    bar.style.top = `${stickyTop}px`;
    bar.style.left = `${Math.max(0, rect.left)}px`;
    bar.style.width = `${Math.min(window.innerWidth - Math.max(0, rect.left), rect.width)}px`;
    bar.style.height = `${headHeight}px`;
    const cloneTable = bar.querySelector(".matrix-sticky-table");
    if (cloneTable) {
      cloneTable.style.transform = `translateX(${-activeScroller.scrollLeft}px)`;
      const metricHead = cloneTable.querySelector("th.metric-h");
      if (metricHead) metricHead.style.transform = `translateX(${activeScroller.scrollLeft}px)`;
    }
  }

  function init() {
    applyTheme(ui.theme);
    bindEvents();
    renderAll();
    updateUrl();
  }

  init();
})();
