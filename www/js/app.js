const STORAGE_AVATAR = "passport_avatar_data_url";
const STORAGE_NAME = "passport_employee_name";
const STORAGE_ID = "passport_employee_id";

/** 与界面示例一致，可按需修改；右侧除姓名外的字段写在 index.html #passFields */
const employee = {
  headerMonth: "04",
  employeeId: "F1338341",
  name: "黃錦榮",
};

const defaultAvatarSvg = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
    <rect fill="#1b5e20" width="128" height="128"/>
    <circle fill="#a5d6a7" cx="64" cy="50" r="24"/>
    <ellipse fill="#a5d6a7" cx="64" cy="118" rx="40" ry="42"/>
  </svg>`
);
const DEFAULT_AVATAR = `data:image/svg+xml,${defaultAvatarSvg}`;

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatNow(d = new Date()) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(
    d.getMinutes()
  )}:${pad2(d.getSeconds())}`;
}

function loadProfileFromStorage() {
  try {
    const n = localStorage.getItem(STORAGE_NAME);
    const i = localStorage.getItem(STORAGE_ID);
    if (n != null && String(n).trim()) employee.name = String(n).trim();
    if (i != null && String(i).trim()) employee.employeeId = String(i).trim();
  } catch {
    /* ignore */
  }
}

/** 右侧「Họ tên/姓名」值与 employee.name 同步（其余行固定在 index.html） */
function renderFields() {
  const el = document.getElementById("passFieldNameValue");
  if (el) el.textContent = employee.name;
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * @param {string} dataUrl
 * @param {number} maxEdge
 * @param {number} quality
 * @returns {Promise<string>}
 */
function downscaleDataUrl(dataUrl, maxEdge, quality) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      try {
        let { width, height } = image;
        const scale = Math.min(1, maxEdge / Math.max(width, height));
        width = Math.round(width * scale);
        height = Math.round(height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("no canvas"));
          return;
        }
        ctx.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      } catch (e) {
        reject(e);
      }
    };
    image.onerror = () => reject(new Error("load fail"));
    image.src = dataUrl;
  });
}

function loadAvatar() {
  const img = document.getElementById("avatarImg");
  if (!img) return;
  try {
    const saved = localStorage.getItem(STORAGE_AVATAR);
    img.src = saved && saved.startsWith("data:") ? saved : DEFAULT_AVATAR;
  } catch {
    img.src = DEFAULT_AVATAR;
  }
}

/**
 * @param {string} dataUrl
 */
function saveAvatar(dataUrl) {
  try {
    localStorage.setItem(STORAGE_AVATAR, dataUrl);
  } catch {
    alert("保存头像失败，图片可能过大。请换一张较小的图片试试。");
    throw new Error("storage");
  }
}

function wireAvatar() {
  const input = document.getElementById("avatarInput");
  const btn = document.getElementById("btnPhoto");
  const img = document.getElementById("avatarImg");
  if (!input || !btn || !img) return;

  btn.addEventListener("click", () => input.click());

  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("请选择图片文件。");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") return;
      downscaleDataUrl(result, 720, 0.82)
        .then((dataUrl) => {
          img.src = dataUrl;
          saveAvatar(dataUrl);
        })
        .catch(() => {
          img.src = result;
          saveAvatar(result);
        });
    };
    reader.readAsDataURL(file);
    input.value = "";
  });
}

function tickClock() {
  const el = document.getElementById("passTime");
  if (!el) return;
  const d = new Date();
  const text = formatNow(d);
  el.textContent = text;
  el.setAttribute("datetime", text.replace(" ", "T"));
}

/** 对齐到整秒边界，再每秒刷新 */
function startClock() {
  tickClock();
  const delay = 1000 - (Date.now() % 1000);
  window.setTimeout(() => {
    tickClock();
    window.setInterval(tickClock, 1000);
  }, delay);
}

