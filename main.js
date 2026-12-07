// Portfolio Rayane Ouertani — script commun à toutes les pages
{
  const root = document.documentElement;

  // ── Langue FR / EN (mémorisée d'une page à l'autre) ──
  const setLang = (l) => {
    root.dataset.lang = l;
    root.lang = l;
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    document.querySelectorAll('[data-ph-fr]').forEach(el => el.placeholder = el.dataset['ph' + (l === 'fr' ? 'Fr' : 'En')]);
    try { localStorage.setItem('lang', l); } catch (e) {}
  };
  let saved = 'fr';
  try { saved = localStorage.getItem('lang') || 'fr'; } catch (e) {}
  setLang(saved);
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));

  // ── Compte-tours (scroll) + rapport engagé (section visible) ──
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

  // ── Jauges de compétences : balayage "mise du contact" puis niveau réel ──
  const ARC = 245; // longueur de l'arc de 270° (r = 52)
  const gaugeObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const g = e.target, v = +g.dataset.v;
      const fill = g.querySelector('.fill'), nd = g.querySelector('.nd');
      const show = (val) => {
        fill.style.strokeDasharray = `${ARC * val / 100} 400`;
        nd.style.transform = `rotate(${-135 + 270 * val / 100}deg)`;
      };
      show(100);
      setTimeout(() => show(v), 650);
      gaugeObs.unobserve(g);
    });
  }, { threshold: .5 });
  document.querySelectorAll('.gauge').forEach(g => gaugeObs.observe(g));

  // ── Apparition douce des blocs ──
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); } });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));
}
