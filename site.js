{
  // Görüntü şeridindeki ileri ve geri düğmeleri
  for (const b of document.querySelectorAll('.yon')) {
    const s = b.closest('section').querySelector('.kay');
    b.addEventListener('click', () => {
      const adim = s.firstElementChild.getBoundingClientRect().width + 20;
      s.scrollBy({ left: b.dataset.y * adim * 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    const bak = () => { b.disabled = b.dataset.y < 0 ? s.scrollLeft < 4 : s.scrollLeft + s.clientWidth > s.scrollWidth - 4; };
    s.addEventListener('scroll', bak, { passive: true });
    addEventListener('resize', bak);
    addEventListener('load', bak);
    bak();
  }
  // Telefon menüsü: bağlantıya ya da dışarı basınca kapanır
  const m = document.querySelector('.mob');
  document.addEventListener('click', e => { if (m.open && (!m.contains(e.target) || e.target.closest('.mob a'))) m.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') m.open = false; });
}
