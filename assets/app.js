/* =========================================================
   신메뉴 랭킹 · 5개국 통합 — 동작
   · 국가 스위처(한국/일본/중국/대만/태국) + 언어(한국어/EN)
   · 나라별 채널·환율·빠른필터·검색·찜/먹어봄(localStorage)
   · 먹킷리스트 드로어: 진행률·현지통화/원화 합계·공유 복사
   ========================================================= */

/* ANALYTICS_CONFIG
   방문 분석을 붙일 자리입니다. 지금은 비어 있어 아무 스크립트도 로드하지 않습니다.
   예: { provider: "ga4", id: "G-XXXXXXXXXX", enabled: true } */
const ANALYTICS_CONFIG = {
  provider: "",
  id: "",
  enabled: false
};

const SITE_URL = "https://roro0913.github.io/new-menu-rank/";
const DATA = window.NMR || {};
const ORDER = ["kr", "jp", "cn", "tw", "th"];

const $ = (sel) => document.querySelector(sel);

const state = {
  country: "kr",
  lang: "ko",
  ch: "all",
  q: "",
  quick: { badge: null, cheap: false, wish: false, tried: false }
};

const t = (ko, en) => (state.lang === "en" ? en : ko);
const pick = (obj) => {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[state.lang] || obj.ko || "";
};
const cur = () => DATA[state.country];

/* ---------- storage (나라별) ---------- */
const STORE_LEGACY_WISH = "new-menu-rank:wish:v2";
const storeKey = (country, kind) => `new-menu-rank:v3:${country}:${kind}`;

function readObj(key) {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "{}");
    return v && typeof v === "object" ? v : {};
  } catch (e) {
    return {};
  }
}
function writeObj(key, obj) {
  try {
    localStorage.setItem(key, JSON.stringify(obj));
  } catch (e) {
    /* 저장이 막힌 브라우저에서는 이번 세션 동안만 유지 */
  }
}

const marks = { wish: {}, tried: {} };

function loadMarks(country) {
  marks.wish = readObj(storeKey(country, "wish"));
  marks.tried = readObj(storeKey(country, "tried"));
  // 예전 한국 단독 버전(v2)의 찜을 이어받는다
  if (country === "kr" && !Object.keys(marks.wish).length) {
    const legacy = readObj(STORE_LEGACY_WISH);
    const keys = Object.keys(legacy).filter((k) => legacy[k]);
    if (keys.length) {
      keys.forEach((k) => { marks.wish[k.indexOf(":") === -1 ? "kr:" + k : k] = true; });
      writeObj(storeKey("kr", "wish"), marks.wish);
    }
  }
}
const saveMarks = () => {
  writeObj(storeKey(state.country, "wish"), marks.wish);
  writeObj(storeKey(state.country, "tried"), marks.tried);
};
const countOf = (obj) => Object.keys(obj).filter((k) => obj[k]).length;

/* ---------- helpers ---------- */
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function norm(s) {
  return String(s || "").toLowerCase().replace(/\s+/g, " ").trim();
}
function fmt(n) {
  return Number(n || 0).toLocaleString(state.lang === "en" ? "en-US" : "ko-KR");
}
function money(v, country) {
  const code = country.currency.code;
  if (code === "KRW") return fmt(v) + t("원", " KRW").trim();
  if (code === "TWD") return "NT$" + fmt(v);
  if (code === "THB") return "฿" + fmt(v);
  if (code === "CNY") return "¥" + fmt(v);
  return "¥" + fmt(v);
}
function krwText(v) {
  return t("약 ", "≈ ") + fmt(v) + t("원", " KRW");
}
function themeOf(id) {
  return cur().themes.find((th) => th.id === id) || cur().themes[0] || { emoji: "", name: { ko: "", en: "" } };
}
function themeOrder(id) {
  const i = cur().themes.findIndex((th) => th.id === id);
  return i < 0 ? 99 : i;
}

const BADGE_LABEL = {
  new: { ko: "🆕 신상만", en: "🆕 New only" },
  must: { ko: "🏆 필수템만", en: "🏆 Must-eat" },
  pick: { ko: "🏆 필수템만", en: "🏆 Must-eat" },
  hot: { ko: "🔥 품절·대기주의", en: "🔥 Sold-out risk" },
  season: { ko: "⏰ 시즌 한정", en: "⏰ Seasonal" },
  wide: { ko: "🏪 상시 판매", en: "🏪 Year-round" },
  limit: { ko: "📍 매장 한정", en: "📍 Store-limited" }
};
const BADGE_ORDER = ["new", "must", "pick", "hot", "season", "wide", "limit"];

function quickDefs(country) {
  const kinds = [];
  country.items.forEach((it) => it.badges.forEach((b) => {
    if (kinds.indexOf(b.kind) === -1) kinds.push(b.kind);
  }));
  kinds.sort((a, b) => BADGE_ORDER.indexOf(a) - BADGE_ORDER.indexOf(b));
  const defs = kinds.map((k) => ({
    key: "b:" + k, kind: "badge", value: k,
    label: BADGE_LABEL[k] || { ko: k, en: k },
    count: country.items.filter((it) => it.badges.some((b) => b.kind === k)).length
  }));
  defs.push({
    key: "cheap", kind: "cheap", label: country.cheapLabel,
    count: country.items.filter((it) => !it.price.unknown && it.price.min <= country.cheapMax).length
  });
  defs.push({ key: "wish", kind: "wish", label: { ko: "♡ 찜", en: "♡ Saved" }, count: countOf(marks.wish) });
  defs.push({ key: "tried", kind: "tried", label: { ko: "✅ 먹어봄", en: "✅ Tried" }, count: countOf(marks.tried) });
  return defs;
}

