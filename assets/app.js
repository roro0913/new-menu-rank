/* =========================================================
   신메뉴 랭킹 — 동작
   · 테마/검색 필터
   · 5천 원 이하 · 찜 · 먹어봄 필터
   · 찜/먹어봄 localStorage 저장 + 먹킷리스트 드로어
   ========================================================= */

/* ANALYTICS_CONFIG
   방문 분석을 붙일 자리입니다. 지금은 비어 있어 아무 스크립트도 로드하지 않습니다.
   예: { provider: "ga4", id: "G-XXXXXXXXXX", enabled: true } */
const ANALYTICS_CONFIG = {
  provider: "",
  id: "",
  enabled: false
};

const STORE = {
  wish: "new-menu-rank:wish:v2",
  tried: "new-menu-rank:tried:v2",
  legacy: "new-menu-rank:votes:v1"
};
const SITE_URL = "https://roro0913.github.io/new-menu-rank/";
const $ = (sel) => document.querySelector(sel);

const state = {
  theme: "all",
  query: "",
  under5k: false,
  onlyWish: false,
  onlyTried: false
};

let wish = loadSet(STORE.wish);
let tried = loadSet(STORE.tried);

/* ---------- storage ---------- */
function loadSet(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (e) {
    return {};
  }
}

function saveSet(key, obj) {
  try {
    localStorage.setItem(key, JSON.stringify(obj));
  } catch (e) {
    /* 저장이 막힌 브라우저에서는 이번 세션 동안만 유지 */
  }
}

function migrateLegacy() {
  if (Object.keys(wish).length) return;
  const legacy = loadSet(STORE.legacy);
  if (Object.keys(legacy).length) {
    wish = legacy;
    saveSet(STORE.wish, wish);
  }
}

/* ---------- helpers ---------- */
function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function norm(str) {
  return String(str).toLowerCase().replace(/\s+/g, " ").trim();
}

function countOf(obj) {
  return Object.keys(obj).filter((k) => obj[k]).length;
}

function extraOf(id) {
  return (typeof ITEM_EXTRAS !== "undefined" && ITEM_EXTRAS[id]) || {};
}

/* "3,500~6,500원", "1만~1만3,000원", "가격 미확인" → 최저가 숫자 또는 null */
function minPrice(price) {
  if (!price) return null;
  const s = String(price).replace(/만/g, "0000").replace(/원/g, "");
  const m = s.match(/[\d][\d,]*/);
  if (!m) return null;
  const n = Number(m[0].replace(/,/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

function priceLabel(price) {
  const n = minPrice(price);
  return n === null ? "가격 미확인" : `${n.toLocaleString("ko-KR")}원`;
}

const BADGES = {
  hot: { icon: "🔥", label: "오픈런·품절주의", cls: "hot" },
  season: { icon: "⏰", label: "시즌 한정", cls: "season" },
  wide: { icon: "🏪", label: "상시·지점 다수", cls: "wide" }
};

function badgeHTML(extra) {
  const b = BADGES[extra.badge];
  if (!b) return "";
  const text = extra.badgeText || b.label;
  return `<span class="badge ${b.cls}"><span aria-hidden="true">${b.icon}</span>${esc(text)}</span>`;
}

/* ---------- filtering ---------- */
function itemMatches(item, theme, q) {
  if (!q) return true;
  const hay = norm([
    item.brand, item.name, item.verdict, item.price,
    item.good.join(" "), item.caution.join(" "), item.forWho,
    theme.name, theme.chip, extraOf(item.id).taste || "", extraOf(item.id).store || ""
  ].join(" "));
  return q.split(" ").every((token) => hay.includes(token));
}

function passesFilters(item, theme, q) {
  if (state.under5k) {
    const p = minPrice(item.price);
    if (p === null || p > 5000) return false;
  }
  if (state.onlyWish && !wish[item.id]) return false;
  if (state.onlyTried && !tried[item.id]) return false;
  return itemMatches(item, theme, q);
}

function allItems() {
  return THEMES.flatMap((theme) => theme.items.map((item) => ({ theme, item })));
}

/* ---------- quick filters ---------- */
function renderQuickFilters() {
  const wrap = $("#quickFilters");
  if (!wrap) return;
  wrap.innerHTML = `
    <button class="quick" type="button" data-quick="under5k" aria-pressed="${state.under5k}">
      💸 5천 원 이하만
    </button>
    <button class="quick" type="button" data-quick="wish" aria-pressed="${state.onlyWish}">
      ♡ 찜 <span class="quick-n">${countOf(wish)}</span>
    </button>
    <button class="quick" type="button" data-quick="tried" aria-pressed="${state.onlyTried}">
      ✅ 먹어봄 <span class="quick-n">${countOf(tried)}</span>
    </button>
  `;
  wrap.querySelectorAll("[data-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.dataset.quick;
      if (q === "under5k") state.under5k = !state.under5k;
      if (q === "wish") state.onlyWish = !state.onlyWish;
      if (q === "tried") state.onlyTried = !state.onlyTried;
      renderQuickFilters();
      renderList();
    });
  });
}