function initHeader() {
  const m = employee.headerMonth;
  const monthTitle = `VÉ THÁNG ${m}`;
  const topTitle = document.getElementById("appTopTitle");
  if (topTitle) topTitle.textContent = monthTitle;
  const title = document.getElementById("cardMonthTitle");
  if (title) title.textContent = monthTitle;
  const line = document.getElementById("headerNameLine");
  if (line) line.textContent = `${employee.name}(${employee.employeeId})`;
  const idEl = document.getElementById("ribbonId");
  if (idEl) idEl.textContent = employee.employeeId;
}

/** 底栏蓝条：斜向浅色水印（仅 #wmFooter） */
function watermarkSvgDataUrl(text) {
  const safe = escapeHtml(text);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220">
  <defs>
    <pattern id="wm" width="360" height="220" patternUnits="userSpaceOnUse" patternTransform="rotate(-18 180 110)">
      <text x="10" y="28" fill="rgba(255,255,255,0.55)" font-size="15" font-family="system-ui,sans-serif">${safe}</text>
      <text x="190" y="95" fill="rgba(255,255,255,0.5)" font-size="15" font-family="system-ui,sans-serif">${safe}</text>
      <text x="40" y="165" fill="rgba(255,255,255,0.45)" font-size="15" font-family="system-ui,sans-serif">${safe}</text>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#wm)"/>
</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** 顶蓝条：横向重复 tile（0°） */
function watermarkHeaderHorizontalDataUrl(text) {
  const safe = escapeHtml(text);
  const w = 280;
  const h = 36;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <pattern id="wmHdrH" width="${w}" height="${h}" patternUnits="userSpaceOnUse">
      <text x="10" y="24" fill="rgba(255,255,255,0.34)" font-size="14" font-weight="600" font-family="system-ui,sans-serif">${safe}</text>
      <text x="155" y="24" fill="rgba(255,255,255,0.28)" font-size="14" font-weight="600" font-family="system-ui,sans-serif">${safe}</text>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#wmHdrH)"/>
</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** 绿卡：横向重复 tile */
function watermarkGreenHorizontalDataUrl(text) {
  const safe = escapeHtml(text);
  const w = 300;
  const h = 32;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <pattern id="wmGrnH" width="${w}" height="${h}" patternUnits="userSpaceOnUse">
      <text x="8" y="22" fill="rgba(0,40,10,0.22)" font-size="13" font-weight="600" font-family="system-ui,sans-serif">${safe}</text>
      <text x="165" y="22" fill="rgba(0,40,10,0.17)" font-size="13" font-weight="600" font-family="system-ui,sans-serif">${safe}</text>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#wmGrnH)"/>
</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** 须知白底：横向重复 tile */
function watermarkWarnHorizontalDataUrl(text) {
  const safe = escapeHtml(text);
  const w = 280;
  const h = 30;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <pattern id="wmWrnH" width="${w}" height="${h}" patternUnits="userSpaceOnUse">
      <text x="8" y="21" fill="rgba(0,0,0,0.07)" font-size="12" font-weight="600" font-family="system-ui,sans-serif">${safe}</text>
      <text x="150" y="21" fill="rgba(0,0,0,0.055)" font-size="12" font-weight="600" font-family="system-ui,sans-serif">${safe}</text>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#wmWrnH)"/>
</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** 水印用「姓名(工号)」：工号以 F 开头时仅在水印里改为 f；顶栏 #headerNameLine、丝带 #ribbonId 仍用 employee.employeeId 原样 */
function watermarkEmployeeLabel() {
  const id = String(employee.employeeId ?? "");
  const idWm = id.startsWith("F") ? `f${id.slice(1)}` : id;
  return `${employee.name}(${idWm})`;
}

/** 顶/绿/须知 三处各一整层横向重复；底栏仍为斜向 SVG */
function applyWatermarks() {
  const label = watermarkEmployeeLabel();
  const footerEl = document.getElementById("wmFooter");
  if (footerEl) footerEl.style.backgroundImage = watermarkSvgDataUrl(label);
  const h = document.getElementById("wmBandHeader");
  if (h) {
    h.textContent = "";
    h.style.backgroundImage = watermarkHeaderHorizontalDataUrl(label);
  }
  const g = document.getElementById("wmBandGreen");
  if (g) {
    g.textContent = "";
    g.style.backgroundImage = watermarkGreenHorizontalDataUrl(label);
  }
  const w = document.getElementById("wmBandWarn");
  if (w) {
    w.textContent = "";
    w.style.backgroundImage = watermarkWarnHorizontalDataUrl(label);
  }
}

function openProfileModal() {
  const modal = document.getElementById("profileModal");
  const nameEl = document.getElementById("inputEmployeeName");
  const idEl = document.getElementById("inputEmployeeId");
  if (!modal || !nameEl || !idEl) return;
  nameEl.value = employee.name;
  idEl.value = employee.employeeId;
  modal.classList.add("modal--open");
  modal.setAttribute("aria-hidden", "false");
  nameEl.focus();
}

function closeProfileModal() {
  const modal = document.getElementById("profileModal");
  if (!modal) return;
  modal.classList.remove("modal--open");
  modal.setAttribute("aria-hidden", "true");
}

function saveProfileToStorage() {
  const nameEl = document.getElementById("inputEmployeeName");
  const idEl = document.getElementById("inputEmployeeId");
  const n = nameEl?.value?.trim() ?? "";
  const i = idEl?.value?.trim() ?? "";
  if (!n) {
    alert("请输入姓名。");
    return;
  }
  if (!i) {
    alert("请输入工号。");
    return;
  }
  employee.name = n;
  employee.employeeId = i;
  try {
    localStorage.setItem(STORAGE_NAME, n);
    localStorage.setItem(STORAGE_ID, i);
  } catch {
    alert("保存失败，请重试或清理浏览器存储空间。");
    return;
  }
  initHeader();
  applyWatermarks();
  renderFields();
  closeProfileModal();
}

function wireProfileModal() {
  document.getElementById("btnOpenProfileRibbon")?.addEventListener("click", openProfileModal);
  document.getElementById("btnProfileCancel")?.addEventListener("click", closeProfileModal);
  document.getElementById("profileModalBackdrop")?.addEventListener("click", closeProfileModal);
  document.getElementById("btnProfileSave")?.addEventListener("click", saveProfileToStorage);
  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("profileModal");
    if (e.key === "Escape" && modal?.classList.contains("modal--open")) closeProfileModal();
  });
}

function initClose() {
  document.getElementById("btnClose")?.addEventListener("click", () => {
    if (window.history.length > 1) window.history.back();
    else window.close();
  });
}

function initBrowserBar() {
  document.getElementById("btnBrowserBack")?.addEventListener("click", () => {
    window.history.back();
  });
  document.getElementById("btnBrowserForward")?.addEventListener("click", () => {
    window.history.forward();
  });
  document.getElementById("btnBrowserRefresh")?.addEventListener("click", () => {
    window.location.reload();
  });
  document.getElementById("btnBrowserShare")?.addEventListener("click", async () => {
    const url = window.location.href;
    const title = document.title || "通行证";
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* 用户取消或分享失败 */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      alert("链接已复制到剪贴板。");
    } catch {
      prompt("请手动复制链接：", url);
    }
  });
  document.getElementById("btnBrowserMore")?.addEventListener("click", () => {
    /* 仅占位，与常见 WebView「更多」一致，无额外菜单 */
  });
}

function init() {
  loadProfileFromStorage();
  initHeader();
  renderFields();
  loadAvatar();
  wireAvatar();
  wireProfileModal();
  initClose();
  initBrowserBar();
  startClock();
  applyWatermarks();
}

init();
