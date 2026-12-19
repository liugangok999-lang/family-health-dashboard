(() => {
  "use strict";

  const STORAGE_KEY = "body-metrics-dashboard-v1";
  const THEME_KEY = "body-metrics-dashboard-theme";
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
  const ui = {
    profileId: "",
    order: params.get("order") === "desc" ? "desc" : "asc",
    search: "",
    onlyRecorded: params.get("recorded") === "1",
    theme: localStorage.getItem(THEME_KEY) || "oat",
  };

  let dataset = loadDataset();
  let activeProfile = getActiveProfile();

  function loadDataset() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (window.MIGRATED_DATA && parsed.isDemo && !parsed.datasetVersion && window.MIGRATED_DATA.datasetVersion) {
          return normalizeDataset(window.MIGRATED_DATA);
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
      values: item.values && typeof item.values === "object" ? item.values : {},
    })).filter((item) => /^\d{4}-\d{2}-\d{2}$/.test(item.date));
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
      }];
    }
    const requestedId = params.get("profile");
    const activeId = profiles.some((profile) => profile.id === requestedId)
      ? requestedId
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
      isDemo: Boolean(next.isDemo),
      createdAt: next.createdAt || new Date().toISOString(),
      migration: next.migration || null,
    };
  }

  function numberOrNull(value) {
    if (value === "" || value === null || value === undefined) return null;
    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  }

  function getActiveProfile() {
    return dataset.profiles.find((profile) => profile.id === dataset.activeProfileId) || dataset.profiles[0] || null;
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
    container.innerHTML = dataset.profiles.map((profile) => {
      const active = profile.id === dataset.activeProfileId;
      const name = profile.profile?.personName || profile.name || "未命名";
      return `<button class="profile-tab ${active ? "active" : ""}" type="button" data-profile-tab="${esc(profile.id)}" aria-pressed="${active}">
        <span class="profile-tab-avatar" aria-hidden="true">${esc(name.slice(0, 1))}</span>
        <span>${esc(name)}</span>
      </button>`;
    }).join("");
  }

  function categoryDates(categoryId) {
    if (!activeProfile) return [];
    const category = activeProfile.categories.find((item) => item.id === categoryId);
    if (!category || category.hidden) return [];
    const metricIds = activeProfile.metrics.filter((metric) => metric.categoryId === categoryId && !metric.hidden).map((metric) => metric.id);
    const dates = new Set();
    activeProfile.exams.forEach((exam) => {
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
    return activeProfile.categories.filter((category) => !category.hidden).map((category) => {
      const categoryMatches = query && category.name.toLowerCase().includes(query);
      const sourceMetrics = activeProfile.metrics.filter((metric) => metric.categoryId === category.id && !metric.hidden);
      let metrics = sourceMetrics;
      if (query && !categoryMatches) {
        metrics = sourceMetrics.filter((metric) => {
          return `${metric.name} ${metric.unit} ${metric.description || ""}`.toLowerCase().includes(query);
        });
      }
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
      const hasFilters = ui.search.trim() || ui.onlyRecorded;
      container.innerHTML = `
        <div class="global-empty">
          <div class="empty-category-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v3H4V5Zm0 5h16v9H4v-9Zm3 3v2h4v-2H7Zm6 0v2h4v-2h-4Z"/></svg>
          </div>
          <h2>${hasFilters ? "没有符合条件的指标" : "当前档案还没有分类指标"}</h2>
          <p>${hasFilters ? "可以清空搜索词，或关闭“只看有记录的指标”。" : "可以先去“数据维护”新增体检或导入资料，再回来查看全部指标。"}</p>
        </div>`;
      return;
    }
    container.innerHTML = visibleData.map(({ category, metrics, dates }) => renderCategoryCard(category, metrics, dates)).join("");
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

  function renderAll() {
    activeProfile = getActiveProfile();
    dataset.categories = activeProfile?.categories || [];
    dataset.metrics = activeProfile?.metrics || [];
    dataset.exams = activeProfile?.exams || [];
    dataset.profile = activeProfile?.profile || { name: "我的健康档案", personName: "本人" };
    renderProfileTabs();
    const visibleData = visibleCategoryData();
    renderCategoryNav(visibleData);
    renderMatrices(visibleData);
    document.getElementById("searchInput").value = ui.search;
    document.getElementById("onlyRecordedToggle").checked = ui.onlyRecorded;
    document.querySelectorAll("[data-order]").forEach((button) => button.classList.toggle("active", button.dataset.order === ui.order));
  }

  function switchProfile(profileId) {
    const target = dataset.profiles.find((profile) => profile.id === profileId);
    if (!target) return;
    dataset.activeProfileId = target.id;
    dataset.profile = target.profile;
    dataset.categories = target.categories;
    dataset.metrics = target.metrics;
    dataset.exams = target.exams;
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
    if (ui.order === "desc") next.set("order", "desc");
    if (ui.onlyRecorded) next.set("recorded", "1");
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
  }

  function init() {
    applyTheme(ui.theme);
    bindEvents();
    renderAll();
    updateUrl();
  }

  init();
})();
