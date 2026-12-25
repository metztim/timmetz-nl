// Names the mark under the pointer on a year track: any element with data-title inside `area`.
export function tooltips(area: Element) {
  const tip = document.createElement('div');
  tip.className = 'tooltip';
  tip.hidden = true;
  tip.ariaHidden = 'true';
  document.body.append(tip);
  const hide = () => { tip.hidden = true; };
  area.addEventListener('pointerover', event => {
    const { target, pointerType } = event as PointerEvent;
    const mark = (target as Element).closest<HTMLElement>('.track [data-title]');
    if (!mark || pointerType === 'touch') return hide();
    const date = document.createElement('span');
    date.className = 'date';
    date.textContent = mark.dataset.date ?? '';
    tip.replaceChildren(date, mark.dataset.title ?? '');
    tip.hidden = false;
    const at = mark.getBoundingClientRect();
    const left = Math.min(at.left - 8, document.documentElement.clientWidth - tip.offsetWidth - 12);
    tip.style.left = `${Math.max(12, left) + scrollX}px`;
    tip.style.top = `${at.top - tip.offsetHeight - 8 + scrollY}px`;
  });
  area.addEventListener('pointerleave', hide);
  addEventListener('scroll', hide, { passive: true });
}