/* ---------- chips ---------- */
function renderChips() {
  const wrap = $("#chips");
  const total = allItems().length;
  const chips = [{ id: "all", label: "전체", emoji: "🍽️", count: total }]
    .concat(THEMES.map((t) => ({ id: t.id, label: t.chip, emoji: t.emoji, count: t.items.length })));

  wrap.innerHTML = chips.map((c) => `
    <button class="chip" type="button" role="tab" data-theme="${esc(c.id)}"
      aria-selected="${state.theme === c.id}">
      <span aria-hidden="true">${c.emoji}</span>${esc(c.label)}
      <span class="n">${c.count}</span>
    </button>
  `).join("");

  wrap.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.theme;
      renderChips();
      renderList();
      if (state.theme !== "all") {
        const el = document.querySelector(`#theme-${state.theme}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      history.replaceState(null, "", state.theme === "all" ? location.pathname : `#${state.theme}`);
    });
  });
}

/* ---------- list ---------- */
function renderList() {
  const q = norm(state.query);
  const list = $("#list");
  const resultLine = $("#resultLine");
  let shown = 0;
  const sections = [];

  THEMES.forEach((theme) => {
    if (state.theme !== "all" && state.theme !== theme.id) return;

    const items = theme.items
      .slice()
      .sort((a, b) => a.rank - b.rank)
      .filter((item) => passesFilters(item, theme, q));

    if (!items.length) return;
    shown += items.length;

    sections.push(`
      <section class="theme" id="theme-${esc(theme.id)}" aria-labelledby="h-${esc(theme.id)}">
        <div class="theme-head">
          <div class="theme-emoji" aria-hidden="true">${theme.emoji}</div>
          <div>
            <h2 id="h-${esc(theme.id)}">${esc(theme.name)}<span class="count">${items.length}개</span></h2>
            <p class="theme-desc">${esc(theme.desc)}</p>
          </div>
        </div>
        ${theme.note ? `<p class="theme-note">${esc(theme.note)}</p>` : ""}
        <p class="basis">랭킹 기준 · ${esc(theme.basis)}</p>
        <div class="cards">
          ${items.map((item) => cardHTML(item, theme)).join("")}
        </div>
      </section>
    `);
  });

  if (!sections.length) {
    let title = "검색 결과가 없어요";
    let desc = "메뉴명이나 브랜드를 다른 말로 검색해 보세요. 예: 오뎅탕, 한정선, 쫀득";
    if (state.onlyWish && !countOf(wish)) {
      title = "아직 찜한 메뉴가 없어요";
      desc = "카드의 ‘♡ 찜’을 눌러 먹킷리스트에 담아보세요.";
    } else if (state.onlyTried && !countOf(tried)) {
      title = "아직 ‘먹어봄’ 표시한 메뉴가 없어요";
      desc = "이미 먹어본 메뉴에 ✅ 먹어봄을 눌러 기록해 두세요.";
    } else if (state.under5k) {
      title = "5천 원 이하 메뉴가 없어요";
      desc = "가격 미확인 메뉴는 이 필터에서 제외됩니다. 필터를 끄고 다시 보세요.";
    }
    list.innerHTML = `<div class="empty"><span class="big">🍽️</span><h3>${title}</h3><p>${desc}</p></div>`;
  } else {
    list.innerHTML = sections.join("");
  }

  if (resultLine) {
    const bits = [];
    if (q) bits.push(`‘${esc(state.query.trim())}’ 검색`);
    if (state.under5k) bits.push("5천 원 이하");
    if (state.onlyWish) bits.push("찜한 메뉴만");
    if (state.onlyTried) bits.push("먹어봄만");
    if (bits.length) {
      resultLine.hidden = false;
      resultLine.innerHTML = `조건에 맞는 메뉴 <b>${shown}개</b> · ${bits.join(" · ")}`;
    } else {
      resultLine.hidden = true;
    }
  }

  bindMarks();
  observeReveals();
}

