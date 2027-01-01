const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
$$('[data-info]').forEach(e => { if (CONFIG[e.dataset.info]) e.textContent = CONFIG[e.dataset.info]; });
$$('[data-preco]').forEach(e => { if (CONFIG.precos[e.dataset.preco]) e.textContent = CONFIG.precos[e.dataset.preco]; });
if (CONFIG.mapaEmbed) {
  const f = Object.assign(document.createElement('iframe'), { src: CONFIG.mapaEmbed, title: 'Mapa da RUDI Studio Barbearia', loading: 'lazy' });
  $('#mapa').replaceChildren(f);
}
if (CONFIG.portfolio) {
  const a = Object.assign(document.createElement('a'), { href: CONFIG.portfolio, target: '_blank', rel: 'noopener', textContent: $('#dev').textContent });
  $('#dev').replaceChildren(a);
}
$('#ano').textContent = new Date().getFullYear();

const menu = $('.menu'), nav = $('#nav');
const abrir = v => { nav.classList.toggle('aberto', v); menu.setAttribute('aria-expanded', v); };
menu.onclick = () => abrir(!nav.classList.contains('aberto'));
nav.onclick = e => { if (e.target.closest('a')) abrir(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });

const lb = $('#lb'), grande = lb.querySelector('img');
let atual = 0;
const fotos = () => $$('.galeria .foto.ok');
const mostrar = i => { const l = fotos(); atual = (i + l.length) % l.length; const img = l[atual].querySelector('img'); grande.src = img.src; grande.alt = img.alt; };

$$('.foto').forEach(f => {
  const img = f.querySelector('img');
  const ok = () => {
    f.classList.add('ok');
    if (!f.closest('.galeria')) return;
    f.tabIndex = 0; f.setAttribute('role', 'button');
    f.onclick = () => { mostrar(fotos().indexOf(f)); lb.showModal(); };
    f.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } };
  };
  if (img.complete && img.naturalWidth) ok(); else img.onload = ok;
});
lb.onclick = e => { const d = e.target.dataset.d; if (d === '0' || e.target === lb) lb.close(); else if (d) mostrar(atual + +d); };
lb.onkeydown = e => { if (e.key === 'ArrowRight') mostrar(atual + 1); if (e.key === 'ArrowLeft') mostrar(atual - 1); };
