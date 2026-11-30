import { LitElement as rt, nothing as E, html as l, css as J, svg as c } from "lit";
import { property as at, state as G } from "lit/decorators.js";
const x = () => window.salla ?? window.Salla, I = async () => {
  var t, r;
  try {
    await ((r = (t = x()) == null ? void 0 : t.onReady) == null ? void 0 : r.call(t));
  } catch {
  }
}, U = () => {
  var t, r, a, e, i;
  try {
    const n = ((r = (t = x()) == null ? void 0 : t.lang) == null ? void 0 : r.locale) ?? ((i = (e = (a = x()) == null ? void 0 : a.config) == null ? void 0 : e.get) == null ? void 0 : i.call(e, "user.language_code"));
    if (typeof n == "string" && n) return n.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, K = () => U() === "en", f = (t, r) => K() ? r : t, $ = (t, r = "") => {
  if (t == null) return r;
  if (typeof t == "string") {
    const a = t.trim();
    if (a.startsWith("{") && a.endsWith("}"))
      try {
        return $(JSON.parse(a), r);
      } catch {
      }
    return a || r;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const a = t, e = a[U()] ?? a.ar ?? a.en ?? Object.values(a).find((i) => typeof i == "string" && i);
    return typeof e == "string" && e.trim() ? e : r;
  }
  return r;
}, p = (t, r = "") => {
  const a = Array.isArray(t) ? t[0] : t, e = typeof a == "object" && a ? a.value : a;
  return e == null || e === "" ? r : String(e);
}, m = (t, r = 0) => {
  const a = Number(t);
  return t === "" || t == null || !Number.isFinite(a) ? r : a;
}, y = (t, r = !1) => t == null || t === "" ? r : t === !0 || t === "true" || t === 1 || t === "1", et = (t) => Array.isArray(t) ? t : [], k = (t) => {
  const r = typeof t == "object" && t ? t.amount : t, a = Number(r);
  return Number.isFinite(a) ? a : 0;
}, it = (t) => {
  if (!t) return null;
  const r = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(r) && r > Date.now() ? r : null;
};
function X(t) {
  var d, u, b, v, g, A, z, S, s;
  const r = k(t == null ? void 0 : t.sale_price), a = k((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), e = r && r < a ? r : k(t == null ? void 0 : t.price) || a, i = Math.max(k(t == null ? void 0 : t.regular_price), k(t == null ? void 0 : t.price), e), n = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((h) => String((h == null ? void 0 : h.url) ?? h ?? "")).filter(Boolean), o = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((d = t == null ? void 0 : t.image) == null ? void 0 : d.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? n[0] ?? ""),
    images: n,
    price: e,
    regular: i,
    discount: i > e ? Math.round((1 - e / i) * 100) : 0,
    rating: k(((u = t == null ? void 0 : t.rating) == null ? void 0 : u.stars) ?? ((b = t == null ? void 0 : t.rating) == null ? void 0 : b.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: k((v = t == null ? void 0 : t.rating) == null ? void 0 : v.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : k(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: o == null || o === "" || !Number.isFinite(Number(o)) ? null : Number(o),
    endsAt: it((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((g = t == null ? void 0 : t.category) == null ? void 0 : g.name) ?? ((z = (A = t == null ? void 0 : t.categories) == null ? void 0 : A[0]) == null ? void 0 : z.name) ?? ""),
    brand: String(((S = t == null ? void 0 : t.brand) == null ? void 0 : S.name) ?? ""),
    promo: String(((s = t == null ? void 0 : t.promotion) == null ? void 0 : s.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const Z = (t) => (Array.isArray(t) ? t : []).map((r) => Number(typeof r == "object" && r ? r.value : r)).filter((r) => Number.isFinite(r) && r > 0), C = /* @__PURE__ */ new Map();
async function nt(t) {
  var e, i, n;
  const r = (e = x()) == null ? void 0 : e.product;
  if (!r) return null;
  const a = r.getDetails ? r.getDetails.bind(r) : (n = (i = r.api) == null ? void 0 : i.getDetails) == null ? void 0 : n.bind(r.api);
  if (!a) return null;
  try {
    const o = await a(t, ["images", "sold_quantity", "category"]), d = X((o == null ? void 0 : o.data) ?? o);
    return d.name ? d : null;
  } catch {
    return null;
  }
}
async function Q(t) {
  await I();
  const r = "ids:" + t.join(",");
  return C.has(r) || C.set(r, Promise.all(t.map(nt)).then((a) => a.filter((e) => !!e))), C.get(r);
}
async function O(t, r = [], a = 12) {
  await I();
  const e = `src:${t}:${r.join(",")}:${a}`;
  return C.has(e) || C.set(e, (async () => {
    var o, d, u, b;
    const i = (o = x()) == null ? void 0 : o.product, n = i != null && i.fetch ? i.fetch.bind(i) : (u = (d = i == null ? void 0 : i.api) == null ? void 0 : d.fetch) == null ? void 0 : u.bind(i.api);
    if (!n) return [];
    try {
      const v = { source: t, per_page: a };
      r.length && (v.source_value = r);
      const g = await n(v);
      return (Array.isArray(g == null ? void 0 : g.data) ? g.data : Array.isArray(g) ? g : ((b = g == null ? void 0 : g.data) == null ? void 0 : b.products) ?? []).map(X).filter((z) => z.name).slice(0, a);
    } catch {
      return [];
    }
  })()), C.get(e);
}
async function st(t, r = "best_selling", a = 12) {
  const e = Z(t);
  if (e.length) return { items: (await Q(e)).slice(0, a), auto: !1 };
  let i = await O(r, [], a);
  return !i.length && r !== "latest" && (i = await O("latest", [], a)), { items: i, auto: !0 };
}
const P = (t) => {
  var r, a;
  try {
    const e = (a = (r = x()) == null ? void 0 : r.money) == null ? void 0 : a.call(r, t);
    if (e) return String(e);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${f("ر.س", "SAR")}`;
};
async function ot(t, r = 1, a) {
  var e, i, n;
  await I();
  try {
    return await ((n = (i = (e = x()) == null ? void 0 : e.cart) == null ? void 0 : i.addItem) == null ? void 0 : n.call(i, a ? { id: t, quantity: r, notes: a } : { id: t, quantity: r })), !0;
  } catch {
    return !1;
  }
}
function ct(t, r = !0) {
  var a, e, i;
  try {
    (i = r ? (a = x()) == null ? void 0 : a.success : (e = x()) == null ? void 0 : e.error) == null || i(t);
  } catch {
  }
}
const lt = (t, r) => {
  var a, e, i;
  try {
    (i = (e = (a = x()) == null ? void 0 : a.event) == null ? void 0 : e.on) == null || i.call(e, t, r);
  } catch {
  }
}, dt = (t) => `${Math.round(t)}٪`.replace("٪", K() ? "%" : "٪"), q = "tw_smart_mem_v1", H = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function tt() {
  try {
    return { ...H(), ...JSON.parse(localStorage.getItem(q) || "{}") };
  } catch {
    return H();
  }
}
function ht(t) {
  try {
    localStorage.setItem(q, JSON.stringify(t));
  } catch {
  }
}
function D(t) {
  const r = tt();
  return t(r), ht(r), r;
}
function gt() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(q), sessionStorage.setItem(q, "1");
  } catch {
  }
  return t ? D((r) => {
    r.visits += 1, r.last = Date.now();
  }) : tt();
}
const j = (t, r = 1) => D((a) => {
  a.seen[t.id] = (a.seen[t.id] || 0) + r, a.prices = [...a.prices.slice(-29), t.price], t.category && (a.tags[t.category] = (a.tags[t.category] || 0) + r);
});
let T = !1;
function pt() {
  T || (T = !0, lt("cart::item.added", (t) => {
    var a;
    const r = Number(((a = t == null ? void 0 : t.data) == null ? void 0 : a.product_id) ?? 0);
    r && D((e) => {
      e.carted.includes(r) || (e.carted = [...e.carted.slice(-40), r]);
    });
  }));
}
const ut = () => {
  const t = innerWidth, r = navigator.userAgent;
  return /iPad|Tablet/i.test(r) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(r) || t < 700 ? "mobile" : "desktop";
}, ft = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var bt = Object.defineProperty, mt = (t, r, a, e) => {
  for (var i = void 0, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (i = o(r, a, i) || i);
  return i && bt(r, a, i), i;
};
const xt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, V = /* @__PURE__ */ new Set();
function vt(t) {
  const r = xt[t];
  if (!r || V.has(r)) return r;
  V.add(r);
  const a = document.createElement("link");
  return a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(r)}:wght@400;500;700;800&display=swap`, document.head.appendChild(a), r;
}
const yt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, wt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], L = class L extends rt {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), pt(), gt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((r) => {
      var a;
      r.some((e) => e.isIntersecting) && (this.setAttribute("in", ""), (a = this.io) == null || a.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var r;
    super.disconnectedCallback(), (r = this.io) == null || r.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const r = this.c, a = ut();
    return !!(y(r.s_hide_mobile) && a === "mobile" || y(r.s_hide_desktop) && a !== "mobile");
  }
  vars(r = "") {
    const a = this.c, e = [], i = (o, d) => {
      d !== "" && d != null && e.push(`${o}:${d}`);
    };
    y(a.s_custom_colors) && (i("--a", a.s_accent || ""), i("--a2", a.s_accent2 || ""), i("--bgc", a.s_bg || ""), i("--fgc", a.s_text || ""), i("--cardc", a.s_card || "")), i("--r", `${m(a.s_radius, 22)}px`), i("--gap", `${m(a.s_gap, 18)}px`), i("--ts", `${m(a.s_title_size, 38)}px`), i("--fs", `${m(a.s_text_size, 16)}px`), i("--pt", `${m(a.s_pad_top, 56)}px`), i("--pb", `${m(a.s_pad_bottom, 56)}px`), i("--maxw", yt[p(a.s_width, "normal")] ?? "1240px"), i("--sh", wt[Math.max(0, Math.min(5, m(a.s_shadow, 2)))]), i("--ms", `${m(a.s_anim_ms, 700)}ms`), i("--ov", String(m(a.s_overlay, 45) / 100)), a.s_bg_image && i("--bgimg", `url("${String(a.s_bg_image)}")`);
    const n = vt(p(a.s_font, "inherit"));
    return n && i("font-family", `'${n}', inherit`), e.join(";") + (r ? ";" + r : "");
  }
  cls() {
    const r = this.c;
    return [
      "sec",
      `th-${p(r.s_theme, "auto")}`,
      `al-${p(r.s_align, "start")}`,
      `an-${p(r.s_anim, "rise")}`,
      `pt-${p(r.s_pattern, "none")}`,
      `bs-${p(r.s_btn_style, "pill")}`,
      y(r.s_border) ? "bordered" : "",
      y(r.s_stagger, !0) ? "stagger" : "",
      r.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(r, a = {}, e = "", i = "", n = !0) {
    if (this.hiddenNow()) return E;
    const o = this.c, d = $(o.eyebrow, a.eyebrow ?? ""), u = $(o.title, a.title ?? ""), b = $(o.subtitle, a.sub ?? ""), v = n && y(o.s_show_head, !0) && (d || u || b);
    return l`<section class="${this.cls()} ${e}" style=${this.vars(i)} id=${String(o.s_anchor || "") || E}>
      <div class="wrap">${v ? l`<header class="head">${d ? l`<span class="eyebrow">${d}</span>` : ""}${u ? l`<h2 class="title">${u}</h2>` : ""}${b ? l`<p class="sub">${b}</p>` : ""}</header>` : ""}
      ${r}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(r) {
    const a = r.filter(Boolean);
    return !a.length || !ft() || !y(this.c.s_hints, !0) ? "" : l`<aside class="hints" role="note"><b>💡 ${f("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${a.map((e) => l`<li>${e}</li>`)}</ul></aside>`;
  }
  card(r, a = {}) {
    var e;
    return l`<article class="pc ${r.available ? "" : "oos"}">
      <a class="ph" href=${r.url} @click=${() => j(r)}><img src=${r.image} alt=${r.name} loading="lazy" />${(e = a.badges) != null && e.length ? l`<span class="badges">${a.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${r.url} @click=${() => j(r)}>${r.name}</a>
        <div class="pr"><b>${P(r.price)}</b>${r.regular > r.price ? l`<s>${P(r.regular)}</s>` : ""}</div>
        ${a.rating !== !1 && r.rating > 0 ? l`<div class="rt">★ ${r.rating.toFixed(1)}${r.ratingCount ? l` <small>(${r.ratingCount})</small>` : ""}</div>` : ""}
        ${a.extra ?? ""}
        ${a.quick !== !1 ? l`<button class="btn sm" ?disabled=${!r.available} @click=${() => this.add(r)}>${r.available ? f("أضف للسلة", "Add to cart") : f("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(r, a = 1, e) {
    j(r, 3), await ot(r.id, a, e) ? ct(f("تمت الإضافة للسلة", "Added to cart")) : location.href = r.url;
  }
};
L.base = J`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  /* On dark themes a dark store colour disappears; lift it so icons, prices and buttons stay readable. */
  .th-dark, .th-midnight { --A: color-mix(in srgb, var(--a, var(--color-primary, #b88a44)) 62%, #fff); } .th-dark .btn:not(.ghost), .th-midnight .btn:not(.ghost) { color: #111; } .th-dark .bdg:not(.alt):not(.ok):not(.warn):not(.soft), .th-midnight .bdg:not(.alt):not(.ok):not(.warn):not(.soft) { color: #111; }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
let N = L;
mt([
  at({ type: Object })
], N.prototype, "config");
const W = {
  truck: c`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: c`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: c`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: c`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: c`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: c`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: c`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: c`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: c`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: c`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: c`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: c`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: c`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: c`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: c`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: c`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: c`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: c`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: c`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: c`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: c`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: c`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: c`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: c`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: c`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: c`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: c`<path d="M12 5v14M5 12h14"/>`,
  close: c`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: c`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: c`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function Y(t, r = 24) {
  const a = p(t, "check"), e = W[a] ?? W.check;
  return l`<svg class="ic-svg" width=${r} height=${r} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;
}
var kt = Object.defineProperty, B = (t, r, a, e) => {
  for (var i = void 0, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (i = o(r, a, i) || i);
  return i && kt(r, a, i), i;
};
const F = class F extends N {
  constructor() {
    super(...arguments), this.step = 0, this.picks = [], this.res = null;
  }
  qs() {
    const r = this.c, a = et(r.options).map((e) => ({ step: m(p(e.step, "1"), 1), icon: p(e.icon, "check"), label: $(e.label), price: p(e.price, "any"), sort: p(e.sort, "any"), ids: Z(e.products) })).filter((e) => e.label);
    return [r.q1, r.q2, r.q3].map((e, i) => ({ q: $(e), o: a.filter((n) => n.step === i + 1) })).filter((e) => e.q && e.o.length);
  }
  willUpdate(r) {
    r.has("config") && (this.step = 0, this.picks = [], this.res = null);
  }
  async pick(r) {
    var S;
    this.picks = [...this.picks, r];
    const a = this.qs();
    if (this.step + 1 < a.length) {
      this.step++;
      return;
    }
    this.step = a.length, this.res = null;
    const e = this.picks.flatMap((s) => s.ids), i = /* @__PURE__ */ new Map();
    for (const s of await Q([...new Set(e)])) i.set(s.id, s);
    for (const s of (await st([], p(this.c.auto_source, "best_selling"), 24)).items) i.has(s.id) || i.set(s.id, s);
    const n = [...i.values()].filter((s) => s.available);
    if (!n.length) {
      this.res = [];
      return;
    }
    const o = n.map((s) => s.price).sort((s, h) => s - h), d = o[0], u = o[o.length - 1] || 1, b = o[Math.floor(o.length / 2)], v = Math.max(1, ...n.map((s) => s.sold ?? 0)), g = (s) => {
      let h = 0, _ = 0;
      for (const w of this.picks) {
        w.ids.includes(s.id) && (h += 3), _ += 3;
        const R = (s.price - d) / Math.max(1, u - d);
        w.price === "low" ? h += 2 * (1 - R) : w.price === "high" ? h += 2 * R : w.price === "mid" && (h += 2 * (1 - Math.min(1, Math.abs(s.price - b) / Math.max(1, u - d)))), w.price !== "any" && (_ += 2), w.sort === "rating" ? (h += 2 * ((s.rating || 0) / 5), _ += 2) : w.sort === "sales" ? (h += 2 * ((s.sold ?? 0) / v), _ += 2) : w.sort === "offer" && (h += s.regular > s.price ? 2 : 0, _ += 2);
      }
      return _ ? h / _ : 0.5;
    }, A = n.map((s) => ({ p: s, score: g(s) })).sort((s, h) => h.score - s.score).slice(0, m(this.c.results, 4)), z = ((S = A[0]) == null ? void 0 : S.score) || 1;
    this.res = A.map((s) => ({ p: s.p, score: Math.round(72 + 26 * (s.score / z)) }));
  }
  reset() {
    this.step = 0, this.picks = [], this.res = null;
  }
  render() {
    const r = this.c, a = this.qs();
    if (!a.length) return this.hints([f("أضف الأسئلة والخيارات من إعدادات العنصر.", "Add questions and options.")]) || E;
    const e = this.step >= a.length, i = a[Math.min(this.step, a.length - 1)];
    return this.shell(l`<div class="panel q">
      <div class="prog">${a.map((n, o) => l`<i class=${o <= this.step ? "on" : ""}></i>`)}</div>
      ${e ? l`<h3>${$(r.result_title, f("اخترنا لك هذي", "Our picks for you"))}</h3>${y(r.show_why, !0) ? l`<p class="why">${f("بناءً على", "Based on")}: ${this.picks.map((n) => n.label).join(" · ")}</p>` : ""}
          <div class="grid">${this.res === null ? [1, 2, 3, 4].map(() => l`<div class="skel" style="height:320px"></div>`) : this.res.length ? this.res.map((n) => l`<div class="cell">${y(r.show_match, !0) ? l`<span class="m">${f("تطابق", "Match")} ${dt(n.score)}</span>` : ""}${this.card(n.p)}</div>`) : l`<p>${f("ما لقينا تطابق، جرّب خيارات ثانية.", "No match, try other answers.")}</p>`}</div>
          <button class="lnk" @click=${this.reset}>${Y("return", 16)} ${$(r.restart, f("ابدأ من جديد", "Start over"))}</button>` : l`<h3>${i.q}</h3><div class="opts">${i.o.map((n) => l`<button class="o" @click=${() => this.pick(n)}><span>${Y(n.icon, 28)}</span><b>${n.label}</b></button>`)}</div>
          ${this.step ? l`<button class="lnk" @click=${() => {
      this.step--, this.picks = this.picks.slice(0, -1);
    }}>${f("رجوع", "Back")}</button>` : ""}`}
    </div>`);
  }
};
F.styles = [N.base, J`
    .q { text-align: center; } .prog { display: flex; gap: 8px; justify-content: center; margin-bottom: 22px; } .prog i { width: 46px; height: 5px; border-radius: 9px; background: var(--LINE); transition: background .4s; } .prog i.on { background: var(--A); }
    h3 { font-size: clamp(20px, 3vw, 30px); margin: 0 0 22px; }
    .opts { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; max-width: 860px; margin: 0 auto; }
    .o { all: unset; cursor: pointer; padding: 22px 14px; border-radius: var(--r); background: var(--CARD); border: 1.5px solid var(--LINE); display: grid; gap: 12px; justify-items: center; transition: transform .3s, border-color .3s; box-shadow: var(--sh); }
    .o:hover, .o:focus-visible { transform: translateY(-4px); border-color: var(--A); }
    .o span { width: 56px; height: 56px; border-radius: 18px; display: grid; place-items: center; background: color-mix(in srgb, var(--A) 16%, transparent); color: var(--A); }
    .th-dark .o span, .th-midnight .o span, .th-accent .o span, .th-glass .o span { background: color-mix(in srgb, var(--A) 45%, transparent); color: #fff; } .th-dark .prog i.on, .th-midnight .prog i.on { background: color-mix(in srgb, var(--A) 50%, #fff); } .o b { font-size: 16px; }
    .lnk { all: unset; cursor: pointer; margin-top: 20px; display: inline-flex; gap: 6px; align-items: center; opacity: .7; font-weight: 700; }
    .why { opacity: .75; margin: -10px 0 22px; }
    .grid { text-align: start; } .m { position: absolute; top: 10px; inset-inline-start: 10px; z-index: 2; background: var(--A); color: #fff; padding: 4px 10px; border-radius: 99px; font-size: 12px; font-weight: 800; }
    .cell { position: relative; }
  `];
let M = F;
B([
  G()
], M.prototype, "step");
B([
  G()
], M.prototype, "picks");
B([
  G()
], M.prototype, "res");
typeof M < "u" && M.registerSallaComponent("salla-thawq-quiz");
export {
  M as default
};