/* ---------- map links ---------- */
function mapHref(item) {
  const m = item.map || {};
  const q = m.query || item.brand || item.name || "";
  if (m.kind === "naver") return "https://map.naver.com/p/search/" + encodeURIComponent(q);
  if (m.kind === "amap") return "https://ditu.amap.com/search?query=" + encodeURIComponent(q);
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}
function mapButtons(item) {
  const m = item.map || {};
  const out = [];
  if (m.kind === "amap") {
    out.push(`<a class="map-btn" href="${esc(mapHref(item))}" target="_blank" rel="noopener noreferrer">${t("📍 고덕지도", "📍 Amap")}</a>`);
    out.push(`<a class="map-btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.googleQuery || m.query || item.name)}" target="_blank" rel="noopener noreferrer">${t("🗺 구글맵", "🗺 Google Maps")}</a>`);
    return out.join("");
  }
  if (m.kind === "naver") {
    out.push(`<a class="map-btn" href="${esc(mapHref(item))}" target="_blank" rel="noopener noreferrer">${t("📍 판매처 지도", "📍 Store map")}</a>`);
  } else {
    out.push(`<a class="map-btn" href="${esc(mapHref(item))}" target="_blank" rel="noopener noreferrer">${t("📍 매장 찾기", "📍 Find store")}</a>`);
  }
  return out.join("");
}

/* ---------- header ---------- */
/* 국기 — 이모지 국기는 Windows/일부 브라우저에서 'KR' 글자로 보여서 작은 SVG로 그린다 */
const FLAG_SVG = {
  kr: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0z" fill="#0047A0"/><circle cx="12.5" cy="10" r="2.5" fill="#CD2E3A"/><circle cx="17.5" cy="10" r="2.5" fill="#0047A0"/><g fill="#1B1B1B"><rect x="4" y="4" width="5" height="1" /><rect x="4" y="6.2" width="5" height="1"/><rect x="21" y="4" width="5" height="1"/><rect x="21" y="6.2" width="5" height="1"/><rect x="4" y="13" width="5" height="1"/><rect x="4" y="15.2" width="5" height="1"/><rect x="21" y="13" width="5" height="1"/><rect x="21" y="15.2" width="5" height="1"/></g></svg>',
  jp: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#BC002D"/></svg>',
  cn: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#DE2910"/><path d="M6 3.2l1.05 2.3 2.45.25-1.85 1.7.55 2.45L6 8.65 3.8 9.9l.55-2.45L2.5 5.75l2.45-.25z" fill="#FFDE00"/><g fill="#FFDE00"><circle cx="11.4" cy="3.6" r="0.85"/><circle cx="13.4" cy="5.4" r="0.85"/><circle cx="13.4" cy="8" r="0.85"/><circle cx="11.4" cy="9.8" r="0.85"/></g></svg>',
  tw: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#FE0000"/><rect width="15" height="10" fill="#000095"/><circle cx="7.5" cy="5" r="3.1" fill="#fff"/><circle cx="7.5" cy="5" r="2" fill="#000095"/><circle cx="7.5" cy="5" r="1.2" fill="#fff"/></svg>',
  th: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#A51931"/><rect y="3.33" width="30" height="13.34" fill="#F4F5F8"/><rect y="6.67" width="30" height="6.66" fill="#2D2A4A"/></svg>'
};
function flagHTML(code) {
  return `<span class="flag" aria-hidden="true">${FLAG_SVG[code] || ""}</span>`;
}

function renderCountries() {
  const bar = $("#countryBar");
  bar.innerHTML = ORDER.filter((c) => DATA[c]).map((c) => {
    const co = DATA[c];
    return `<button type="button" class="country" data-country="${c}" aria-current="${state.country === c}" lang="${state.lang}">
      ${flagHTML(c)}<span class="cname">${esc(pick(co.name))}</span><span class="cn">${co.items.length}</span>
    </button>`;
  }).join("");

  const foot = $("#footerCountries");
  if (foot) {
    foot.innerHTML = ORDER.filter((c) => DATA[c]).map((c) => {
      const co = DATA[c];
      return `<button type="button" data-country="${c}" aria-current="${state.country === c}">${flagHTML(c)} ${esc(pick(co.name))} <span aria-hidden="true">·</span> ${co.items.length}</button>`;
    }).join("");
  }
}

function bindCountryClicks() {
  document.querySelectorAll("[data-country]").forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      const c = btn.dataset.country;
      if (!DATA[c] || c === state.country) return;
      setCountry(c, { scroll: true });
    });
  });
}