function cardHTML(item, theme) {
  const ex = extraOf(item.id);
  const rating = typeof ex.rating === "number" ? ex.rating : null;
  const pct = rating ? Math.round((rating / 5) * 100) : 0;
  const mapUrl = ex.mapQuery ? `https://map.naver.com/p/search/${encodeURIComponent(ex.mapQuery)}` : null;
  const medal = item.rank === 1 ? "🥇" : item.rank === 2 ? "🥈" : item.rank === 3 ? "🥉" : "";
  const rankHTML = medal
    ? `<span class="rank medal" aria-label="${item.rank}위">${medal}</span>`
    : `<span class="rank" aria-label="${item.rank}위">${item.rank}</span>`;
  const isWish = !!wish[item.id];
  const isTried = !!tried[item.id];

  return `
    <article class="card reveal" id="${esc(item.id)}" data-emoji="${theme.emoji}" data-id="${esc(item.id)}">
      <div class="card-head">
        ${rankHTML}
        <div class="card-title">
          <div class="badges">${badgeHTML(ex)}</div>
          <span class="brand">${esc(item.brand)}</span>
          <h3>${esc(item.name)}</h3>
        </div>
        <div class="price">
          <span class="price-val">${esc(item.price)}</span>
          ${item.priceNote ? `<span class="price-note">${esc(item.priceNote)}</span>` : ""}
        </div>
      </div>

      ${rating ? `
      <div class="card-meta">
        <div class="score" aria-label="편집 추천 별점 ${rating}점, 5점 만점">
          <span class="stars" aria-hidden="true">
            <span class="stars-base">★★★★★</span>
            <span class="stars-fill" style="width:${pct}%">★★★★★</span>
          </span>
          <b>${rating.toFixed(1)}</b><span class="score-max">/ 5.0</span>
          <em class="score-tag">추천 별점</em>
        </div>
        ${ex.taste ? `<p class="taste"><span class="taste-label">맛·식감</span>${esc(ex.taste)}</p>` : ""}
      </div>` : ""}

      <p class="verdict">${esc(item.verdict)}</p>
      <div class="notes">
        <div class="note good">
          <h4>✓ 호평 포인트</h4>
          <ul>${item.good.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>
        </div>
        <div class="note caution">
          <h4>! 주의 포인트</h4>
          <ul>${item.caution.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>
      </div>

      ${ex.store ? `
      <div class="store-row">
        <span class="store"><span aria-hidden="true">📍</span><b>판매처</b>${esc(ex.store)}</span>
        ${mapUrl ? `<a class="map-btn" href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer">판매처 지도 보기 ↗</a>` : ""}
      </div>` : ""}

      <div class="card-foot">
        <span class="forwho">이런 사람에게 · ${esc(item.forWho)}</span>
        <div class="card-actions">
          <button class="mark wish" type="button" aria-pressed="${isWish}" data-wish="${esc(item.id)}"
            aria-label="${esc(item.name)} 찜하기">♡ 찜</button>
          <button class="mark tried" type="button" aria-pressed="${isTried}" data-tried="${esc(item.id)}"
            aria-label="${esc(item.name)} 먹어봄 표시">✅ 먹어봄</button>
          <a class="source" href="${esc(item.source.url)}" target="_blank" rel="noopener noreferrer">출처</a>
        </div>
      </div>
    </article>
  `;
}

/* ---------- marks ---------- */
function bindMarks() {
  document.querySelectorAll("[data-wish]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.wish;
      if (wish[id]) delete wish[id];
      else wish[id] = true;
      saveSet(STORE.wish, wish);
      syncMarkButton(btn, !!wish[id], "♡ 찜");
      afterMarkChange();
    });
  });

  document.querySelectorAll("[data-tried]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.tried;
      if (tried[id]) delete tried[id];
      else tried[id] = true;
      saveSet(STORE.tried, tried);
      syncMarkButton(btn, !!tried[id], "✅ 먹어봄");
      afterMarkChange();
    });
  });
}

function syncMarkButton(btn, on, label) {
  btn.setAttribute("aria-pressed", on ? "true" : "false");
  btn.innerHTML = on ? `✓ ${label.replace(/^[^\s]+\s/, "")}` : label;
  btn.classList.remove("pop");
  void btn.offsetWidth;
  btn.classList.add("pop");
}

function afterMarkChange() {
  updateFab();
  renderQuickFilters();
  if (drawerOpen) renderDrawer();
  if (state.onlyWish || state.onlyTried) renderList();
}

