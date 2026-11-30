import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, ids, byIds, smart, pct, type Prod } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
interface O { step: number; icon: string; label: string; price: string; sort: string; ids: number[] }
interface Hit { p: Prod; score: number }
/** Product-finder quiz: up to 3 questions; every answer shifts the ranking (price taste, rating, sales, offers) and can vote for products; results show a match score and why. */
export default class ThawqQuiz extends Smart {
  @state() private step = 0;
  @state() private picks: O[] = [];
  @state() private res: Hit[] | null = null;
  static styles = [Smart.base, css`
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
  private qs() {
    const c = this.c; const opts: O[] = list<R>(c.options).map((o) => ({ step: num(opt(o.step, '1'), 1), icon: opt(o.icon, 'check'), label: L(o.label), price: opt(o.price, 'any'), sort: opt(o.sort, 'any'), ids: ids(o.products) })).filter((o) => o.label);
    return [c.q1, c.q2, c.q3].map((q, i) => ({ q: L(q), o: opts.filter((o) => o.step === i + 1) })).filter((x) => x.q && x.o.length);
  }
  willUpdate(ch: Map<string, unknown>) { if (ch.has('config')) { this.step = 0; this.picks = []; this.res = null; } }
  private async pick(o: O) {
    this.picks = [...this.picks, o]; const qs = this.qs();
    if (this.step + 1 < qs.length) { this.step++; return; }
    this.step = qs.length; this.res = null;
    const voted = this.picks.flatMap((p) => p.ids); const pool = new Map<number, Prod>();
    for (const p of await byIds([...new Set(voted)])) pool.set(p.id, p);
    for (const p of (await smart([], opt(this.c.auto_source, 'best_selling'), 24)).items) if (!pool.has(p.id)) pool.set(p.id, p);
    const all = [...pool.values()].filter((p) => p.available); if (!all.length) { this.res = []; return; }
    const prices = all.map((p) => p.price).sort((a, b) => a - b); const lo = prices[0], hi = prices[prices.length - 1] || 1, mid = prices[Math.floor(prices.length / 2)];
    const maxSold = Math.max(1, ...all.map((p) => p.sold ?? 0));
    const score = (p: Prod) => {
      let s = 0, m = 0;
      for (const k of this.picks) {
        if (k.ids.includes(p.id)) { s += 3; } m += 3;
        const r = (p.price - lo) / Math.max(1, hi - lo);
        if (k.price === 'low') s += 2 * (1 - r); else if (k.price === 'high') s += 2 * r; else if (k.price === 'mid') s += 2 * (1 - Math.min(1, Math.abs(p.price - mid) / Math.max(1, hi - lo)));
        if (k.price !== 'any') m += 2;
        if (k.sort === 'rating') { s += 2 * ((p.rating || 0) / 5); m += 2; } else if (k.sort === 'sales') { s += 2 * ((p.sold ?? 0) / maxSold); m += 2; } else if (k.sort === 'offer') { s += p.regular > p.price ? 2 : 0; m += 2; }
      }
      return m ? s / m : 0.5;
    };
    const ranked = all.map((p) => ({ p, score: score(p) })).sort((a, b) => b.score - a.score).slice(0, num(this.c.results, 4));
    const top = ranked[0]?.score || 1; this.res = ranked.map((h) => ({ p: h.p, score: Math.round(72 + 26 * (h.score / top)) }));
  }
  private reset() { this.step = 0; this.picks = []; this.res = null; }
  render() {
    const c = this.c; const qs = this.qs(); if (!qs.length) return this.hints([t('أضف الأسئلة والخيارات من إعدادات العنصر.', 'Add questions and options.')]) || nothing;
    const done = this.step >= qs.length; const cur = qs[Math.min(this.step, qs.length - 1)];
    return this.shell(html`<div class="panel q">
      <div class="prog">${qs.map((_, i) => html`<i class=${i <= this.step ? 'on' : ''}></i>`)}</div>
      ${!done ? html`<h3>${cur.q}</h3><div class="opts">${cur.o.map((o) => html`<button class="o" @click=${() => this.pick(o)}><span>${icon(o.icon, 28)}</span><b>${o.label}</b></button>`)}</div>
          ${this.step ? html`<button class="lnk" @click=${() => { this.step--; this.picks = this.picks.slice(0, -1); }}>${t('رجوع', 'Back')}</button>` : ''}`
        : html`<h3>${L(c.result_title, t('اخترنا لك هذي', 'Our picks for you'))}</h3>${bool(c.show_why, true) ? html`<p class="why">${t('بناءً على', 'Based on')}: ${this.picks.map((p) => p.label).join(' · ')}</p>` : ''}
          <div class="grid">${this.res === null ? [1, 2, 3, 4].map(() => html`<div class="skel" style="height:320px"></div>`) : this.res.length ? this.res.map((h) => html`<div class="cell">${bool(c.show_match, true) ? html`<span class="m">${t('تطابق', 'Match')} ${pct(h.score)}</span>` : ''}${this.card(h.p)}</div>`) : html`<p>${t('ما لقينا تطابق، جرّب خيارات ثانية.', 'No match, try other answers.')}</p>`}</div>
          <button class="lnk" @click=${this.reset}>${icon('return', 16)} ${L(c.restart, t('ابدأ من جديد', 'Start over'))}</button>`}
    </div>`);
  }
}