function setCountry(code, opts) {
  state.country = code;
  state.ch = "all";
  state.q = "";
  state.quick = { badge: null, cheap: false, wish: false, tried: false };
  document.body.dataset.country = code;
  loadMarks(code);
  const input = $("#search");
  if (input) input.value = "";
  const clear = $("#clearSearch");
  if (clear) clear.hidden = true;
  renderAll();
  bindCountryClicks();
  syncUrl();
  if (opts && opts.scroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* ---------- hero ---------- */
function renderHero() {
  const co = cur();
  $("#heroEyebrow").textContent = pick(co.hero.eyebrow);
  $("#heroTitle").innerHTML = `${esc(pick(co.hero.line1))}<br><em>${esc(pick(co.hero.line2))}</em>`;
  $("#heroLede").textContent = pick(co.hero.lede);
  $("#heroNote").textContent = pick(co.hero.note);

  const rate = co.currency;
  $("#rateLine").textContent = rate.code === "KRW"
    ? t("💱 가격은 원화(KRW) 표기 그대로", "💱 Prices are listed in KRW")
    : `💱 ${t("기준 환율", "Rate")} ${pick(rate.label)}${rate.note ? ` · ${pick(rate.note)}` : ""}`;

  const cheap = co.items.filter((it) => !it.price.unknown && it.price.min <= co.cheapMax).length;
  const stats = [
    [co.themes.length, pick(co.themesLabel)],
    [co.items.length, t("메뉴", "menus")],
    [cheap, pick(co.cheapLabel)],
    [co.updated.slice(5).replace("-", "."), t("업데이트", "updated")]
  ];
  $("#heroStats").setAttribute("aria-label", t("수록 현황", "Collection stats"));
  $("#heroStats").innerHTML = stats
    .map(([n, label]) => `<div class="stat"><b>${esc(n)}</b><span>${esc(label)}</span></div>`)
    .join("");
}

/* ---------- controls ---------- */
function renderControls() {
  const co = cur();
  const input = $("#search");
  input.placeholder = pick(co.searchHint);
  input.setAttribute("aria-label", t("메뉴 검색", "Search menus"));
  $("#clearSearch").setAttribute("aria-label", t("검색어 지우기", "Clear search"));
  $("#quickFilters").setAttribute("aria-label", t("빠른 필터", "Quick filters"));
  $("#chips").setAttribute("aria-label", t("채널 선택", "Channel filter"));
  $(".skip").textContent = t("본문으로 바로가기", "Skip to content");

  const qf = $("#quickFilters");
  qf.innerHTML = quickDefs(co).map((d) => {
    const on = d.kind === "badge" ? state.quick.badge === d.value : !!state.quick[d.kind];
    return `<button class="quick" type="button" data-quick="${esc(d.key)}" aria-pressed="${on}">
      ${esc(pick(d.label))} <span class="quick-n">${d.count}</span>
    </button>`;
  }).join("");
  qf.querySelectorAll("[data-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const def = quickDefs(co).find((d) => d.key === btn.dataset.quick);
      if (!def) return;
      if (def.kind === "badge") {
        state.quick.badge = state.quick.badge === def.value ? null : def.value;
      } else {
        state.quick[def.kind] = !state.quick[def.kind];
      }
      renderControls();
      renderList();
    });
  });

  const chips = $("#chips");
  const all = `<button class="chip" type="button" role="tab" data-ch="all" aria-selected="${state.ch === "all"}">
      <span aria-hidden="true">🍽️</span>${t("전체", "All")} <span class="n">${co.items.length}</span>
    </button>`;
  chips.innerHTML = all + co.themes.map((th) => {
    const n = co.items.filter((it) => it.ch === th.id).length;
    return `<button class="chip" type="button" role="tab" data-ch="${esc(th.id)}" aria-selected="${state.ch === th.id}">
      <span aria-hidden="true">${th.emoji}</span>${esc(pick(th.name))} <span class="n">${n}</span>
    </button>`;
  }).join("");
  chips.querySelectorAll("[data-ch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.ch = btn.dataset.ch;
      renderControls();
      renderList();
      syncUrl();
    });
  });
}

/* ---------- filtering ---------- */
function passes(it, co, q) {
  if (state.ch !== "all" && it.ch !== state.ch) return false;
  if (state.quick.badge && !it.badges.some((b) => b.kind === state.quick.badge)) return false;
  if (state.quick.cheap && (it.price.unknown || it.price.min > co.cheapMax)) return false;
  if (state.quick.wish && !marks.wish[it.id]) return false;
  if (state.quick.tried && !marks.tried[it.id]) return false;
  if (!q) return true;
  const th = themeOf(it.ch);
  const hay = norm([
    it.name, it.local, it.en, it.brand, it.brandLocal,
    it.taste, it.verdict, (it.good || []).join(" "), (it.caution || []).join(" "),
    it.forWho, it.store, it.tip, it.price.disp, it.price.note,
    pick(th.name), th.name.ko, th.name.en
  ].join(" "));
  return q.split(" ").every((token) => hay.indexOf(token) !== -1);
}

/* ---------- card ---------- */
function priceBlock(it, co) {
  const p = it.price;
  const val = p.disp || t("가격 미확인", "Price unknown");
  let krw = "";
  if (!p.unknown && p.krwMin != null && co.currency.code !== "KRW") {
    krw = p.krwMin === p.krwMax
      ? krwText(p.krwMin)
      : t("약 ", "≈ ") + fmt(p.krwMin) + "~" + fmt(p.krwMax) + t("원", " KRW");
  }
  const unit = p.unit ? `<span class="note">/ ${esc(p.unit)}</span>` : "";
  return `<div class="price">
      <span class="val${p.unknown ? " unknown" : ""}">${esc(val)}</span>
      ${krw ? `<span class="krw">${esc(krw)}</span>` : ""}
      ${unit}
    </div>`;
}

