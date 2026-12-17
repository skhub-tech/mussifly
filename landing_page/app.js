(async function () {
  const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  let S;
  try {
    const r = await fetch('public/strings.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    S = await r.json();
  } catch (e) {
    const el = document.getElementById('err');
    el.textContent = 'Content load nahi ho paya. Page ko local server ya GitHub Pages par kholo.';
    el.hidden = false;
    return;
  }

  document.title = S.meta.title;
  document.querySelector('meta[name=description]').content = S.meta.description;
  document.querySelectorAll('[data-t]').forEach(n => { const v = get(S, n.dataset.t); if (v != null) n.textContent = v; });
  document.querySelectorAll('[data-href]').forEach(n => { const v = get(S, n.dataset.href); if (v) n.href = v; });
  document.getElementById('year').textContent = '\u00a9 ' + new Date().getFullYear();

  const icon = n => `<i class="ico xl" style="--i:url(public/icons/${n}.svg)"></i>`;
  document.getElementById('features').innerHTML = S.features.items.map(f =>
    `<article class="card reveal"><span class="ci">${icon(f.icon)}</span><h3>${f.title}</h3><p>${f.text}</p></article>`).join('');
  document.getElementById('steps').innerHTML = S.steps.items.map((s, i) =>
    `<li class="step reveal"><span class="n">${i + 1}</span><div><h3>${s.title}</h3><p>${s.text}</p></div></li>`).join('');

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach((n, i) => {
    n.style.transitionDelay = (i % 4) * 70 + 'ms';
    if (n.getBoundingClientRect().top < innerHeight) requestAnimationFrame(() => n.classList.add('in'));
    else io.observe(n);
  });
  setTimeout(() => document.querySelectorAll('.reveal:not(.in)').forEach(n => { if (n.getBoundingClientRect().top < innerHeight) n.classList.add('in'); }), 600);
})();
