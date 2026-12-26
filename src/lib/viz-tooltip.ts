/**
 * One tooltip for every server-rendered chart on the site. Any element with a
 * `data-tip` attribute shows its text on hover, tap or keyboard focus. Listeners
 * live on the document, so they survive client-side page swaps.
 */
let tip: HTMLDivElement | null = null;
let started = false;

function el(): HTMLDivElement {
  if (!tip || !tip.isConnected) {
    tip = document.createElement('div');
    tip.className = 'viz-tip';
    tip.hidden = true;
    document.body.appendChild(tip);
  }
  return tip;
}

function place(x: number, y: number) {
  const t = el();
  const pad = 12;
  const left = Math.min(x + pad, window.innerWidth - t.offsetWidth - 8);
  const top = y - t.offsetHeight - pad < 8 ? y + pad + 8 : y - t.offsetHeight - pad;
  t.style.left = `${Math.max(left, 8)}px`;
  t.style.top = `${top}px`;
}

function show(target: Element, x: number, y: number) {
  const t = el();
  t.textContent = target.getAttribute('data-tip');
  t.hidden = false;
  place(x, y);
}

export function initVizTooltips() {
  if (started) return;
  started = true;
  document.addEventListener('pointerover', (e) => {
    const target = (e.target as Element).closest?.('[data-tip]');
    if (target) show(target, e.clientX, e.clientY);
  });
  document.addEventListener('pointermove', (e) => {
    if (tip && !tip.hidden && (e.target as Element).closest?.('[data-tip]')) place(e.clientX, e.clientY);
  });
  document.addEventListener('pointerout', (e) => {
    const from = (e.target as Element).closest?.('[data-tip]');
    const to = (e.relatedTarget as Element | null)?.closest?.('[data-tip]');
    if (from && from !== to && tip) tip.hidden = true;
  });
  document.addEventListener('focusin', (e) => {
    const target = (e.target as Element).closest?.('[data-tip]');
    if (!target) return;
    const r = target.getBoundingClientRect();
    show(target, r.left + r.width / 2, r.top);
  });
  document.addEventListener('focusout', () => tip && (tip.hidden = true));
  document.addEventListener('scroll', () => tip && (tip.hidden = true), { passive: true });
}