function cardHTML(it, co) {
  const medal = it.rank === 1 ? "🥇" : it.rank === 2 ? "🥈" : it.rank === 3 ? "🥉" : "";
  const rating = typeof it.rating === "number" ? it.rating : null;
  const pct = rating ? Math.round((rating / 5) * 100) : 0;
  const isWish = !!marks.wish[it.id];
  const isTried = !!marks.tried[it.id];
  const local = it.local || "";
  const localLine = local || (state.lang === "en" && it.en);
  const localLang = /[\u0e00-\u0e7f]/.test(local) ? "th"
    : /[\u3040-\u30ff\u4e00-\u9fff]/.test(local) ? "ja" : "ko";

  const enName = state.lang === "en" && it.en && local ? `<span class="localname" lang="en">${esc(it.en)}</span>` : "";
  const photo = (window.NMR_IMG || {})[it.id] || "";

  return `<article class="card" id="card-${esc(it.id)}" data-id="${esc(it.id)}">
    ${photo ? `<figure class="card-photo">
      <img src="${esc(photo)}" alt="${esc(it.name)}" width="480" height="300" loading="lazy" decoding="async">
      ${(window.NMR_CREDIT || {})[it.id] ? `<figcaption class="photo-src" title="${esc((window.NMR_CREDIT || {})[it.id].label)}">${t("사진", "Photo")}: <a href="credits.html">${esc((window.NMR_CREDIT || {})[it.id].label)}</a></figcaption>` : ""}
    </figure>` : ""}
    <div class="card-head">
      <span class="rank${medal ? " medal" : ""}" aria-label="${it.rank}${t("위", "")}">${medal || it.rank}</span>
      <div class="card-title">
        <div class="badges">${it.badges.map((b) => `<span class="badge ${esc(b.kind)}">${esc(b.icon)} ${esc(pick(b.text))}</span>`).join("")}</div>
        <span class="brand">${esc(it.brand)}${it.brandLocal ? ` · <span class="local-brand" lang="zh">${esc(it.brandLocal)}</span>` : ""}</span>
        <h3>${esc(it.name)}</h3>
      </div>
      ${priceBlock(it, co)}
    </div>
    ${it.price.note ? `<p class="price-note">${esc(it.price.note)}</p>` : ""}

    ${(localLine || enName) ? `<div class="localrow">
      ${enName}
      ${local ? `<span class="localname" lang="${localLang}">${esc(local)}</span>` : ""}
      ${local ? `<button class="copy" type="button" data-copy="${esc(local)}">${t("📋 원문 복사", "📋 Copy original")}</button>` : ""}
    </div>` : ""}

    ${rating ? `<div class="card-meta">
      <div class="score" aria-label="${t("추천 별점 " + rating.toFixed(1) + "점, 5점 만점", "Editor score " + rating.toFixed(1) + " of 5")}">
        <span class="stars" aria-hidden="true"><span class="stars-base">★★★★★</span><span class="stars-fill" style="width:${pct}%">★★★★★</span></span>
        <b>${rating.toFixed(1)}</b><span class="score-max">/ 5.0</span>
        <em class="score-tag">${t("추천 별점", "Editor score")}</em>
      </div>
      ${it.taste ? `<p class="taste"><span class="taste-label">${t("맛·식감", "Taste")}</span>${esc(it.taste)}</p>` : ""}
    </div>` : ""}

    ${it.verdict ? `<p class="verdict">${esc(it.verdict)}</p>` : ""}

    ${(it.good.length || it.caution.length) ? `<div class="notes">
      ${it.good.length ? `<div class="note good"><h4>${t("✓ 호평 포인트", "✓ Why people like it")}</h4><ul>${it.good.map((g) => `<li>${esc(g)}</li>`).join("")}</ul></div>` : ""}
      ${it.caution.length ? `<div class="note caution"><h4>${t("! 주의 포인트", "! Watch out")}</h4><ul>${it.caution.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
    </div>` : ""}

    ${it.tip ? `<p class="card-tip">💡 ${esc(it.tip)}</p>` : ""}

    ${(it.store || true) ? `<div class="store-row">
      ${it.store ? `<span class="store"><b>${t("판매처", "Where")}</b>${esc(it.store)}</span>` : ""}
      ${mapButtons(it)}
    </div>` : ""}

    <div class="card-foot">
      <span class="forwho">${it.forWho ? `${t("이런 사람에게 · ", "Best for · ")}${esc(it.forWho)}` : ""}</span>
      <div class="card-actions">
        <button class="mark" type="button" data-wish="${esc(it.id)}" aria-pressed="${isWish}">${isWish ? t("♥ 찜함", "♥ Saved") : t("♡ 찜", "♡ Save")}</button>
        <button class="mark" type="button" data-tried="${esc(it.id)}" aria-pressed="${isTried}">${isTried ? t("✅ 먹어봄", "✅ Tried") : t("✓ 먹어봄", "✓ Tried")}</button>
        ${it.source && it.source.url ? `<a class="source" href="${esc(it.source.url)}" target="_blank" rel="noopener noreferrer">${t("출처", "Source")}</a>` : ""}
      </div>
    </div>
    ${it.srcNote ? `<p class="srcnote">${esc(it.srcNote)}</p>` : ""}
  </article>`;
}

/* ---------- list ---------- */
function renderList() {
  const co = cur();
  const q = norm(state.q);
  const list = $("#list");
  const sections = [];
  let shown = 0;

  co.themes.forEach((th) => {
    if (state.ch !== "all" && state.ch !== th.id) return;
    const items = co.items
      .filter((it) => it.ch === th.id)
      .sort((a, b) => a.rank - b.rank)
      .filter((it) => passes(it, co, q));
    if (!items.length) return;
    shown += items.length;
    const note = pick(th.note) || pick(th.tip);
    sections.push(`<section class="theme" id="theme-${esc(th.id)}" aria-labelledby="h-${esc(th.id)}">
      <div class="theme-head">
        <div class="theme-emoji" aria-hidden="true">${th.emoji}</div>
        <div>
          <h2 id="h-${esc(th.id)}">${esc(pick(th.name))}<span class="count">${items.length}${t("개", "")}</span></h2>
          <p class="theme-desc">${esc(pick(th.desc))}</p>
        </div>
      </div>
      ${note ? `<p class="theme-note">${esc(note)}</p>` : ""}
      ${th.basis ? `<p class="basis">${t("랭킹 기준", "Ranking basis")} · ${esc(th.basis)}</p>` : ""}
      <div class="cards">${items.map((it) => cardHTML(it, co)).join("")}</div>
    </section>`);
  });

  if (!sections.length) {
    let title = t("검색 결과가 없어요", "Nothing matched");
    let desc = t("메뉴명이나 브랜드를 다른 말로 검색해 보세요.", "Try another menu name or brand.");
    if (state.quick.wish && !countOf(marks.wish)) {
      title = t("아직 찜한 메뉴가 없어요", "Nothing saved yet");
      desc = t("카드의 ‘♡ 찜’을 눌러 먹킷리스트에 담아보세요.", "Tap ♡ Save on a card to add it to your eat list.");
    } else if (state.quick.tried && !countOf(marks.tried)) {
      title = t("아직 ‘먹어봄’ 표시한 메뉴가 없어요", "Nothing marked as tried yet");
      desc = t("이미 먹어본 메뉴에 ✓ 먹어봄을 눌러 기록해 두세요.", "Tap ✓ Tried on what you have eaten.");
    } else if (state.quick.cheap) {
      title = t("조건에 맞는 가성비 메뉴가 없어요", "No items in that price range");
      desc = t("가격 미확인 메뉴는 이 필터에서 제외됩니다.", "Items with an unknown price are excluded from this filter.");
    }
    list.innerHTML = `<div class="empty"><span class="big">🍽️</span><h3>${esc(title)}</h3><p>${esc(desc)}</p></div>`;
  } else {
    list.innerHTML = sections.join("");
  }

  const bits = [];
  if (q) bits.push(t(`‘${state.q.trim()}’ 검색`, `“${state.q.trim()}”`));
  if (state.quick.badge) {
    const lbl = BADGE_LABEL[state.quick.badge];
    if (lbl) bits.push(pick(lbl));
  }
  if (state.quick.cheap) bits.push(pick(co.cheapLabel));
  if (state.quick.wish) bits.push(t("찜한 메뉴만", "saved only"));
  if (state.quick.tried) bits.push(t("먹어봄만", "tried only"));
  const rl = $("#resultLine");
  if (bits.length) {
    rl.hidden = false;
    rl.innerHTML = t(`조건에 맞는 메뉴 <b>${shown}개</b> · ${esc(bits.join(" · "))}`,
                     `<b>${shown}</b> shown · ${esc(bits.join(" · "))}`);
  } else {
    rl.hidden = true;
  }

  bindCards();
  updateFab();
}

/* ---------- past-season archive ---------- */
function archiveCardHTML(it) {
  const photo = (window.NMR_IMG || {})[it.id] || "";
  const credit = (window.NMR_CREDIT || {})[it.id];
  const reason = pick(it.archiveReason);
  return `<article class="archive-card" data-id="${esc(it.id)}">
    ${photo ? `<figure class="archive-photo">
      <img src="${esc(photo)}" alt="${esc(it.name)}" width="480" height="300" loading="lazy" decoding="async">
      ${credit ? `<figcaption class="photo-src">${t("사진", "Photo")}: <a href="credits.html">${esc(credit.label)}</a></figcaption>` : ""}
    </figure>` : ""}
    <div class="archive-body">
      <span class="archive-tag">🕰️ ${esc(String(it.archivedAt || "").replace(/-/g, "."))} ${t("판매 종료", "retired")}</span>
      <span class="brand">${esc(it.brand)}</span>
      <h3>${esc(it.name)}</h3>
      ${it.local ? `<p class="archive-local" lang="ja">${esc(it.local)}</p>` : ""}
      <p class="archive-price">${esc(it.price.disp || "")}${it.price.note ? ` · ${esc(it.price.note)}` : ""}</p>
      ${reason ? `<p class="archive-reason">${esc(reason)}</p>` : ""}
    </div>
  </article>`;
}

function renderArchive() {
  const co = cur();
  const sec = $("#archiveSection");
  if (!sec) return;
  const list = co.archive || [];
  if (!list.length) { sec.hidden = true; return; }
  sec.hidden = false;
  $("#archiveTitle").textContent = t("지난 시즌 아카이브", "Past-season archive");
  $("#archiveSub").textContent = t("판매가 끝나 메인 목록에서 내려간 메뉴", "Retired items moved out of the main list");
  $("#archiveCount").textContent = `${list.length}${t("개", "")}`;
  $("#archiveNote").textContent = t(
    "공식 사이트에서 판매 종료가 확인된 한정·시즌 메뉴입니다. 지우지 않고 기록으로 남겨 둡니다.",
    "Limited or seasonal items confirmed no longer sold on the brand's official site. Kept for reference."
  );
  $("#archiveCards").innerHTML = list.map(archiveCardHTML).join("");
}

/* ---------- card interactions ---------- */
function bindCards() {
  document.querySelectorAll("#list .copy").forEach((b) => {
    b.addEventListener("click", async () => {
      await copyText(b.dataset.copy, t("원문 이름을 복사했어요: ", "Copied: ") + b.dataset.copy);
    });
  });
  document.querySelectorAll("#list [data-wish]").forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.dataset.wish;
      toggleMark("wish", id);
      toast(marks.wish[id] ? t("찜 목록에 담았어요 ♥", "Saved to your list ♥") : t("찜을 뺐어요", "Removed from saved"));
      renderList();
      renderControls();
      if (drawerOpen) renderDrawer();
    });
  });
  document.querySelectorAll("#list [data-tried]").forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.dataset.tried;
      toggleMark("tried", id);
      toast(marks.tried[id] ? t("먹어봄 도장! ✅", "Marked as tried ✅") : t("도장을 지웠어요", "Removed the mark"));
      renderList();
      renderControls();
      if (drawerOpen) renderDrawer();
    });
  });
}

function toggleMark(kind, id) {
  if (marks[kind][id]) delete marks[kind][id];
  else marks[kind][id] = true;
  saveMarks();
}

/* ---------- tips / guide / footer ---------- */
function renderTips() {
  const co = cur();
  const sec = $("#tipsSection");
  if (!co.tips || !co.tips.length) { sec.hidden = true; return; }
  sec.hidden = false;
  $("#tipsTitle").textContent = pick(co.tipsTitle);
  $("#tipGrid").innerHTML = co.tips.map((tip) => `
    <article class="tip">
      <span class="tip-no">${String(tip.no).padStart(2, "0")}</span>
      <h3>${esc(pick(tip.title))}</h3>
      <p>${esc(pick(tip.body))}</p>
    </article>`).join("");
}

function renderGuide() {
  const co = cur();
  $("#guideTitle").textContent = t("이 사이트 읽는 법", "How to read this page");
  $("#guideList").innerHTML = co.guide.map((g) => `
    <li><b>${esc(pick(g.title))}</b>${esc(pick(g.body))}</li>`).join("");
  const wrap = $("#sourcesWrap");
  if (co.sources && co.sources.length) {
    wrap.hidden = false;
    wrap.innerHTML = `<b>${t("참고한 곳", "Sources")}</b> · ${co.sources.map((s) => `<span>${esc(s)}</span>`).join("")}`;
  } else {
    wrap.hidden = true;
  }
}

function renderFooter() {
  const co = cur();
  $("#footerDate").textContent = co.updated.replace(/-/g, ".");
  const total = ORDER.reduce((a, c) => a + (DATA[c] ? DATA[c].items.length : 0), 0);
  $("#footerTotal").textContent = t(`5개국 ${total}개`, `${total} menus across 5 countries`);
  $("#footerFine").textContent = t(
    "출처: 각 국가 원본 페이지에 정리된 공식 사이트·보도자료·현지 리뷰. 가격·판매 여부는 방문 시점에 다시 확인하세요. 본 사이트는 광고·제휴 없이 개인이 정리한 참고 자료입니다.",
    "Sources: official sites, press releases and local reviews collected on each country's page. Re-check prices and availability on site. An independent reference with no ads or affiliate links."
  );
  const menus = ORDER.reduce((a, c) => a + (DATA[c] ? DATA[c].items.length : 0), 0);
  $("#brandTagline").textContent = t("5개국 디저트·신상", `5 countries · ${menus} menus`);
}

/* ---------- drawer ---------- */
let drawerOpen = false;

function listMarks() {
  const co = cur();
  return co.items
    .filter((it) => marks.wish[it.id] || marks.tried[it.id])
    .sort((a, b) => themeOrder(a.ch) - themeOrder(b.ch) || a.rank - b.rank);
}

function sumOf(items, key) {
  return items.reduce((a, it) => a + (it.price.unknown ? 0 : (it.price[key] || 0)), 0);
}

function renderDrawer() {
  const co = cur();
  const items = listMarks();
  const triedNum = items.filter((it) => marks.tried[it.id]).length;
  const pct = items.length ? Math.round((triedNum / items.length) * 100) : 0;

  $("#drawerTitle").textContent = `🧺 ${t("내 먹킷리스트", "My eat list")} · ${pick(co.name)}`;
  $("#drawerSub").textContent = t("찜과 먹어봄은 이 기기에만 저장돼요", "Saved only on this device");
  $("#progressText").textContent = items.length
    ? t(`${items.length}개 중 ${triedNum}개 먹음`, `${triedNum} of ${items.length} tried`)
    : t("아직 비어 있어요", "Nothing here yet");
  $("#progressPct").textContent = pct + "%";
  $("#progressFill").style.width = pct + "%";
  $("#progressFill").parentNode.setAttribute("aria-valuenow", String(pct));

  const allMin = sumOf(items, "min");
  const leftMin = sumOf(items.filter((it) => !marks.tried[it.id]), "min");
  const allKrw = sumOf(items, "krwMin");
  const leftKrw = sumOf(items.filter((it) => !marks.tried[it.id]), "krwMin");
  const isWon = co.currency.code === "KRW";
  const val = (local, krw) => isWon
    ? `${esc(money(local, co))}`
    : `${esc(money(local, co))}<small>${esc(krwText(krw))}</small>`;

  $("#sumAllCap").textContent = t("전체 예상 합계", "Estimated total");
  $("#sumLeftCap").textContent = t("남은 예상 합계", "Left to spend");
  $("#sumAll").innerHTML = items.length ? val(allMin, allKrw) : "—";
  $("#sumLeft").innerHTML = items.length ? val(leftMin, leftKrw) : "—";
  const unknownN = items.filter((it) => it.price.unknown).length;
  $("#sumNote").textContent = items.length
    ? t(`최저가 기준 합계${unknownN ? ` · 가격 미확인 ${unknownN}개 제외` : ""}`,
        `Lowest listed price${unknownN ? ` · ${unknownN} without a price excluded` : ""}`)
    : t("찜하거나 먹어봄 표시를 하면 합계가 계산돼요", "Save or mark items and the total adds up");
  $("#copyKit").textContent = t("📋 카톡 공유용 복사", "📋 Copy for sharing");
  $("#clearKit").textContent = t("비우기", "Clear");
  $("#drawerClose").setAttribute("aria-label", t("먹킷리스트 닫기", "Close the eat list"));

  const body = $("#drawerBody");
  if (!items.length) {
    body.innerHTML = `<p class="kit-empty">${t("카드에서 ♡ 찜이나 ✓ 먹어봄을 눌러 이 나라의 먹킷리스트를 채워보세요.", "Tap ♡ Save or ✓ Tried on a card to build this country's list.")}</p>`;
    return;
  }
  body.innerHTML = `<ul class="kit-list">${items.map((it) => {
    const done = !!marks.tried[it.id];
    const ch = themeOf(it.ch);
    return `<li class="kit-row${done ? " done" : ""}">
      <button class="kit-check" type="button" role="checkbox" aria-checked="${done}" data-check="${esc(it.id)}" aria-label="${esc(it.name)} ${t("먹어봄", "tried")}">${done ? "✓" : ""}</button>
      <div class="kit-text">
        <a class="kit-name" href="#card-${esc(it.id)}" data-jump="${esc(it.id)}">${ch.emoji} ${esc(it.name)}</a>
        <span class="kit-sub">${esc(it.brand || pick(ch.name))} · ${esc(it.price.disp || t("가격 미확인", "price unknown"))}${typeof it.rating === "number" ? ` · ★ ${it.rating.toFixed(1)}` : ""}</span>
      </div>
      <div class="kit-actions">
        <button class="mini" type="button" data-unwish="${esc(it.id)}" aria-pressed="${!!marks.wish[it.id]}" aria-label="${t("찜 해제", "Remove from saved")}">♡</button>
      </div>
    </li>`;
  }).join("")}</ul>`;

  body.querySelectorAll("[data-check]").forEach((b) => {
    b.addEventListener("click", () => {
      toggleMark("tried", b.dataset.check);
      renderDrawer();
      renderList();
      renderControls();
    });
  });
  body.querySelectorAll("[data-unwish]").forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.dataset.unwish;
      if (marks.wish[id]) { delete marks.wish[id]; saveMarks(); }
      if (!marks.tried[id]) { /* 찜만 있었다면 목록에서 사라짐 */ }
      renderDrawer();
      renderList();
      renderControls();
      toast(t("찜을 뺐어요", "Removed from saved"));
    });
  });
  body.querySelectorAll("[data-jump]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      closeDrawer();
      const el = document.getElementById("card-" + a.dataset.jump);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });
}

function openDrawer() {
  drawerOpen = true;
  renderDrawer();
  const panel = $("#drawer");
  const scrim = $("#scrim");
  panel.hidden = false;
  scrim.hidden = false;
  requestAnimationFrame(() => {
    panel.classList.add("open");
    scrim.classList.add("open");
  });
  document.body.style.overflow = "hidden";
  $("#drawerClose").focus({ preventScroll: true });
}
function closeDrawer() {
  drawerOpen = false;
  const panel = $("#drawer");
  const scrim = $("#scrim");
  panel.classList.remove("open");
  scrim.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => {
    if (!drawerOpen) { panel.hidden = true; scrim.hidden = true; }
  }, 240);
}

/* ---------- share / copy ---------- */
function kitText() {
  const co = cur();
  const items = listMarks();
  const wish = items.filter((it) => marks.wish[it.id]);
  const tried = items.filter((it) => marks.tried[it.id]);
  const isWon = co.currency.code === "KRW";
  const line = (mark, it) => {
    const p = it.price.unknown
      ? t("가격 미확인", "price unknown")
      : money(it.price.min, co) + (isWon ? "" : ` (${krwText(it.price.krwMin)})`);
    return `${mark} ${it.brand ? it.brand + " " : ""}${it.name} — ${p}${typeof it.rating === "number" ? ` (★${it.rating.toFixed(1)})` : ""}`;
  };
  const all = isWon ? money(sumOf(items, "min"), co) : `${money(sumOf(items, "min"), co)} (${krwText(sumOf(items, "krwMin"))})`;
  const lines = [
    t(`🧺 내 먹킷리스트 · ${pick(co.name)} · 신메뉴 랭킹`, `🧺 My eat list · ${pick(co.name)} · New Menu Rank`),
    t(`찜 ${wish.length}개 · 먹어봄 ${tried.length}개 · 예상 합계 ${items.length ? all : "0원"}`,
      `${wish.length} saved · ${tried.length} tried · total ${items.length ? all : "0"}`),
    ""
  ];
  if (wish.length) {
    lines.push(t("[찜]", "[Saved]"));
    wish.forEach((it) => lines.push(line("♡", it)));
    lines.push("");
  }
  if (tried.length) {
    lines.push(t("[먹어봄]", "[Tried]"));
    tried.forEach((it) => lines.push(line("✅", it)));
    lines.push("");
  }
  if (!items.length) lines.push(t("아직 담은 메뉴가 없어요.", "Nothing on the list yet."));
  lines.push(SITE_URL + (state.country === "kr" ? "" : `?country=${state.country}`));
  return lines.join("\n");
}

async function copyText(text, okMsg) {
  try {
    await navigator.clipboard.writeText(text);
    toast(okMsg || t("복사했어요", "Copied"));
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
    toast(ok ? (okMsg || t("복사했어요", "Copied"))
             : t("복사가 막혔어요. 목록을 직접 선택해 주세요.", "Copy was blocked — select the list manually."));
  }
}

let toastTimer = null;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => { el.hidden = true; }, 220);
  }, 2400);
}

function updateFab() {
  const n = countOf(marks.wish) + countOf(marks.tried);
  $("#fabCount").textContent = String(n);
  $("#fab").setAttribute("aria-label",
    t(`내 먹킷리스트 열기 (${n}개)`, `Open my eat list (${n})`));
  $("#fab .fab-text").textContent = t("먹킷리스트", "Eat list");
}

/* ---------- url ---------- */
function syncUrl() {
  const p = new URLSearchParams();
  if (state.country !== "kr") p.set("country", state.country);
  if (state.lang !== "ko") p.set("lang", state.lang);
  if (state.ch !== "all") p.set("ch", state.ch);
  const qs = p.toString();
  history.replaceState(null, "", qs ? "?" + qs : location.pathname);
}

function readUrl() {
  const p = new URLSearchParams(location.search);
  const c = p.get("country");
  if (c && DATA[c]) state.country = c;
  const l = p.get("lang");
  if (l === "en" || l === "ko") state.lang = l;
  const ch = p.get("ch");
  if (ch && cur().themes.some((th) => th.id === ch)) state.ch = ch;
}

/* ---------- language ---------- */
function setLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.body.dataset.lang = lang;
  document.querySelectorAll("[data-lang-btn]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.langBtn === lang));
  });
  renderAll();
  if (drawerOpen) renderDrawer();
  syncUrl();
}

/* ---------- render all ---------- */
function renderAll() {
  renderCountries();
  renderHero();
  renderControls();
  renderList();
  renderArchive();
  renderTips();
  renderGuide();
  renderFooter();
  updateFab();
  bindCountryClicks();
  if (drawerOpen) renderDrawer();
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
  readUrl();
  document.body.dataset.country = state.country;
  document.documentElement.lang = state.lang;
  document.body.dataset.lang = state.lang;
  document.querySelectorAll("[data-lang-btn]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.langBtn === state.lang));
    b.addEventListener("click", () => setLang(b.dataset.langBtn));
  });

  loadMarks(state.country);
  renderAll();
  bindCountryClicks();
  syncUrl();

  // 검색
  const input = $("#search");
  const clear = $("#clearSearch");
  let timer = null;
  input.addEventListener("input", () => {
    clear.hidden = !input.value;
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = input.value;
      renderList();
    }, 120);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { input.value = ""; clear.hidden = true; state.q = ""; renderList(); }
  });
  clear.addEventListener("click", () => {
    input.value = "";
    clear.hidden = true;
    state.q = "";
    renderList();
    input.focus();
  });

  // 드로어
  $("#fab").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#scrim").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawerOpen) closeDrawer(); });
  $("#copyKit").addEventListener("click", () => copyText(kitText(), t("먹킷리스트를 복사했어요. 카톡에 붙여넣기!", "Eat list copied — paste it into KakaoTalk!")));
  $("#clearKit").addEventListener("click", () => {
    if (!listMarks().length) return;
    if (!window.confirm(t("이 나라의 찜·먹어봄을 모두 지울까요?", "Clear all saved and tried items for this country?"))) return;
    marks.wish = {};
    marks.tried = {};
    saveMarks();
    renderDrawer();
    renderList();
    renderControls();
    toast(t("먹킷리스트를 비웠어요", "Eat list cleared"));
  });

  initAnalytics();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
