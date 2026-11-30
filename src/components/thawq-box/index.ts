import { css, html, nothing, svg } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, money, smart, addCoupon, addToCart, toast, type Prod } from '../../shared/salla';
import { rank } from '../../shared/memory';
import { icon } from '../../shared/icons';

const BOX: Record<string, [string, string, string]> = { kraft: ['#c9a27a', '#a77f57', '#7a5a3a'], luxury: ['#2a2420', '#1a1512', '#c9a45c'], pastel: ['#f3d9e2', '#e6bfcd', '#b06a86'] };
/** Build-your-box: tap products to fill a gift box of N pieces; the box drawing fills up live, completion unlocks the merchant's reward (coupon applied), optional gift note, add all in one tap. */
export default class ThawqBox extends Smart {
  @state() private prods: Prod[] = [];
  @state() private picked: Prod[] = [];
  @state() private note = '';
  @state() private loaded = false;
  static styles = [Smart.base, css`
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
  willUpdate(ch: Map<string, unknown>) {
    if (!ch.has('config')) return; this.picked = [];
    smart(this.c.products, opt(this.c.auto_source, 'best_selling'), num(this.c.limit, 8)).then((r) => { this.prods = rank(r.items.filter((p) => !bool(this.c.hide_oos, true) || p.available), bool(this.c.personalize, true)); this.loaded = true; });
  }
  private tog(p: Prod) { const n = num(this.c.size, 3); const i = this.picked.findIndex((x) => x.id === p.id); if (i >= 0) this.picked = this.picked.filter((_, k) => k !== i); else if (this.picked.length < n) this.picked = [...this.picked, p]; }
  private art(fill: number, n: number) {
    const [a, b, k] = BOX[opt(this.c.box_style, 'kraft')] ?? BOX.kraft; const lid = fill >= 1 ? -18 : -4;
    return svg`<svg viewBox="0 0 200 170" aria-hidden="true"><rect x="30" y="70" width="140" height="90" rx="8" fill=${a}/><rect x="30" y="70" width="140" height=${90 * (1 - fill)} rx="8" fill=${b} opacity=".55"/>
      ${Array.from({ length: n }, (_, i) => svg`<circle cx=${50 + (100 / Math.max(1, n - 1)) * i} cy="118" r="7" fill=${i < Math.round(fill * n) ? k : 'none'} stroke=${k} stroke-width="2"/>`)}
      <rect x="92" y="70" width="16" height="90" fill=${k} opacity=".85"/><g style=${`transform:translateY(${lid}px) rotate(${fill >= 1 ? -6 : 0}deg);transform-origin:100px 70px;transition:transform .5s`}><rect x="24" y="52" width="152" height="24" rx="6" fill=${b}/><rect x="92" y="52" width="16" height="24" fill=${k}/>
      <path d="M100 52c-16-22-40-18-34-4 4 8 22 6 34 4zm0 0c16-22 40-18 34-4-4 8-22 6-34 4z" fill=${k}/></g></svg>`;
  }
  private async checkout(coupon: string) {
    let ok = 0; const note = this.note.trim();
    for (const [i, p] of this.picked.entries()) if (await addToCart(p.id, 1, i === 0 && note ? `${t('رسالة الإهداء', 'Gift message')}: ${note}` : undefined)) ok++;
    if (ok && coupon) await addCoupon(coupon);
    toast(ok ? t(`أضفنا صندوقك (${ok} قطع) للسلة`, `Added your box (${ok} items)`) : t('تعذّرت الإضافة', 'Could not add'), !!ok);
  }
  render() {
    const c = this.c; const n = num(c.size, 3); const ps = this.prods;
    if (!this.loaded) return this.shell(html`<div class="g"><div class="grid">${[1, 2, 3, 4].map(() => html`<div class="skel" style="height:300px"></div>`)}</div><div class="panel skel" style="height:360px"></div></div>`);
    if (!ps.length) return this.hints([t('لا توجد منتجات: اختر منتجات للصندوق أو غيّر المصدر التلقائي.', 'No products available.')]) || nothing;
    const full = this.picked.length >= n; const total = this.picked.reduce((a, p) => a + p.price, 0); const coupon = String(c.coupon || '').trim();
    return this.shell(html`<div class="g">
      <div class="grid">${ps.map((p) => { const on = this.picked.some((x) => x.id === p.id); return html`<div class="cell ${on ? 'on' : ''}"><button class="pk" aria-pressed=${on} aria-label=${on ? t('إزالة من الصندوق', 'Remove from box') : t('أضف للصندوق', 'Add to box')} ?disabled=${!on && full} @click=${() => this.tog(p)}>${icon(on ? 'check' : 'plus', 18)}</button>${this.card(p, { quick: false })}</div>`; })}</div>
      <aside class="side panel bx">${this.art(Math.min(1, this.picked.length / n), n)}
        <b>${full ? t('صندوقك جاهز!', 'Your box is ready!') : t(`اختر ${n - this.picked.length} من ${n} قطع`, `Pick ${n - this.picked.length} of ${n}`)}</b>
        <div class="slots">${Array.from({ length: n }, (_, i) => { const p = this.picked[i]; return html`<div class="sl">${p ? html`<img src=${p.image} alt="" /><button aria-label=${t('إزالة', 'Remove')} @click=${() => this.tog(p)}>${icon('close', 16)}</button>` : icon('box', 20)}</div>`; })}</div>
        ${L(c.reward) ? html`<div class="rw">${icon(full ? 'check' : 'gift', 18)} ${full ? t('حصلت على: ', 'Unlocked: ') : ''}${L(c.reward)}</div>` : ''}
        <div class="tot">${t('المجموع', 'Total')}: <b>${money(total)}</b></div>
        ${bool(c.gift_note, true) ? html`<textarea maxlength="200" .value=${this.note} placeholder=${L(c.note_placeholder, t('اكتب رسالة الإهداء (اختياري)', 'Gift message (optional)'))} @input=${(e: Event) => (this.note = (e.target as HTMLTextAreaElement).value)}></textarea>` : ''}
        <button class="btn wide" ?disabled=${!full} @click=${() => this.checkout(coupon)}>${L(c.button, t('أضف الصندوق للسلة', 'Add box to cart'))}</button>
      </aside></div>`);
  }
}
