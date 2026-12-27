/* ==========================================================
   مختصر طب الأسنان — منطق التفاعل والبحث والحفظ
   ========================================================== */

const STORAGE_SAVED = "dental_digest_saved_ids_v1";
const STORAGE_THEME = "dental_digest_theme_v1";

const state = {
  specialty: "all",
  format: "all",
  sort: "simplicity",
  query: "",
  savedIds: loadSavedIds()
};

const els = {
  statBooksCount: document.getElementById("statBooksCount"),
  statSpecialtiesCount: document.getElementById("statSpecialtiesCount"),
  hubGrid: document.getElementById("hubGrid"),
  showAllFromHubBtn: document.getElementById("showAllFromHubBtn"),
  specialtyBanner: document.getElementById("specialtyBanner"),
  specialtyChips: document.getElementById("specialtyChips"),
  booksGrid: document.getElementById("booksGrid"),
  resultsCount: document.getElementById("resultsCount"),
  clearFiltersBtn: document.getElementById("clearFiltersBtn"),
  emptyState: document.getElementById("emptyState"),
  resetEmptyBtn: document.getElementById("resetEmptyBtn"),
  globalSearch: document.getElementById("globalSearch"),
  searchForm: document.getElementById("searchForm"),
  searchSuggestions: document.getElementById("searchSuggestions"),
  formatFilter: document.getElementById("formatFilter"),
  sortSelect: document.getElementById("sortSelect"),
  comparisonBody: document.getElementById("comparisonBody"),
  bookModal: document.getElementById("bookModal"),
  modalContent: document.getElementById("modalContent"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  savedDrawer: document.getElementById("savedDrawer"),
  savedListBody: document.getElementById("savedListBody"),
  savedCount: document.getElementById("savedCount"),
  openSavedBtn: document.getElementById("openSavedBtn"),
  closeDrawerBtn: document.getElementById("closeDrawerBtn"),
  copyListBtn: document.getElementById("copyListBtn"),
  clearSavedBtn: document.getElementById("clearSavedBtn"),
  themeToggle: document.getElementById("themeToggle"),
  toast: document.getElementById("toast")
};

const SPEC_ICONS = {
  implant: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8l-1 4H9L8 3z"/><path d="M9 11h6"/><path d="M9.5 15h5"/><path d="M10 19h4"/><path d="M12 7v14"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v8M8 12h8"/></svg>`,
  tooth: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 3.5C6.2 3.5 4.5 5.4 4.5 8c0 2.7.9 4.9 1.5 7.4.6 2.3 1.2 4.6 2.6 4.6 1.2 0 1.6-2.2 2-4 .3-1.5.9-2.4 1.4-2.4s1.1.9 1.4 2.4c.4 1.8.8 4 2 4 1.4 0 2-2.3 2.6-4.6.6-2.5 1.5-4.7 1.5-7.4 0-2.6-1.7-4.5-4-4.5-1.3 0-2.3.6-3.5.6s-2.2-.6-3.5-.6z"/></svg>`,
  microscope: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
  zap: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  crown: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>`,
  activity: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  syringe: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
  smile: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`,
  scan: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`
};

function loadSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveIds() {
  try {
    localStorage.setItem(STORAGE_SAVED, JSON.stringify(state.savedIds));
  } catch {
    // ignore storage quota errors
  }
}

function getSpecialty(id) {
  return SPECIALTIES.find((s) => s.id === id) || SPECIALTIES[0];
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderStars(count) {
  return "★".repeat(count) + "☆".repeat(Math.max(0, 5 - count));
}

function buildSearchUrl(book) {
  const q = encodeURIComponent(`${book.title} ${book.author}`);
  return `https://books.google.com/books?q=${q}`;
}

function buildAmazonSampleUrl(book) {
  const q = encodeURIComponent(`${book.title} ${book.author}`);
  return `https://www.amazon.com/s?k=${q}&i=stripbooks`;
}

function buildPublisherUrl(book) {
  const pub = (book.publisher || "").toLowerCase();
  const q = encodeURIComponent(book.title);
  if (pub.includes("wiley")) return `https://www.wiley.com/en-us/search?pq=${q}`;
  if (pub.includes("elsevier")) return `https://www.elsevier.com/search?query=${q}`;
  if (pub.includes("oxford")) return `https://global.oup.com/academic/search?q=${q}`;
  if (pub.includes("quintessence")) return `https://www.quintessence-publishing.com/usa/en/search?q=${q}`;
  if (pub.includes("jaypee")) return `https://www.jaypeebrothers.com/pgDetails.aspx?search=${q}`;
  return buildSearchUrl(book);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, 2400);
}

