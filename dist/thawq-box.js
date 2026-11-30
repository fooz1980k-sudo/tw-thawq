import { LitElement as Q, nothing as I, html as d, css as V, svg as o } from "lit";
import { property as Z, state as S } from "lit/decorators.js";
const f = () => window.salla ?? window.Salla, E = async () => {
  var t, r;
  try {
    await ((r = (t = f()) == null ? void 0 : t.onReady) == null ? void 0 : r.call(t));
  } catch {
  }
}, W = () => {
  var t, r, e, a, i;
  try {
    const n = ((r = (t = f()) == null ? void 0 : t.lang) == null ? void 0 : r.locale) ?? ((i = (a = (e = f()) == null ? void 0 : e.config) == null ? void 0 : a.get) == null ? void 0 : i.call(a, "user.language_code"));
    if (typeof n == "string" && n) return n.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, tt = () => W() === "en", h = (t, r) => tt() ? r : t, v = (t, r = "") => {
  if (t == null) return r;
  if (typeof t == "string") {
    const e = t.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return v(JSON.parse(e), r);
      } catch {
      }
    return e || r;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const e = t, a = e[W()] ?? e.ar ?? e.en ?? Object.values(e).find((i) => typeof i == "string" && i);
    return typeof a == "string" && a.trim() ? a : r;
  }
  return r;
}, b = (t, r = "") => {
  const e = Array.isArray(t) ? t[0] : t, a = typeof e == "object" && e ? e.value : e;
  return a == null || a === "" ? r : String(a);
}, p = (t, r = 0) => {
  const e = Number(t);
  return t === "" || t == null || !Number.isFinite(e) ? r : e;
}, m = (t, r = !1) => t == null || t === "" ? r : t === !0 || t === "true" || t === 1 || t === "1", x = (t) => {
  const r = typeof t == "object" && t ? t.amount : t, e = Number(r);
  return Number.isFinite(e) ? e : 0;
}, rt = (t) => {
  if (!t) return null;
  const r = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(r) && r > Date.now() ? r : null;
};
function J(t) {
  var c, l, g, w, u, G, A, F, q;
  const r = x(t == null ? void 0 : t.sale_price), e = x((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), a = r && r < e ? r : x(t == null ? void 0 : t.price) || e, i = Math.max(x(t == null ? void 0 : t.regular_price), x(t == null ? void 0 : t.price), a), n = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((M) => String((M == null ? void 0 : M.url) ?? M ?? "")).filter(Boolean), s = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((c = t == null ? void 0 : t.image) == null ? void 0 : c.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? n[0] ?? ""),
    images: n,
    price: a,
    regular: i,
    discount: i > a ? Math.round((1 - a / i) * 100) : 0,
    rating: x(((l = t == null ? void 0 : t.rating) == null ? void 0 : l.stars) ?? ((g = t == null ? void 0 : t.rating) == null ? void 0 : g.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: x((w = t == null ? void 0 : t.rating) == null ? void 0 : w.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : x(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: s == null || s === "" || !Number.isFinite(Number(s)) ? null : Number(s),
    endsAt: rt((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((u = t == null ? void 0 : t.category) == null ? void 0 : u.name) ?? ((A = (G = t == null ? void 0 : t.categories) == null ? void 0 : G[0]) == null ? void 0 : A.name) ?? ""),
    brand: String(((F = t == null ? void 0 : t.brand) == null ? void 0 : F.name) ?? ""),
    promo: String(((q = t == null ? void 0 : t.promotion) == null ? void 0 : q.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const et = (t) => (Array.isArray(t) ? t : []).map((r) => Number(typeof r == "object" && r ? r.value : r)).filter((r) => Number.isFinite(r) && r > 0), k = /* @__PURE__ */ new Map();
async function at(t) {
  var a, i, n;
  const r = (a = f()) == null ? void 0 : a.product;
  if (!r) return null;
  const e = r.getDetails ? r.getDetails.bind(r) : (n = (i = r.api) == null ? void 0 : i.getDetails) == null ? void 0 : n.bind(r.api);
  if (!e) return null;
  try {
    const s = await e(t, ["images", "sold_quantity", "category"]), c = J((s == null ? void 0 : s.data) ?? s);
    return c.name ? c : null;
  } catch {
    return null;
  }
}
async function it(t) {
  await E();
  const r = "ids:" + t.join(",");
  return k.has(r) || k.set(r, Promise.all(t.map(at)).then((e) => e.filter((a) => !!a))), k.get(r);
}
async function O(t, r = [], e = 12) {
  await E();
  const a = `src:${t}:${r.join(",")}:${e}`;
  return k.has(a) || k.set(a, (async () => {
    var s, c, l, g;
    const i = (s = f()) == null ? void 0 : s.product, n = i != null && i.fetch ? i.fetch.bind(i) : (l = (c = i == null ? void 0 : i.api) == null ? void 0 : c.fetch) == null ? void 0 : l.bind(i.api);
    if (!n) return [];
    try {
      const w = { source: t, per_page: e };
      r.length && (w.source_value = r);
      const u = await n(w);
      return (Array.isArray(u == null ? void 0 : u.data) ? u.data : Array.isArray(u) ? u : ((g = u == null ? void 0 : u.data) == null ? void 0 : g.products) ?? []).map(J).filter((A) => A.name).slice(0, e);
    } catch {
      return [];
    }
  })()), k.get(a);
}
async function nt(t, r = "best_selling", e = 12) {
  const a = et(t);
  if (a.length) return { items: (await it(a)).slice(0, e), auto: !1 };
  let i = await O(r, [], e);
  return !i.length && r !== "latest" && (i = await O("latest", [], e)), { items: i, auto: !0 };
}
const D = (t) => {
  var r, e;
  try {
    const a = (e = (r = f()) == null ? void 0 : r.money) == null ? void 0 : e.call(r, t);
    if (a) return String(a);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${h("ر.س", "SAR")}`;
};
async function K(t, r = 1, e) {
  var a, i, n;
  await E();
  try {
    return await ((n = (i = (a = f()) == null ? void 0 : a.cart) == null ? void 0 : i.addItem) == null ? void 0 : n.call(i, e ? { id: t, quantity: r, notes: e } : { id: t, quantity: r })), !0;
  } catch {
    return !1;
  }
}
async function ot(t) {
  var r, e, a;
  if (!t) return !1;
  try {
    return await ((a = (e = (r = f()) == null ? void 0 : r.cart) == null ? void 0 : e.addCoupon) == null ? void 0 : a.call(e, t)), !0;
  } catch {
    return !1;
  }
}
function X(t, r = !0) {
  var e, a, i;
  try {
    (i = r ? (e = f()) == null ? void 0 : e.success : (a = f()) == null ? void 0 : a.error) == null || i(t);
  } catch {
  }
}
const st = (t, r) => {
  var e, a, i;
  try {
    (i = (a = (e = f()) == null ? void 0 : e.event) == null ? void 0 : a.on) == null || i.call(a, t, r);
  } catch {
  }
}, C = "tw_smart_mem_v1", P = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function _() {
  try {
    return { ...P(), ...JSON.parse(localStorage.getItem(C) || "{}") };
  } catch {
    return P();
  }
}
function ct(t) {
  try {
    localStorage.setItem(C, JSON.stringify(t));
  } catch {
  }
}
function R(t) {
  const r = _();
  return t(r), ct(r), r;
}
function lt() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(C), sessionStorage.setItem(C, "1");
  } catch {
  }
  return t ? R((r) => {
    r.visits += 1, r.last = Date.now();
  }) : _();
}
const j = (t, r = 1) => R((e) => {
  e.seen[t.id] = (e.seen[t.id] || 0) + r, e.prices = [...e.prices.slice(-29), t.price], t.category && (e.tags[t.category] = (e.tags[t.category] || 0) + r);
});
function dt() {
  const t = [..._().prices].sort((r, e) => r - e);
  return t.length >= 3 ? t[Math.floor(t.length / 2)] : 0;
}
function ht(t, r = _()) {
  let e = (r.seen[t.id] || 0) * 2 + (r.carted.includes(t.id) ? 4 : 0) + (t.category && r.tags[t.category] || 0);
  const a = dt();
  return a && (e += Math.max(0, 2 - Math.abs(t.price - a) / a * 2)), e;
}
const gt = (t, r = !0) => {
  if (!r) return t;
  const e = _();
  return t.map((a, i) => ({ p: a, i, s: ht(a, e) })).sort((a, i) => i.s - a.s || a.i - i.i).map((a) => a.p);
};
let H = !1;
function ut() {
  H || (H = !0, st("cart::item.added", (t) => {
    var e;
    const r = Number(((e = t == null ? void 0 : t.data) == null ? void 0 : e.product_id) ?? 0);
    r && R((a) => {
      a.carted.includes(r) || (a.carted = [...a.carted.slice(-40), r]);
    });
  }));
}
const pt = () => {
  const t = innerWidth, r = navigator.userAgent;
  return /iPad|Tablet/i.test(r) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(r) || t < 700 ? "mobile" : "desktop";
}, ft = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var bt = Object.defineProperty, mt = (t, r, e, a) => {
  for (var i = void 0, n = t.length - 1, s; n >= 0; n--)
    (s = t[n]) && (i = s(r, e, i) || i);
  return i && bt(r, e, i), i;
};
const xt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, T = /* @__PURE__ */ new Set();
function vt(t) {
  const r = xt[t];
  if (!r || T.has(r)) return r;
  T.add(r);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(r)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), r;
}
const yt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, wt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], B = class B extends Q {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), ut(), lt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((r) => {
      var e;
      r.some((a) => a.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var r;
    super.disconnectedCallback(), (r = this.io) == null || r.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const r = this.c, e = pt();
    return !!(m(r.s_hide_mobile) && e === "mobile" || m(r.s_hide_desktop) && e !== "mobile");
  }
  vars(r = "") {
    const e = this.c, a = [], i = (s, c) => {
      c !== "" && c != null && a.push(`${s}:${c}`);
    };
    m(e.s_custom_colors) && (i("--a", e.s_accent || ""), i("--a2", e.s_accent2 || ""), i("--bgc", e.s_bg || ""), i("--fgc", e.s_text || ""), i("--cardc", e.s_card || "")), i("--r", `${p(e.s_radius, 22)}px`), i("--gap", `${p(e.s_gap, 18)}px`), i("--ts", `${p(e.s_title_size, 38)}px`), i("--fs", `${p(e.s_text_size, 16)}px`), i("--pt", `${p(e.s_pad_top, 56)}px`), i("--pb", `${p(e.s_pad_bottom, 56)}px`), i("--maxw", yt[b(e.s_width, "normal")] ?? "1240px"), i("--sh", wt[Math.max(0, Math.min(5, p(e.s_shadow, 2)))]), i("--ms", `${p(e.s_anim_ms, 700)}ms`), i("--ov", String(p(e.s_overlay, 45) / 100)), e.s_bg_image && i("--bgimg", `url("${String(e.s_bg_image)}")`);
    const n = vt(b(e.s_font, "inherit"));
    return n && i("font-family", `'${n}', inherit`), a.join(";") + (r ? ";" + r : "");
  }
  cls() {
    const r = this.c;
    return [
      "sec",
      `th-${b(r.s_theme, "auto")}`,
      `al-${b(r.s_align, "start")}`,
      `an-${b(r.s_anim, "rise")}`,
      `pt-${b(r.s_pattern, "none")}`,
      `bs-${b(r.s_btn_style, "pill")}`,
      m(r.s_border) ? "bordered" : "",
      m(r.s_stagger, !0) ? "stagger" : "",
      r.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(r, e = {}, a = "", i = "", n = !0) {
    if (this.hiddenNow()) return I;
    const s = this.c, c = v(s.eyebrow, e.eyebrow ?? ""), l = v(s.title, e.title ?? ""), g = v(s.subtitle, e.sub ?? ""), w = n && m(s.s_show_head, !0) && (c || l || g);
    return d`<section class="${this.cls()} ${a}" style=${this.vars(i)} id=${String(s.s_anchor || "") || I}>
      <div class="wrap">${w ? d`<header class="head">${c ? d`<span class="eyebrow">${c}</span>` : ""}${l ? d`<h2 class="title">${l}</h2>` : ""}${g ? d`<p class="sub">${g}</p>` : ""}</header>` : ""}
      ${r}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(r) {
    const e = r.filter(Boolean);
    return !e.length || !ft() || !m(this.c.s_hints, !0) ? "" : d`<aside class="hints" role="note"><b>💡 ${h("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((a) => d`<li>${a}</li>`)}</ul></aside>`;
  }
  card(r, e = {}) {
    var a;
    return d`<article class="pc ${r.available ? "" : "oos"}">
      <a class="ph" href=${r.url} @click=${() => j(r)}><img src=${r.image} alt=${r.name} loading="lazy" />${(a = e.badges) != null && a.length ? d`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${r.url} @click=${() => j(r)}>${r.name}</a>
        <div class="pr"><b>${D(r.price)}</b>${r.regular > r.price ? d`<s>${D(r.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && r.rating > 0 ? d`<div class="rt">★ ${r.rating.toFixed(1)}${r.ratingCount ? d` <small>(${r.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? d`<button class="btn sm" ?disabled=${!r.available} @click=${() => this.add(r)}>${r.available ? h("أضف للسلة", "Add to cart") : h("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(r, e = 1, a) {
    j(r, 3), await K(r.id, e, a) ? X(h("تمت الإضافة للسلة", "Added to cart")) : location.href = r.url;
  }
};
B.base = V`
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
let $ = B;
mt([
  Z({ type: Object })
], $.prototype, "config");
const Y = {
  truck: o`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: o`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: o`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: o`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: o`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: o`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: o`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: o`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: o`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: o`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: o`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: o`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: o`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: o`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: o`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: o`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: o`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: o`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: o`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: o`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: o`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: o`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: o`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: o`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: o`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: o`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: o`<path d="M12 5v14M5 12h14"/>`,
  close: o`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: o`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: o`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function z(t, r = 24) {
  const e = b(t, "check"), a = Y[e] ?? Y.check;
  return d`<svg class="ic-svg" width=${r} height=${r} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`;
}
var kt = Object.defineProperty, N = (t, r, e, a) => {
  for (var i = void 0, n = t.length - 1, s; n >= 0; n--)
    (s = t[n]) && (i = s(r, e, i) || i);
  return i && kt(r, e, i), i;
};
const U = { kraft: ["#c9a27a", "#a77f57", "#7a5a3a"], luxury: ["#2a2420", "#1a1512", "#c9a45c"], pastel: ["#f3d9e2", "#e6bfcd", "#b06a86"] }, L = class L extends $ {
  constructor() {
    super(...arguments), this.prods = [], this.picked = [], this.note = "", this.loaded = !1;
  }
  willUpdate(r) {
    r.has("config") && (this.picked = [], nt(this.c.products, b(this.c.auto_source, "best_selling"), p(this.c.limit, 8)).then((e) => {
      this.prods = gt(e.items.filter((a) => !m(this.c.hide_oos, !0) || a.available), m(this.c.personalize, !0)), this.loaded = !0;
    }));
  }
  tog(r) {
    const e = p(this.c.size, 3), a = this.picked.findIndex((i) => i.id === r.id);
    a >= 0 ? this.picked = this.picked.filter((i, n) => n !== a) : this.picked.length < e && (this.picked = [...this.picked, r]);
  }
  art(r, e) {
    const [a, i, n] = U[b(this.c.box_style, "kraft")] ?? U.kraft, s = r >= 1 ? -18 : -4;
    return o`<svg viewBox="0 0 200 170" aria-hidden="true"><rect x="30" y="70" width="140" height="90" rx="8" fill=${a}/><rect x="30" y="70" width="140" height=${90 * (1 - r)} rx="8" fill=${i} opacity=".55"/>
      ${Array.from({ length: e }, (c, l) => o`<circle cx=${50 + 100 / Math.max(1, e - 1) * l} cy="118" r="7" fill=${l < Math.round(r * e) ? n : "none"} stroke=${n} stroke-width="2"/>`)}
      <rect x="92" y="70" width="16" height="90" fill=${n} opacity=".85"/><g style=${`transform:translateY(${s}px) rotate(${r >= 1 ? -6 : 0}deg);transform-origin:100px 70px;transition:transform .5s`}><rect x="24" y="52" width="152" height="24" rx="6" fill=${i}/><rect x="92" y="52" width="16" height="24" fill=${n}/>
      <path d="M100 52c-16-22-40-18-34-4 4 8 22 6 34 4zm0 0c16-22 40-18 34-4-4 8-22 6-34 4z" fill=${n}/></g></svg>`;
  }
  async checkout(r) {
    let e = 0;
    const a = this.note.trim();
    for (const [i, n] of this.picked.entries()) await K(n.id, 1, i === 0 && a ? `${h("رسالة الإهداء", "Gift message")}: ${a}` : void 0) && e++;
    e && r && await ot(r), X(e ? h(`أضفنا صندوقك (${e} قطع) للسلة`, `Added your box (${e} items)`) : h("تعذّرت الإضافة", "Could not add"), !!e);
  }
  render() {
    const r = this.c, e = p(r.size, 3), a = this.prods;
    if (!this.loaded) return this.shell(d`<div class="g"><div class="grid">${[1, 2, 3, 4].map(() => d`<div class="skel" style="height:300px"></div>`)}</div><div class="panel skel" style="height:360px"></div></div>`);
    if (!a.length) return this.hints([h("لا توجد منتجات: اختر منتجات للصندوق أو غيّر المصدر التلقائي.", "No products available.")]) || I;
    const i = this.picked.length >= e, n = this.picked.reduce((c, l) => c + l.price, 0), s = String(r.coupon || "").trim();
    return this.shell(d`<div class="g">
      <div class="grid">${a.map((c) => {
      const l = this.picked.some((g) => g.id === c.id);
      return d`<div class="cell ${l ? "on" : ""}"><button class="pk" aria-pressed=${l} aria-label=${l ? h("إزالة من الصندوق", "Remove from box") : h("أضف للصندوق", "Add to box")} ?disabled=${!l && i} @click=${() => this.tog(c)}>${z(l ? "check" : "plus", 18)}</button>${this.card(c, { quick: !1 })}</div>`;
    })}</div>
      <aside class="side panel bx">${this.art(Math.min(1, this.picked.length / e), e)}
        <b>${i ? h("صندوقك جاهز!", "Your box is ready!") : h(`اختر ${e - this.picked.length} من ${e} قطع`, `Pick ${e - this.picked.length} of ${e}`)}</b>
        <div class="slots">${Array.from({ length: e }, (c, l) => {
      const g = this.picked[l];
      return d`<div class="sl">${g ? d`<img src=${g.image} alt="" /><button aria-label=${h("إزالة", "Remove")} @click=${() => this.tog(g)}>${z("close", 16)}</button>` : z("box", 20)}</div>`;
    })}</div>
        ${v(r.reward) ? d`<div class="rw">${z(i ? "check" : "gift", 18)} ${i ? h("حصلت على: ", "Unlocked: ") : ""}${v(r.reward)}</div>` : ""}
        <div class="tot">${h("المجموع", "Total")}: <b>${D(n)}</b></div>
        ${m(r.gift_note, !0) ? d`<textarea maxlength="200" .value=${this.note} placeholder=${v(r.note_placeholder, h("اكتب رسالة الإهداء (اختياري)", "Gift message (optional)"))} @input=${(c) => this.note = c.target.value}></textarea>` : ""}
        <button class="btn wide" ?disabled=${!i} @click=${() => this.checkout(s)}>${v(r.button, h("أضف الصندوق للسلة", "Add box to cart"))}</button>
      </aside></div>`);
  }
};
L.styles = [$.base, V`
    .g { display: grid; grid-template-columns: 1fr 340px; gap: calc(var(--gap) * 1.4); align-items: start; } @media (max-width: 900px) { .g { grid-template-columns: 1fr; } .side { order: -1; } }
    .side { position: sticky; top: 90px; } @media (max-width: 900px) { .side { position: static; } }
    .bx { text-align: center; } .bx > svg { width: 200px; max-width: 70%; height: auto; display: block; margin: 0 auto 10px; }
    .slots { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin: 12px 0; }
    .sl { width: 54px; height: 54px; border-radius: 14px; border: 2px dashed var(--LINE); display: grid; place-items: center; overflow: hidden; position: relative; background: var(--CARD); }
    .sl img { width: 100%; height: 100%; object-fit: cover; } .sl button { all: unset; cursor: pointer; position: absolute; inset: 0; display: grid; place-items: center; background: #0007; color: #fff; opacity: 0; transition: opacity .2s; } .sl:hover button { opacity: 1; }
    .rw { padding: 10px 14px; border-radius: 14px; font-weight: 800; font-size: 14px; display: flex; gap: 8px; align-items: center; justify-content: center; background: color-mix(in srgb, var(--A) 10%, transparent); color: var(--A); }
    .tot { font-size: 15px; margin: 12px 0; } .tot b { font-size: 20px; }
    textarea { width: 100%; box-sizing: border-box; border: 1px solid var(--LINE); border-radius: 12px; padding: 10px 12px; font: inherit; resize: vertical; min-height: 64px; background: var(--CARD); color: inherit; margin-bottom: 12px; }
    .wide { width: 100%; justify-content: center; }
    .pk { all: unset; cursor: pointer; position: absolute; top: 10px; inset-inline-end: 10px; z-index: 3; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: #fff; color: #111; box-shadow: 0 6px 16px -6px #0006; }
    .on .pk { background: var(--A); color: #fff; } .cell { position: relative; } .on > :last-child { outline: 2px solid var(--A); border-radius: var(--r); }
  `];
let y = L;
N([
  S()
], y.prototype, "prods");
N([
  S()
], y.prototype, "picked");
N([
  S()
], y.prototype, "note");
N([
  S()
], y.prototype, "loaded");
typeof y < "u" && y.registerSallaComponent("salla-thawq-box");
export {
  y as default
};