/* ---------- drawer ---------- */
let drawerOpen = false;

function listFor(kind) {
  const source = kind === "wish" ? wish : tried;
  return allItems()
    .filter(({ item }) => source[item.id])
    .map(({ theme, item }) => ({ theme, item }))
    .sort((a, b) => (extraOf(b.item.id).rating || 0) - (extraOf(a.item.id).rating || 0));
}

function renderDrawer() {
  const body = $("#drawerBody");
  if (!body) return;

  const wishItems = listFor("wish");
  const triedItems = listFor("tried");

  const row = ({ theme, item }) => {
    const ex = extraOf(item.id);
    const isWish = !!wish[item.id];
    const isTried = !!tried[item.id];
    return `
      <li class="kit-row">
        <span class="kit-emoji" aria-hidden="true">${theme.emoji}</span>
        <div class="kit-text">
          <a class="kit-name" href="#${esc(item.id)}" data-jump="${esc(item.id)}">${esc(item.name)}</a>
          <span class="kit-sub">${esc(item.brand)} · ${esc(item.price)}${ex.rating ? ` · ★ ${ex.rating.toFixed(1)}` : ""}</span>
        </div>
        <div class="kit-actions">
          <button type="button" class="mini ${isTried ? "on" : ""}" data-tried="${esc(item.id)}" aria-pressed="${isTried}" title="먹어봄">✅</button>
          <button type="button" class="mini ${isWish ? "on" : ""}" data-wish="${esc(item.id)}" aria-pressed="${isWish}" title="찜">♡</button>
        </div>
      </li>`;
  };

  body.innerHTML = `
    <section class="kit-section">
      <h3>♡ 찜한 메뉴 <span>${wishItems.length}</span></h3>
      ${wishItems.length ? `<ul>${wishItems.map(row).join("")}</ul>` : `<p class="kit-empty">아직 찜한 메뉴가 없어요. 카드에서 ♡를 눌러보세요.</p>`}
    </section>
    <section class="kit-section">
      <h3>✅ 먹어본 메뉴 <span>${triedItems.length}</span></h3>
      ${triedItems.length ? `<ul>${triedItems.map(row).join("")}</ul>` : `<p class="kit-empty">먹어본 메뉴에 ✅를 눌러 기록해 두세요.</p>`}
    </section>
  `;

  body.querySelectorAll("[data-wish]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.wish;
      if (wish[id]) delete wish[id];
      else wish[id] = true;
      saveSet(STORE.wish, wish);
      renderDrawer();
      renderQuickFilters();
      updateFab();
      renderList();
    });
  });
  body.querySelectorAll("[data-tried]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.tried;
      if (tried[id]) delete tried[id];
      else tried[id] = true;
      saveSet(STORE.tried, tried);
      renderDrawer();
      renderQuickFilters();
      updateFab();
      renderList();
    });
  });
  body.querySelectorAll("[data-jump]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      closeDrawer();
      const el = document.getElementById(link.dataset.jump);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("flash");
        setTimeout(() => el.classList.remove("flash"), 1400);
      }
    });
  });
}

function openDrawer() {
  drawerOpen = true;
  const panel = $("#drawer");
  const scrim = $("#scrim");
  renderDrawer();
  panel.hidden = false;
  scrim.hidden = false;
  requestAnimationFrame(() => {
    panel.classList.add("open");
    scrim.classList.add("open");
  });
  document.body.classList.add("drawer-open");
  $("#drawerClose").focus({ preventScroll: true });
}

function closeDrawer() {
  drawerOpen = false;
  const panel = $("#drawer");
  const scrim = $("#scrim");
  panel.classList.remove("open");
  scrim.classList.remove("open");
  document.body.classList.remove("drawer-open");
  setTimeout(() => {
    if (!drawerOpen) {
      panel.hidden = true;
      scrim.hidden = true;
    }
  }, 220);
}

function updateFab() {
  const fab = $("#fab");
  if (!fab) return;
  const n = countOf(wish) + countOf(tried);
  $("#fabCount").textContent = String(n);
  fab.classList.toggle("has-items", n > 0);
}

