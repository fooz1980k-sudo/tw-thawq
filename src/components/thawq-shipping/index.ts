import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, money, cart, on, type Cart } from '../../shared/salla';
import { icon } from '../../shared/icons';

/** Live free-shipping bar: reads the real cart total and updates as items are added; road with a moving truck or a simple progress bar; inline or pinned to the top/bottom; celebration on reaching the goal. */
export default class ThawqShipping extends Smart {
  @state() private cart: Cart | null = null;
  @state() private closed = false;
  static styles = [Smart.base, css`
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
  connectedCallback() { super.connectedCallback(); const up = () => cart().then((c) => (this.cart = c)); up(); on('cart::updated', up); on('cart::item.added', up); on('cart::item.deleted', up); try { this.closed = sessionStorage.getItem('thawq-ship-x') === '1'; } catch { /* private mode */ } }
  render() {
    const c = this.c; if (this.closed) return nothing; const goal = num(c.threshold, 200); if (goal <= 0) return this.hints([t('حدّد مبلغ الشحن المجاني.', 'Set the free-shipping amount.')]) || nothing;
    const total = this.cart?.total ?? 0; const gap = Math.max(0, goal - total); const ok = total > 0 && gap === 0; const w = Math.min(100, (total / goal) * 100);
    const raw = !total ? L(c.empty, t('الشحن مجاني للطلبات فوق {amount}', 'Free shipping over {amount}')).replace('{amount}', money(goal)) : ok ? L(c.done, t('مبروك! طلبك صار شحنه مجاني', 'Your order ships free!')) : L(c.msg, t('باقي لك {gap} وتحصل على شحن مجاني', 'Add {gap} for free shipping'));
    const parts = raw.split('{gap}'); const pos = opt(c.position, 'inline'); const road = opt(c.style, 'road') === 'road';
    const bar = html`<div class="bar ${ok ? 'ok' : ''} st-${road ? 'road' : 'bar'}">
      <span class="ic">${icon(ok ? 'check' : opt(c.icon, 'truck'), 22)}</span>
      <div class="mid"><div class="msg">${parts.length === 2 ? html`${parts[0]}<b>${money(gap)}</b>${parts[1]}` : raw}</div>
        <div class="road" style=${`--w:${w}%`}><div class="fill" style=${`width:${w}%`}></div>${road ? html`<span class="trk">${icon('truck', 22)}</span><span class="flag">${icon('map', 18)}</span>` : ''}</div></div>
      ${!ok && L(c.button) ? html`<a class="btn sm" href=${String(c.link || '/')}>${L(c.button)}</a>` : ''}
      ${bool(c.dismiss, true) && pos !== 'inline' ? html`<button class="x" aria-label=${t('إغلاق', 'Close')} @click=${() => { this.closed = true; try { sessionStorage.setItem('thawq-ship-x', '1'); } catch { /* */ } }}>${icon('close', 16)}</button>` : ''}
      ${ok && bool(c.confetti, true) ? html`<div class="cf" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => html`<i style=${`left:${(i * 37) % 100}%;background:${['var(--A)', 'var(--A2)', '#f5b301', '#e64980'][i % 4]};animation-delay:${(i % 6) * 0.08}s`}></i>`)}</div>` : ''}
    </div>`;
    if (pos !== 'inline') return this.hiddenNow() ? nothing : html`<div class="${this.cls()} fixed ${pos}" style=${this.vars()}>${bar}</div>`;
    return this.shell(bar, {}, '', '', false);
  }
}