/* ---------- Theme ---------- */
function initTheme() {
  const stored = localStorage.getItem(STORAGE_THEME);
  const preferred = stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", preferred);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(STORAGE_THEME, next);
  } catch {
    // ignore
  }
}

/* ---------- Rendering ---------- */
function renderStats() {
  els.statBooksCount.textContent = BOOKS.length;
  els.statSpecialtiesCount.textContent = SPECIALTIES.length - 1;
}

function getBookCountsBySpecialty() {
  const counts = {};
  for (const book of BOOKS) {
    counts[book.specialty] = (counts[book.specialty] || 0) + 1;
  }
  return counts;
}

const SPECIALTY_ALIASES = {
  implants: ["زرع", "زراعة", "زراعه", "امبلانت", "implant", "implants", "implantology"],
  general: ["شامل", "طوارئ", "عام", "امتياز", "اكسفورد", "oxford", "emergency", "general"],
  anatomy: ["تشريح", "اناتومي", "مورفولوجي", "نحت", "anatomy", "morphology", "occlusion", "carving"],
  histology: ["انسجة", "أنسجة", "اجنة", "أجنة", "هستو", "histology", "embryology"],
  pathology: ["امراض", "أمراض", "باثو", "تشخيص", "فموي", "pathology", "oral medicine", "diagnosis"],
  operative: ["تحفظي", "علاج تحفظي", "حشو", "حشوات", "كمبوزيت", "operative", "restorative", "conservative"],
  endo: ["عصب", "جذور", "علاج الجذور", "سحب عصب", "اندو", "endodontics", "endo", "root canal"],
  prostho: ["تركيبات", "تيجان", "جسور", "اطقم", "بروستو", "prosthodontics", "prostho", "crown", "bridge", "denture"],
  perio: ["لثة", "لثه", "بيريو", "تنظيف جير", "periodontics", "periodontology", "perio", "gum"],
  surgery: ["جراحة", "جراحه", "خلع", "فكين", "سيرجري", "surgery", "oral surgery", "extraction", "omfs"],
  anesthesia: ["تخدير", "بنج", "ادوية", "أدوية", "فارما", "مسكن", "مضاد", "anesthesia", "pharmacology", "pharm", "drugs"],
  ortho: ["تقويم", "اورثو", "orthodontics", "ortho", "braces"],
  pediatric: ["اطفال", "أطفال", "بيدو", "لبني", "pediatric", "paediatric", "pedodontics", "pedo"],
  radiology: ["اشعة", "أشعة", "اشعه", "بانوراما", "راديولوجي", "radiology", "radiography", "x-ray", "cbct"],
  materials: ["مواد", "ماتيريال", "سيمنت", "سيراميك", "dental materials", "materials", "biomaterials"]
};

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "") // remove Arabic diacritics
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

function getSpecialtyMatchScore(spec, rawQuery) {
  const q = normalizeText(rawQuery);
  if (!q) return 0;

  const qNoAl = q.startsWith("ال") && q.length > 2 ? q.slice(2) : q;
  const arName = normalizeText(spec.name);
  const arNoAl = arName.startsWith("ال") ? arName.slice(2) : arName;
  const enName = normalizeText(spec.en);
  const aliases = (SPECIALTY_ALIASES[spec.id] || []).map(normalizeText);
  const arWords = arName.split(/\s+/).flatMap((w) => (w.startsWith("ال") ? [w, w.slice(2)] : [w]));
  const enWords = enName.split(/\s+/);

  // Highest priority: exact match
  if (arName === q || arNoAl === qNoAl || enName === q || aliases.includes(q)) return 100;
  // Next: starts with query (full name or any word in name)
  if (arName.startsWith(q) || arNoAl.startsWith(qNoAl) || enName.startsWith(q)) return 85;
  if (arWords.some((w) => w.startsWith(q) || w.startsWith(qNoAl))) return 75;
  if (enWords.some((w) => w.startsWith(q))) return 70;
  if (aliases.some((a) => a.startsWith(q) || a.startsWith(qNoAl))) return 65;
  // Lower: contains anywhere
  if (arName.includes(q) || arNoAl.includes(qNoAl) || enName.includes(q)) return 40;
  if (aliases.some((a) => a.includes(q) || a.includes(qNoAl))) return 35;

  return 0;
}