/* ---------- share ---------- */
function kitText() {
  const w = listFor("wish");
  const t = listFor("tried");
  const lines = ["🧺 내 먹킷리스트 · 신메뉴 랭킹", `찜 ${w.length}개 · 먹어봄 ${t.length}개`, ""];
  if (w.length) {
    lines.push("[찜]");
    w.forEach(({ item }) => {
      const r = extraOf(item.id).rating;
      lines.push(`♡ ${item.brand} ${item.name} — ${item.price}${r ? ` (★${r.toFixed(1)})` : ""}`);
    });
  }
  if (t.length) {
    lines.push("", "[먹어봄]");
    t.forEach(({ item }) => {
      const r = extraOf(item.id).rating;
      lines.push(`✅ ${item.brand} ${item.name} — ${item.price}${r ? ` (★${r.toFixed(1)})` : ""}`);
    });
  }
  if (!w.length && !t.length) lines.push("아직 담은 메뉴가 없어요.");
  lines.push("", SITE_URL);
  return lines.join("\n");
}

async function copyKit() {
  const text = kitText();
  try {
    await navigator.clipboard.writeText(text);
    toast("먹킷리스트를 복사했어요. 카톡에 붙여넣기!");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    toast(ok ? "먹킷리스트를 복사했어요. 카톡에 붙여넣기!" : "복사가 막혔어요. 드로어의 목록을 직접 선택해 주세요.");
  }
}

let toastTimer = null;
function toast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => { el.hidden = true; }, 220);
  }, 2600);
}

/* ---------- search ---------- */
function bindSearch() {
  const input = $("#search");
  const clear = $("#clearSearch");
  let timer = null;

  const apply = () => {
    state.query = input.value;
    clear.hidden = !input.value;
    renderList();
  };

  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 120);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = "";
      apply();
    }
  });
  clear.addEventListener("click", () => {
    input.value = "";
    apply();
    input.focus();
  });
}

/* ---------- reveal ---------- */
let observer = null;
function observeReveals() {
  const cards = document.querySelectorAll(".card.reveal");
  if (!("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("in"));
    return;
  }
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.04 });
  }
  cards.forEach((card) => {
    if (!card.classList.contains("in")) observer.observe(card);
  });
}

/* ---------- stats ---------- */
function renderStats() {
  const items = allItems();
  const priced = items.filter(({ item }) => minPrice(item.price) !== null).length;
  const under5k = items.filter(({ item }) => {
    const p = minPrice(item.price);
    return p !== null && p <= 5000;
  }).length;
  const html = `
    <div class="stat"><b>${THEMES.length}</b><span>테마</span></div>
    <div class="stat"><b>${items.length}</b><span>메뉴</span></div>
    <div class="stat"><b>${under5k}</b><span>5천 원 이하</span></div>
    <div class="stat"><b>${UPDATED_AT.slice(5).replace("-", ".")}</b><span>업데이트</span></div>
  `;
  const el = $("#heroStats");
  if (el) el.innerHTML = html;
  const f = $("#footerDate");
  if (f) f.textContent = UPDATED_AT.replace(/-/g, ".");
  const u = $("#updatedAt");
  if (u) u.textContent = UPDATED_AT.replace(/-/g, ".");
}

/* ---------- analytics slot ---------- */
function initAnalytics() {
  if (!ANALYTICS_CONFIG.enabled || !ANALYTICS_CONFIG.id) return;
  if (ANALYTICS_CONFIG.provider === "ga4") {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_CONFIG.id)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ANALYTICS_CONFIG.id);
  }
  if (ANALYTICS_CONFIG.provider === "plausible") {
    const s = document.createElement("script");
    s.defer = true;
    s.dataset.domain = ANALYTICS_CONFIG.id;
    s.src = "https://plausible.io/js/script.js";
    document.head.appendChild(s);
  }
}

/* ---------- boot ---------- */
function boot() {
  migrateLegacy();

  const hash = location.hash.replace("#", "");
  if (hash && THEMES.some((t) => t.id === hash)) state.theme = hash;

  renderStats();
  renderChips();
  renderQuickFilters();
  bindSearch();
  renderList();
  updateFab();
  initAnalytics();

  $("#fab").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#scrim").addEventListener("click", closeDrawer);
  $("#copyKit").addEventListener("click", copyKit);

  $("#clearKit").addEventListener("click", () => {
    if (!countOf(wish) && !countOf(tried)) return;
    if (!confirm("찜과 먹어봄 기록을 모두 지울까요? 이 브라우저에만 저장된 기록입니다.")) return;
    wish = {};
    tried = {};
    saveSet(STORE.wish, wish);
    saveSet(STORE.tried, tried);
    renderDrawer();
    renderQuickFilters();
    updateFab();
    renderList();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawerOpen) closeDrawer();
  });
}

document.addEventListener("DOMContentLoaded", boot);
