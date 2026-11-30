import { LitElement as Y, nothing as w, html as s, css as D, svg as n } from "lit";
import { property as V, state as F } from "lit/decorators.js";
const g = () => window.salla ?? window.Salla, O = async () => {
  var a, t;
  try {
    await ((t = (a = g()) == null ? void 0 : a.onReady) == null ? void 0 : t.call(a));
  } catch {
  }
}, P = () => {
  var a, t, r, i, e;
  try {
    const o = ((t = (a = g()) == null ? void 0 : a.lang) == null ? void 0 : t.locale) ?? ((e = (i = (r = g()) == null ? void 0 : r.config) == null ? void 0 : i.get) == null ? void 0 : e.call(i, "user.language_code"));
    if (typeof o == "string" && o) return o.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, W = () => P() === "en", u = (a, t) => W() ? t : a, x = (a, t = "") => {
  if (a == null) return t;
  if (typeof a == "string") {
    const r = a.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return x(JSON.parse(r), t);
      } catch {
      }
    return r || t;
  }
  if (typeof a == "number" || typeof a == "boolean") return String(a);
  if (typeof a == "object") {
    const r = a, i = r[P()] ?? r.ar ?? r.en ?? Object.values(r).find((e) => typeof e == "string" && e);
    return typeof i == "string" && i.trim() ? i : t;
  }
  return t;
}, h = (a, t = "") => {
  const r = Array.isArray(a) ? a[0] : a, i = typeof r == "object" && r ? r.value : r;
  return i == null || i === "" ? t : String(i);
}, f = (a, t = 0) => {
  const r = Number(a);
  return a === "" || a == null || !Number.isFinite(r) ? t : r;
}, b = (a, t = !1) => a == null || a === "" ? t : a === !0 || a === "true" || a === 1 || a === "1", G = (a) => {
  const t = typeof a == "object" && a ? a.amount : a, r = Number(t);
  return Number.isFinite(r) ? r : 0;
}, M = (a) => {
  var t, r;
  try {
    const i = (r = (t = g()) == null ? void 0 : t.money) == null ? void 0 : r.call(t, a);
    if (i) return String(i);
  } catch {
  }
  return `${Math.round(a * 100) / 100} ${u("ر.س", "SAR")}`;
};
async function J(a, t = 1, r) {
  var i, e, o;
  await O();
  try {
    return await ((o = (e = (i = g()) == null ? void 0 : i.cart) == null ? void 0 : e.addItem) == null ? void 0 : o.call(e, r ? { id: a, quantity: t, notes: r } : { id: a, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function T(a, t = !0) {
  var r, i, e;
  try {
    (e = t ? (r = g()) == null ? void 0 : r.success : (i = g()) == null ? void 0 : i.error) == null || e(a);
  } catch {
  }
}
async function K() {
  var a, t, r, i, e, o, c, d;
  await O();
  try {
    const l = await ((c = ((t = (a = g()) == null ? void 0 : a.cart) == null ? void 0 : t.details) ?? ((e = (i = (r = g()) == null ? void 0 : r.cart) == null ? void 0 : i.api) == null ? void 0 : e.details)) == null ? void 0 : c.call((o = g()) == null ? void 0 : o.cart, null)), p = ((d = l == null ? void 0 : l.data) == null ? void 0 : d.cart) ?? (l == null ? void 0 : l.data) ?? l;
    if (!p) return null;
    const m = Array.isArray(p.items) ? p.items : [];
    return { total: G(p.sub_total ?? p.total), count: m.reduce((v, $) => v + G($.quantity || 1), 0), ids: m.map((v) => Number(v.product_id ?? v.id)) };
  } catch {
    return null;
  }
}
const _ = (a, t) => {
  var r, i, e;
  try {
    (e = (i = (r = g()) == null ? void 0 : r.event) == null ? void 0 : i.on) == null || e.call(i, a, t);
  } catch {
  }
}, z = "tw_smart_mem_v1", L = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function q() {
  try {
    return { ...L(), ...JSON.parse(localStorage.getItem(z) || "{}") };
  } catch {
    return L();
  }
}
function U(a) {
  try {
    localStorage.setItem(z, JSON.stringify(a));
  } catch {
  }
}
function N(a) {
  const t = q();
  return a(t), U(t), t;
}
function X() {
  let a = !1;
  try {
    a = !sessionStorage.getItem(z), sessionStorage.setItem(z, "1");
  } catch {
  }
  return a ? N((t) => {
    t.visits += 1, t.last = Date.now();
  }) : q();
}
const S = (a, t = 1) => N((r) => {
  r.seen[a.id] = (r.seen[a.id] || 0) + t, r.prices = [...r.prices.slice(-29), a.price], a.category && (r.tags[a.category] = (r.tags[a.category] || 0) + t);
});
let R = !1;
function Q() {
  R || (R = !0, _("cart::item.added", (a) => {
    var r;
    const t = Number(((r = a == null ? void 0 : a.data) == null ? void 0 : r.product_id) ?? 0);
    t && N((i) => {
      i.carted.includes(t) || (i.carted = [...i.carted.slice(-40), t]);
    });
  }));
}
const Z = () => {
  const a = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || a >= 700 && a < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || a < 700 ? "mobile" : "desktop";
}, tt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var rt = Object.defineProperty, at = (a, t, r, i) => {
  for (var e = void 0, o = a.length - 1, c; o >= 0; o--)
    (c = a[o]) && (e = c(t, r, e) || e);
  return e && rt(t, r, e), e;
};
const et = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, B = /* @__PURE__ */ new Set();
function it(a) {
  const t = et[a];
  if (!t || B.has(t)) return t;
  B.add(t);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), t;
}
const nt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, ot = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], I = class I extends Y {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), Q(), X();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var r;
      t.some((i) => i.isIntersecting) && (this.setAttribute("in", ""), (r = this.io) == null || r.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, r = Z();
    return !!(b(t.s_hide_mobile) && r === "mobile" || b(t.s_hide_desktop) && r !== "mobile");
  }
  vars(t = "") {
    const r = this.c, i = [], e = (c, d) => {
      d !== "" && d != null && i.push(`${c}:${d}`);
    };
    b(r.s_custom_colors) && (e("--a", r.s_accent || ""), e("--a2", r.s_accent2 || ""), e("--bgc", r.s_bg || ""), e("--fgc", r.s_text || ""), e("--cardc", r.s_card || "")), e("--r", `${f(r.s_radius, 22)}px`), e("--gap", `${f(r.s_gap, 18)}px`), e("--ts", `${f(r.s_title_size, 38)}px`), e("--fs", `${f(r.s_text_size, 16)}px`), e("--pt", `${f(r.s_pad_top, 56)}px`), e("--pb", `${f(r.s_pad_bottom, 56)}px`), e("--maxw", nt[h(r.s_width, "normal")] ?? "1240px"), e("--sh", ot[Math.max(0, Math.min(5, f(r.s_shadow, 2)))]), e("--ms", `${f(r.s_anim_ms, 700)}ms`), e("--ov", String(f(r.s_overlay, 45) / 100)), r.s_bg_image && e("--bgimg", `url("${String(r.s_bg_image)}")`);
    const o = it(h(r.s_font, "inherit"));
    return o && e("font-family", `'${o}', inherit`), i.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${h(t.s_theme, "auto")}`,
      `al-${h(t.s_align, "start")}`,
      `an-${h(t.s_anim, "rise")}`,
      `pt-${h(t.s_pattern, "none")}`,
      `bs-${h(t.s_btn_style, "pill")}`,
      b(t.s_border) ? "bordered" : "",
      b(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, r = {}, i = "", e = "", o = !0) {
    if (this.hiddenNow()) return w;
    const c = this.c, d = x(c.eyebrow, r.eyebrow ?? ""), l = x(c.title, r.title ?? ""), p = x(c.subtitle, r.sub ?? ""), m = o && b(c.s_show_head, !0) && (d || l || p);
    return s`<section class="${this.cls()} ${i}" style=${this.vars(e)} id=${String(c.s_anchor || "") || w}>
      <div class="wrap">${m ? s`<header class="head">${d ? s`<span class="eyebrow">${d}</span>` : ""}${l ? s`<h2 class="title">${l}</h2>` : ""}${p ? s`<p class="sub">${p}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const r = t.filter(Boolean);
    return !r.length || !tt() || !b(this.c.s_hints, !0) ? "" : s`<aside class="hints" role="note"><b>💡 ${u("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((i) => s`<li>${i}</li>`)}</ul></aside>`;
  }
  card(t, r = {}) {
    var i;
    return s`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => S(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(i = r.badges) != null && i.length ? s`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => S(t)}>${t.name}</a>
        <div class="pr"><b>${M(t.price)}</b>${t.regular > t.price ? s`<s>${M(t.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && t.rating > 0 ? s`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? s` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? s`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? u("أضف للسلة", "Add to cart") : u("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, r = 1, i) {
    S(t, 3), await J(t.id, r, i) ? T(u("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
I.base = D`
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
let k = I;
at([
  V({ type: Object })
], k.prototype, "config");
const j = {
  truck: n`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: n`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: n`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: n`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: n`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: n`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: n`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: n`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: n`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: n`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: n`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: n`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: n`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: n`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: n`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: n`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: n`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: n`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: n`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: n`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: n`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: n`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: n`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: n`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: n`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: n`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: n`<path d="M12 5v14M5 12h14"/>`,
  close: n`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: n`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: n`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function A(a, t = 24) {
  const r = h(a, "check"), i = j[r] ?? j.check;
  return s`<svg class="ic-svg" width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`;
}
var st = Object.defineProperty, H = (a, t, r, i) => {
  for (var e = void 0, o = a.length - 1, c; o >= 0; o--)
    (c = a[o]) && (e = c(t, r, e) || e);
  return e && st(t, r, e), e;
};
const E = class E extends k {
  constructor() {
    super(...arguments), this.cart = null, this.closed = !1;
  }
  connectedCallback() {
    super.connectedCallback();
    const t = () => K().then((r) => this.cart = r);
    t(), _("cart::updated", t), _("cart::item.added", t), _("cart::item.deleted", t);
    try {
      this.closed = sessionStorage.getItem("thawq-ship-x") === "1";
    } catch {
    }
  }
  render() {
    var $;
    const t = this.c;
    if (this.closed) return w;
    const r = f(t.threshold, 200);
    if (r <= 0) return this.hints([u("حدّد مبلغ الشحن المجاني.", "Set the free-shipping amount.")]) || w;
    const i = (($ = this.cart) == null ? void 0 : $.total) ?? 0, e = Math.max(0, r - i), o = i > 0 && e === 0, c = Math.min(100, i / r * 100), d = i ? o ? x(t.done, u("مبروك! طلبك صار شحنه مجاني", "Your order ships free!")) : x(t.msg, u("باقي لك {gap} وتحصل على شحن مجاني", "Add {gap} for free shipping")) : x(t.empty, u("الشحن مجاني للطلبات فوق {amount}", "Free shipping over {amount}")).replace("{amount}", M(r)), l = d.split("{gap}"), p = h(t.position, "inline"), m = h(t.style, "road") === "road", v = s`<div class="bar ${o ? "ok" : ""} st-${m ? "road" : "bar"}">
      <span class="ic">${A(o ? "check" : h(t.icon, "truck"), 22)}</span>
      <div class="mid"><div class="msg">${l.length === 2 ? s`${l[0]}<b>${M(e)}</b>${l[1]}` : d}</div>
        <div class="road" style=${`--w:${c}%`}><div class="fill" style=${`width:${c}%`}></div>${m ? s`<span class="trk">${A("truck", 22)}</span><span class="flag">${A("map", 18)}</span>` : ""}</div></div>
      ${!o && x(t.button) ? s`<a class="btn sm" href=${String(t.link || "/")}>${x(t.button)}</a>` : ""}
      ${b(t.dismiss, !0) && p !== "inline" ? s`<button class="x" aria-label=${u("إغلاق", "Close")} @click=${() => {
      this.closed = !0;
      try {
        sessionStorage.setItem("thawq-ship-x", "1");
      } catch {
      }
    }}>${A("close", 16)}</button>` : ""}
      ${o && b(t.confetti, !0) ? s`<div class="cf" aria-hidden="true">${Array.from({ length: 18 }, (ct, C) => s`<i style=${`left:${C * 37 % 100}%;background:${["var(--A)", "var(--A2)", "#f5b301", "#e64980"][C % 4]};animation-delay:${C % 6 * 0.08}s`}></i>`)}</div>` : ""}
    </div>`;
    return p !== "inline" ? this.hiddenNow() ? w : s`<div class="${this.cls()} fixed ${p}" style=${this.vars()}>${v}</div>` : this.shell(v, {}, "", "", !1);
  }
};
E.styles = [k.base, D`
    .bar { display: flex; gap: 14px; align-items: center; padding: 14px 18px; border-radius: var(--r); background: var(--CARD); box-shadow: var(--sh); flex-wrap: wrap; position: relative; }
    .ic { width: 44px; height: 44px; border-radius: 14px; display: grid; place-items: center; background: color-mix(in srgb, var(--A) 14%, transparent); color: var(--A); flex: none; }
    .mid { flex: 1; min-width: 220px; display: grid; gap: 10px; } .msg { font-weight: 800; } .msg b { color: var(--A); }
    .road { position: relative; height: 10px; border-radius: 99px; background: var(--LINE); }
    .fill { position: absolute; inset-block: 0; inset-inline-start: 0; border-radius: 99px; background: linear-gradient(90deg, var(--A), var(--A2)); transition: width .9s cubic-bezier(.2,.7,.2,1); }
    .st-road .road { height: 8px; background: repeating-linear-gradient(90deg, var(--LINE) 0 14px, transparent 14px 22px); margin-top: 14px; }
    .trk { position: absolute; top: 50%; inset-inline-start: var(--w); transform: translate(50%, -60%); color: var(--A); transition: inset-inline-start .9s cubic-bezier(.2,.7,.2,1); } :host-context([dir='ltr']) .trk { transform: translate(-50%, -60%) scaleX(-1); }
    .flag { position: absolute; inset-inline-end: -4px; top: 50%; transform: translateY(-70%); color: var(--A); }
    .th-accent .ic, .th-dark .ic, .th-midnight .ic { background: #ffffff26; color: #fff; } .th-accent .trk, .th-accent .flag, .th-accent .msg b { color: #fff; } .th-accent .fill { background: #fff; } .th-accent .st-road .road { background: repeating-linear-gradient(90deg, #ffffff55 0 14px, transparent 14px 22px); }
    .x { all: unset; cursor: pointer; opacity: .55; display: grid; place-items: center; padding: 4px; }
    .ok .ic { background: var(--A); color: #fff; animation: pop .6s; } @keyframes pop { 50% { transform: scale(1.18); } }
    .fixed { position: fixed; z-index: 60; inset-inline: 0; padding: 0 10px; } .fixed.top { top: 8px; } .fixed.bottom { bottom: 8px; } .fixed .bar { max-width: 980px; margin: 0 auto; box-shadow: 0 14px 40px -14px #0006; padding: 10px 14px; }
    .cf { position: absolute; inset: 0; pointer-events: none; overflow: hidden; border-radius: var(--r); } .cf i { position: absolute; top: -10px; width: 7px; height: 12px; border-radius: 2px; animation: fall 1.6s ease-in forwards; } @keyframes fall { to { transform: translateY(120px) rotate(320deg); opacity: 0; } }
  `];
let y = E;
H([
  F()
], y.prototype, "cart");
H([
  F()
], y.prototype, "closed");
typeof y < "u" && y.registerSallaComponent("salla-thawq-shipping");
export {
  y as default
};
