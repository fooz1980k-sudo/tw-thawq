import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, list, t, money, smart, type Prod } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
interface B { label: string; min: number; max: number }
/** Shop by budget: price-band chips (each showing how many products it holds) or a live amount slider; filters real store products and sorts them to fit the budget. */
export default class ThawqBudget extends Smart {
  @state() private pool: Prod[] = [];
  @state() private band = -1;
  @state() private amount = -1;
  @state() private loaded = false;
  static styles = [Smart.base, css`
    .chips { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: calc(var(--gap) * 1.2); }
    .ch { all: unset; cursor: pointer; padding: 10px 18px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); font-weight: 700; display: inline-flex; gap: 8px; align-items: center; transition: all .25s; }
    .ch small { opacity: .6; font-weight: 600; } .ch.on { background: var(--A); border-color: var(--A); color: #fff; } .ch.on small { opacity: .85; }
    .sld { display: grid; gap: 10px; margin-bottom: calc(var(--gap) * 1.2); max-width: 560px; } .sld .v { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 20px; } .sld .v span { color: var(--A); display: grid; }
    input[type=range] { width: 100%; accent-color: var(--A); } .sld small { opacity: .65; }
    .empty { padding: 28px; text-align: center; opacity: .75; }
  `];
  private bands(): B[] { return list<R>(this.c.bands).map((b) => ({ label: L(b.label), min: num(b.min, 0), max: num(b.max, 0) })).filter((b) => b.label); }
  willUpdate(ch: Map<string, unknown>) {
    if (!ch.has('config')) return; this.band = -1; this.amount = -1;
    smart(this.c.products, opt(this.c.auto_source, 'best_selling'), 60).then((r) => { this.pool = r.items.filter((p) => p.available); this.loaded = true; });
  }
  private inB = (p: Prod, b: B) => p.price >= b.min && (!b.max || p.price < b.max);
  render() {
    const c = this.c; const slider = opt(c.mode, 'chips') === 'slider'; const bands = this.bands();
    if (!slider && !bands.length) return this.hints([t('أضف فئات سعرية.', 'Add price bands.')]) || nothing;
    if (!this.loaded) return this.shell(html`<div class="grid">${[1, 2, 3, 4].map(() => html`<div class="skel" style="height:300px"></div>`)}</div>`);
    if (!this.pool.length) return this.hints([t('لا توجد منتجات متاحة.', 'No products available.')]) || nothing;
    const counts = bands.map((b) => this.pool.filter((p) => this.inB(p, b)).length);
    const bi = this.band >= 0 ? this.band : Math.max(0, counts.findIndex((n) => n > 0));
    const smax = num(c.slider_max, 1000); const amt = this.amount >= 0 ? this.amount : Math.min(smax, Math.round(smax / 2));
    let items = slider ? this.pool.filter((p) => p.price <= amt) : this.pool.filter((p) => bands[bi] && this.inB(p, bands[bi]));
    const s = opt(c.sort, 'best'); const target = slider ? amt : bands[bi]?.max || amt;
    items = items.sort((a, b) => (s === 'low' ? a.price - b.price : s === 'high' ? b.price - a.price : Math.abs(target - a.price) - Math.abs(target - b.price) || b.rating - a.rating)).slice(0, num(c.limit, 8));
    return this.shell(html`
      ${slider ? html`<div class="sld"><div class="v"><span>${icon('wallet', 22)}</span>${t('ميزانيتي', 'My budget')}: ${money(amt)}</div>
          <input type="range" min="0" max=${smax} step=${Math.max(5, Math.round(smax / 100))} .value=${String(amt)} aria-label=${t('الميزانية', 'Budget')} @input=${(e: Event) => (this.amount = Number((e.target as HTMLInputElement).value))} />
          <small>${t(`${items.length} منتج ضمن ميزانيتك`, `${items.length} products within budget`)}</small></div>`
        : html`<div class="chips" role="tablist">${bands.map((b, i) => html`<button class="ch ${i === bi ? 'on' : ''}" role="tab" aria-selected=${i === bi} @click=${() => (this.band = i)}>${b.label} <small>(${counts[i]})</small></button>`)}</div>`}
      ${items.length ? html`<div class="grid">${items.map((p) => this.card(p))}</div>` : html`<div class="panel empty">${L(c.empty, t('ما فيه منتجات ضمن هذي الميزانية حالياً، جرّب فئة ثانية', 'Nothing in this budget yet'))}</div>`}`);
  }
}
