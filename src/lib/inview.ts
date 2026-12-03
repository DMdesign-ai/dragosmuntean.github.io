/** Adds `is-in` to each matching element the first time it is on screen,
 *  and toggles `is-live` while it stays there (for anything that loops). */
export function inView(selector: string, threshold = 0.35) {
  const els = document.querySelectorAll<HTMLElement>(selector);
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in', 'is-live'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) el.classList.add('is-in');
      el.classList.toggle('is-live', e.isIntersecting);
    }
  }, { threshold });
  els.forEach((el) => io.observe(el));
}