function getMatchingSpecialties(rawQuery) {
  const specs = SPECIALTIES.filter((s) => s.id !== "all");
  const q = normalizeText(rawQuery);
  if (!q) return specs;

  return specs
    .map((spec) => ({ spec, score: getSpecialtyMatchScore(spec, q) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.spec);
}

function renderSearchSuggestions() {
  const q = state.query.trim();
  if (!q) {
    els.searchSuggestions.classList.add("hidden");
    els.searchSuggestions.innerHTML = "";
    return;
  }

  const matched = getMatchingSpecialties(q);
  if (matched.length === 0) {
    els.searchSuggestions.classList.add("hidden");
    els.searchSuggestions.innerHTML = "";
    return;
  }

  els.searchSuggestions.classList.remove("hidden");
  els.searchSuggestions.innerHTML = `
    <span class="suggestion-label">تخصصات مطابقة (${matched.length}):</span>
    ${matched
      .map(
        (spec) => `
          <button type="button" class="suggestion-chip" data-pick-specialty="${spec.id}">
            <span>${escapeHtml(spec.name)}</span>
            <small>${escapeHtml(spec.en)}</small>
          </button>
        `
      )
      .join("")}
  `;
}

function renderHubCards() {
  const counts = getBookCountsBySpecialty();
  const hasQuery = state.query.trim().length > 0;
  const specs = hasQuery
    ? getMatchingSpecialties(state.query)
    : SPECIALTIES.filter((s) => s.id !== "all");

  if (specs.length === 0) {
    els.hubGrid.innerHTML = `
      <div class="empty-state" style="grid-column:1 / -1;padding:28px 18px;">
        <p style="margin:0 0 10px;">لا يوجد تخصص يطابق "<strong>${escapeHtml(state.query.trim())}</strong>"، لكن يمكنك مشاهدة الكتب المطابقة في القسم بالأسفل.</p>
        <button type="button" class="secondary-btn" data-reset-search="true">مسح البحث وإظهار كل التخصصات</button>
      </div>
    `;
    return;
  }

  els.hubGrid.innerHTML = specs
    .map((spec) => {
      const [cA, cB] = spec.colors || ["#0f766e", "#115e59"];
      const count = counts[spec.id] || 0;
      const active = state.specialty === spec.id;
      const icon = SPEC_ICONS[spec.icon] || SPEC_ICONS.grid;
      const badgeText = count === 1 ? "كتاب واحد" : count === 2 ? "كتابان" : `${count} كتب`;

      return `
        <button
          type="button"
          class="hub-card ${active ? "active" : ""}"
          style="--spec-a:${cA}; --spec-b:${cB};"
          data-open-specialty="${spec.id}"
        >
          ${spec.featured ? '<span class="hub-featured-tag">مميّز ★</span>' : ""}
          <div class="hub-card-top">
            <span class="hub-icon">${icon}</span>
            <span class="hub-count">${badgeText}</span>
          </div>
          <strong>${escapeHtml(spec.name)}</strong>
          <span class="hub-en">${escapeHtml(spec.en)}</span>
          <p>${escapeHtml(spec.desc || "")}</p>
        </button>
      `;
    })
    .join("");
}

function renderSpecialtyBanner() {
  if (state.specialty === "all") {
    els.specialtyBanner.classList.add("hidden");
    els.specialtyBanner.innerHTML = "";
    return;
  }

  const spec = getSpecialty(state.specialty);
  const [cA, cB] = spec.colors || ["#0f766e", "#115e59"];
  const starter = spec.starterBookId ? BOOKS.find((b) => b.id === spec.starterBookId) : null;

  els.specialtyBanner.style.setProperty("--spec-a", cA);
  els.specialtyBanner.style.setProperty("--spec-b", cB);
  els.specialtyBanner.classList.remove("hidden");

  els.specialtyBanner.innerHTML = `
    <div class="banner-top">
      <div>
        <span class="banner-eyebrow">${escapeHtml(spec.en)}</span>
        <h3>قسم ${escapeHtml(spec.name)}</h3>
        <p>${escapeHtml(spec.desc || "")}</p>
        ${
          spec.focus && spec.focus.length
            ? `<div class="banner-focus">${spec.focus.map((f) => `<span>${escapeHtml(f)}</span>`).join("")}</div>`
            : ""
        }
      </div>
      <div class="banner-actions">
        ${
          starter
            ? `<button type="button" class="spotlight-btn" data-open-book-direct="${starter.id}">ابدأ بـ: ${escapeHtml(starter.arTitle)}</button>`
            : ""
        }
        <button type="button" class="spotlight-ghost" id="bannerBackAllBtn">كل التخصصات</button>
      </div>
    </div>
    ${
      spec.roadmap && spec.roadmap.length
        ? `
          <div class="banner-roadmap">
            ${spec.roadmap
              .map(
                (r) => `
                  <button type="button" class="roadmap-item" data-open-book-direct="${r.bookId}">
                    <strong>خطوة ${escapeHtml(r.step)}: ${escapeHtml(r.title)}</strong>
                    <small>${escapeHtml(r.note)}</small>
                  </button>
                `
              )
              .join("")}
          </div>
        `
        : ""
    }
  `;

  const backBtn = document.getElementById("bannerBackAllBtn");
  if (backBtn) backBtn.addEventListener("click", () => selectSpecialty("all", false));
}

function selectSpecialty(specId, shouldScroll = true) {
  state.specialty = specId;
  renderHubCards();
  renderSpecialtyChips();
  renderSpecialtyBanner();
  renderBooks();
  if (shouldScroll) {
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderSpecialtyChips() {
  const counts = getBookCountsBySpecialty();
  const hasQuery = state.query.trim().length > 0;
  const visibleSpecs = hasQuery
    ? [SPECIALTIES[0], ...getMatchingSpecialties(state.query)]
    : SPECIALTIES;

  els.specialtyChips.innerHTML = visibleSpecs
    .map((spec) => {
      const count = spec.id === "all" ? BOOKS.length : counts[spec.id] || 0;
      const isActive = state.specialty === spec.id;
      return `
        <button
          type="button"
          class="chip ${isActive ? "active" : ""}"
          role="tab"
          aria-selected="${isActive}"
          data-specialty="${spec.id}"
        >
          <span>${escapeHtml(spec.name)}</span>
          <span class="chip-count">${count}</span>
        </button>
      `;
    })
    .join("");
}

function getFilteredBooks() {
  const q = normalizeText(state.query);
  const matchedSpecIds = q ? new Set(getMatchingSpecialties(q).map((s) => s.id)) : null;

  const filtered = BOOKS.filter((book) => {
    if (state.specialty !== "all" && book.specialty !== state.specialty) return false;
    if (state.format !== "all" && book.format !== state.format) return false;

    if (q) {
      if (matchedSpecIds && matchedSpecIds.has(book.specialty)) return true;
      const spec = getSpecialty(book.specialty);
      const haystack = normalizeText(
        [
          book.title,
          book.arTitle,
          book.author,
          book.publisher,
          book.replaces,
          book.summary,
          book.bestFor,
          spec.name,
          spec.en
        ].join(" ")
      );
      return haystack.includes(q);
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (state.sort === "simplicity") {
      if (b.simplicity !== a.simplicity) return b.simplicity - a.simplicity;
      return a.title.localeCompare(b.title);
    }
    if (state.sort === "specialty") {
      const sA = getSpecialty(a.specialty).name;
      const sB = getSpecialty(b.specialty).name;
      const cmp = sA.localeCompare(sB, "ar");
      return cmp !== 0 ? cmp : b.simplicity - a.simplicity;
    }
    return a.title.localeCompare(b.title);
  });

  return filtered;
}

function renderBooks() {
  const list = getFilteredBooks();
  const hasActiveFilter = state.specialty !== "all" || state.format !== "all" || state.query.trim().length > 0;

  els.resultsCount.textContent = `عرض ${list.length} من أصل ${BOOKS.length} كتاب مبسّط`;
  els.clearFiltersBtn.classList.toggle("hidden", !hasActiveFilter);

  if (list.length === 0) {
    els.booksGrid.innerHTML = "";
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");

  els.booksGrid.innerHTML = list
    .map((book) => {
      const spec = getSpecialty(book.specialty);
      const [cA, cB] = spec.colors || ["#0f766e", "#115e59"];
      const isSaved = state.savedIds.includes(book.id);

      return `
        <article class="book-card" data-id="${book.id}">
          <div class="book-cover" style="--cover-a:${cA}; --cover-b:${cB};">
            <div class="cover-top">
              <span class="spec-pill">${escapeHtml(spec.name)}</span>
              <button
                type="button"
                class="bookmark-btn ${isSaved ? "saved" : ""}"
                data-bookmark="${book.id}"
                aria-label="${isSaved ? "إزالة من قائمتي" : "حفظ في قائمتي"}"
                title="${isSaved ? "محفوظ في قائمتك" : "أضف لقائمة المذاكرة"}"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              </button>
            </div>
            <h3 class="cover-title">${escapeHtml(book.title)}</h3>
          </div>

          <div class="book-body">
            <h4 class="book-ar-title">${escapeHtml(book.arTitle)}</h4>
            <div class="book-meta">
              <span class="book-author">${escapeHtml(book.author)}</span>
            </div>
            <p class="book-reason">${escapeHtml(book.summary)}</p>

            <div class="replaces-note">
              <strong>بديل أخف عن:</strong> <span dir="ltr">${escapeHtml(book.replaces)}</span>
            </div>

            <div class="tag-row">
              <span class="format-tag ${book.format}">${escapeHtml(FORMAT_LABELS[book.format])}</span>
              <span class="simplicity-meter" title="سهولة الفهم والاختصار: ${book.simplicity * 20}%">
                <span>سهولة ${book.simplicity * 20}%</span>
                <span class="simplicity-bar" aria-hidden="true">
                  <span class="simplicity-fill" style="width:${book.simplicity * 20}%;"></span>
                </span>
              </span>
            </div>

            <div class="card-actions">
              <button type="button" class="primary-btn" data-open-modal="${book.id}">التفاصيل والمميزات</button>
              <a
                class="secondary-btn"
                href="${buildSearchUrl(book)}"
                target="_blank"
                rel="noopener noreferrer"
                title="معاينة الكتاب على Google Books"
              >
                معاينة ↗
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderComparisonTable() {
  els.comparisonBody.innerHTML = HEAVY_VS_SIMPLE.map(
    (row) => `
      <tr>
        <td><strong>${escapeHtml(row.specialty)}</strong></td>
        <td><span class="heavy-ref">${escapeHtml(row.heavy)}</span></td>
        <td><span class="easy-ref">${escapeHtml(row.simple)}</span></td>
        <td>${escapeHtml(row.why)}</td>
      </tr>
    `
  ).join("");
}

function updateSavedUI() {
  els.savedCount.textContent = state.savedIds.length;
  const savedBooks = state.savedIds
    .map((id) => BOOKS.find((b) => b.id === id))
    .filter(Boolean);

  if (savedBooks.length === 0) {
    els.savedListBody.innerHTML = `
      <div class="empty-state" style="padding:32px 16px;">
        <div class="empty-icon">🔖</div>
        <h3 style="font-size:1rem;">قائمتك فارغة حالياً</h3>
        <p style="font-size:0.84rem;margin:0;">اضغط على علامة الحفظ بجانب أي كتاب لتجميع خطة مذاكرتك هنا.</p>
      </div>
    `;
    return;
  }

  els.savedListBody.innerHTML = savedBooks
    .map((book) => {
      const spec = getSpecialty(book.specialty);
      return `
        <div class="saved-item">
          <div>
            <strong>${escapeHtml(book.title)}</strong>
            <span>${escapeHtml(spec.name)} • ${escapeHtml(book.arTitle)}</span>
          </div>
          <button type="button" class="remove-btn" data-remove-saved="${book.id}" aria-label="إزالة الكتاب">×</button>
        </div>
      `;
    })
    .join("");
}

/* ---------- Modal & Drawer ---------- */
function openBookModal(bookId) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return;
  const spec = getSpecialty(book.specialty);
  const [cA, cB] = spec.colors || ["#0f766e", "#115e59"];
  const isSaved = state.savedIds.includes(book.id);

  els.modalContent.innerHTML = `
    <div class="modal-hero" style="--cover-a:${cA}; --cover-b:${cB};">
      <span class="spec-pill">${escapeHtml(spec.name)} • ${escapeHtml(FORMAT_LABELS[book.format])}</span>
      <h2 id="modalTitle">${escapeHtml(book.title)}</h2>
      <p>${escapeHtml(book.arTitle)}</p>
    </div>
    <div class="modal-body">
      <div class="modal-info-grid">
        <div class="info-box">
          <span>المؤلف</span>
          <strong dir="ltr">${escapeHtml(book.author)}</strong>
        </div>
        <div class="info-box">
          <span>دار النشر</span>
          <strong dir="ltr">${escapeHtml(book.publisher)}</strong>
        </div>
        <div class="info-box">
          <span>مستوى التبسيط</span>
          <strong class="stars">${renderStars(book.simplicity)}</strong>
        </div>
        <div class="info-box">
          <span>أنسب وقت لقراءته</span>
          <strong>${escapeHtml(book.bestFor)}</strong>
        </div>
      </div>

      <div>
        <h3 style="margin:0 0 6px;font-size:1rem;">لماذا هذا الكتاب تحديداً؟</h3>
        <p style="margin:0;color:var(--text-muted);font-size:0.92rem;">${escapeHtml(book.summary)}</p>
      </div>

      <div class="replaces-note" style="font-size:0.86rem;">
        <strong>بديل مبسّط عن المرجع الضخم:</strong> <span dir="ltr">${escapeHtml(book.replaces)}</span>
      </div>

      <div>
        <h3 style="margin:0 0 4px;font-size:1rem;">أبرز المميزات</h3>
        <ul class="modal-list">
          ${book.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-actions">
        <a
          class="primary-btn"
          href="${buildAmazonSampleUrl(book)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          معاينة العيّنة (Amazon) ↗
        </a>
        <a
          class="secondary-btn"
          href="${buildSearchUrl(book)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Books ↗
        </a>
        <a
          class="secondary-btn"
          href="${buildPublisherUrl(book)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          الناشر الرسمي ↗
        </a>
        <button type="button" class="secondary-btn" data-modal-bookmark="${book.id}">
          ${isSaved ? "✓ محفوظ في قائمتي" : "+ أضف لقائمة المذاكرة"}
        </button>
      </div>
    </div>
  `;

  els.bookModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeBookModal() {
  els.bookModal.classList.add("hidden");
  document.body.style.overflow = "";
}

function openDrawer() {
  updateSavedUI();
  els.savedDrawer.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  els.savedDrawer.classList.add("hidden");
  document.body.style.overflow = "";
}

function toggleSave(bookId) {
  const idx = state.savedIds.indexOf(bookId);
  if (idx >= 0) {
    state.savedIds.splice(idx, 1);
    showToast("تمت إزالة الكتاب من قائمتك");
  } else {
    state.savedIds.push(bookId);
    showToast("تم حفظ الكتاب في قائمة المذاكرة ✓");
  }
  saveIds();
  renderBooks();
  updateSavedUI();
}

function resetFilters() {
  state.specialty = "all";
  state.format = "all";
  state.query = "";
  els.globalSearch.value = "";
  els.formatFilter.value = "all";
  renderSearchSuggestions();
  renderHubCards();
  renderSpecialtyChips();
  renderSpecialtyBanner();
  renderBooks();
}

function handleSearchInput(value) {
  state.query = value;
  // If user clears the search box completely, restore full default site view & order
  if (!value.trim()) {
    state.specialty = "all";
  } else if (state.specialty !== "all") {
    const matched = getMatchingSpecialties(value);
    if (matched.length > 0 && !matched.some((s) => s.id === state.specialty)) {
      state.specialty = "all";
    }
  }
  renderSearchSuggestions();
  renderHubCards();
  renderSpecialtyChips();
  renderSpecialtyBanner();
  renderBooks();
}

function handleSearchSubmit() {
  const q = state.query.trim();
  if (!q) {
    resetFilters();
    return;
  }

  const matched = getMatchingSpecialties(q);
  if (matched.length === 1) {
    // Only one specialty matches: open that specialty directly!
    selectSpecialty(matched[0].id, true);
  } else if (matched.length > 1) {
    // Multiple specialties share the prefix/keyword: show only those in the Specialties Hub
    state.specialty = "all";
    renderHubCards();
    renderSpecialtyChips();
    renderSpecialtyBanner();
    renderBooks();
    document.getElementById("specialties-hub").scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    // No specialty match: scroll to catalog to show matching books
    renderBooks();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* ---------- Events ---------- */
function bindEvents() {
  els.themeToggle.addEventListener("click", toggleTheme);

  els.globalSearch.addEventListener("input", (e) => {
    handleSearchInput(e.target.value);
  });

  els.globalSearch.addEventListener("search", (e) => {
    // Native clear (×) button on <input type="search">
    if (!e.target.value) handleSearchInput("");
  });

  els.searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleSearchSubmit();
  });

  els.formatFilter.addEventListener("change", (e) => {
    state.format = e.target.value;
    renderBooks();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderBooks();
  });

  els.clearFiltersBtn.addEventListener("click", resetFilters);
  els.resetEmptyBtn.addEventListener("click", resetFilters);
  els.showAllFromHubBtn.addEventListener("click", () => {
    resetFilters();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  els.specialtyChips.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-specialty]");
    if (!chip) return;
    selectSpecialty(chip.dataset.specialty, false);
  });

  // Global delegated navigation for specialty hub cards, suggestions, spotlight, quick level pills, and direct book opens
  document.addEventListener("click", (e) => {
    const pickSpecBtn = e.target.closest("[data-pick-specialty]");
    if (pickSpecBtn) {
      selectSpecialty(pickSpecBtn.dataset.pickSpecialty, true);
      return;
    }
    const resetSearchBtn = e.target.closest("[data-reset-search]");
    if (resetSearchBtn) {
      resetFilters();
      return;
    }
    const openSpecBtn = e.target.closest("[data-open-specialty]");
    if (openSpecBtn) {
      selectSpecialty(openSpecBtn.dataset.openSpecialty, true);
      return;
    }
    const quickBtn = e.target.closest("[data-quick-spec]");
    if (quickBtn) {
      selectSpecialty(quickBtn.dataset.quickSpec, true);
      return;
    }
    const directBookBtn = e.target.closest("[data-open-book-direct]");
    if (directBookBtn) {
      openBookModal(directBookBtn.dataset.openBookDirect);
      return;
    }
  });

  els.booksGrid.addEventListener("click", (e) => {
    const bookmarkBtn = e.target.closest("[data-bookmark]");
    if (bookmarkBtn) {
      toggleSave(bookmarkBtn.dataset.bookmark);
      return;
    }
    const modalBtn = e.target.closest("[data-open-modal]");
    if (modalBtn) {
      openBookModal(modalBtn.dataset.openModal);
    }
  });

  els.modalContent.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-modal-bookmark]");
    if (!btn) return;
    const id = btn.dataset.modalBookmark;
    toggleSave(id);
    const saved = state.savedIds.includes(id);
    btn.textContent = saved ? "✓ محفوظ في قائمتي" : "+ أضف لقائمة المذاكرة";
  });

  els.closeModalBtn.addEventListener("click", closeBookModal);
  els.bookModal.addEventListener("click", (e) => {
    if (e.target === els.bookModal) closeBookModal();
  });

  els.openSavedBtn.addEventListener("click", openDrawer);
  els.closeDrawerBtn.addEventListener("click", closeDrawer);
  els.savedDrawer.addEventListener("click", (e) => {
    if (e.target === els.savedDrawer) closeDrawer();
  });

  els.savedListBody.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-saved]");
    if (!removeBtn) return;
    toggleSave(removeBtn.dataset.removeSaved);
  });

  els.clearSavedBtn.addEventListener("click", () => {
    if (state.savedIds.length === 0) return;
    state.savedIds = [];
    saveIds();
    renderBooks();
    updateSavedUI();
    showToast("تم مسح قائمة المذاكرة");
  });

  els.copyListBtn.addEventListener("click", async () => {
    const savedBooks = state.savedIds
      .map((id) => BOOKS.find((b) => b.id === id))
      .filter(Boolean);
    if (savedBooks.length === 0) {
      showToast("قائمتك فارغة — أضف كتباً أولاً");
      return;
    }
    const text =
      "قائمتي للكتب المبسّطة في طب الأسنان:\n" +
      savedBooks
        .map((b, i) => `${i + 1}. ${b.title} (${getSpecialty(b.specialty).name}) — ${b.author}`)
        .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("تم نسخ القائمة إلى الحافظة ✓");
    } catch {
      showToast("تعذر النسخ التلقائي من المتصفح");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBookModal();
      closeDrawer();
    } else if (e.key === "/" && document.activeElement !== els.globalSearch) {
      e.preventDefault();
      els.globalSearch.focus();
      els.globalSearch.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

/* ---------- Init ---------- */
function init() {
  initTheme();
  renderStats();
  renderHubCards();
  renderSpecialtyChips();
  renderSpecialtyBanner();
  renderBooks();
  renderComparisonTable();
  updateSavedUI();
  bindEvents();
}

init();
