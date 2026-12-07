// Script commun : langue, compte-tours, jauges, allumage des phares.
{
  const root = document.documentElement;

  const setLang = (l) => {
    root.dataset.lang = l;
    root.lang = l;
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    document.querySelectorAll('[data-ph-fr]').forEach(el => { el.placeholder = l === 'fr' ? el.dataset.phFr : el.dataset.phEn; });
    try { localStorage.setItem('lang', l); } catch (e) {}
  };
  let saved = 'fr';
  try { saved = localStorage.getItem('lang') || 'fr'; } catch (e) {}
  setLang(saved);
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));

  // L'aiguille suit la progression dans la page, le rapport indique la section lue.
  const needle = document.querySelector('.tacho .needle');
  const rpm = document.querySelector('.rpm');
  const gear = document.querySelector('.gear');
  const onScroll = () => {
    const max = document.body.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
    if (needle) needle.style.transform = `rotate(${-120 + p * 240}deg)`;
    if (rpm) rpm.style.width = (p * 100) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const gearObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting && gear) gear.textContent = e.target.dataset.gear; });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('[data-gear]').forEach(s => gearObs.observe(s));

  // Jauges : l'aiguille monte en butée puis revient au niveau, comme à la mise du contact.
  const ARC = 245; // arc de 270° pour r = 52
  const gaugeObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const g = e.target;
      const fill = g.querySelector('.fill');
      const nd = g.querySelector('.nd');
      const show = (v) => {
        fill.style.strokeDasharray = `${ARC * v / 100} 400`;
        nd.style.transform = `rotate(${-135 + 270 * v / 100}deg)`;
      };
      show(100);
      setTimeout(() => show(+g.dataset.v), 700);
      gaugeObs.unobserve(g);
    });
  }, { threshold: .5 });
  document.querySelectorAll('.gauge').forEach(g => gaugeObs.observe(g));

  // Phares : la séquence se joue au chargement, le bouton la rejoue.
  const ign = document.querySelector('.ign');
  if (ign) {
    const start = () => { ign.classList.remove('on'); void ign.offsetWidth; ign.classList.add('on'); };
    setTimeout(start, 250);
    document.querySelector('.replay')?.addEventListener('click', start);
  }
}
