const VIAJE = 800;
const textos = JSON.parse(document.querySelector('main').dataset.textos);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const modulo = (a, n) => ((a % n) + n) % n;
const suave = (t) => (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const PAUSA = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4v12M14 4v12"/></svg>';
const SIGUE = '<svg viewBox="0 0 20 20" aria-hidden="true"><path class="lleno" d="M6 3l11 7-11 7z"/></svg>';

const COREOGRAFIAS = {
  cilindro: (d, ancho) => `perspective(${ancho * 2}px) translateZ(${-ancho * .92}px) rotateY(${d * 60}deg) translateZ(${ancho * .92}px)`,
  diagonal: (d) => `translate(${d * 88}%, ${d * 46}%) rotate(${d * 5}deg) scale(${1 - Math.abs(d) * .2})`,
  sube: (d) => (d > 0 ? `translateY(${d * 112}%)` : `translateY(${d * 5}%) scale(${1 + d * .1})`),
  esquinas: (d, ancho, k) => {
    const lado = k % 2 ? 1 : -1;
    return d > 0 ? `translate(${lado * d * 84}%, ${d * 72}%) rotate(${lado * d * 14}deg)` : `translateY(${d * 4}%) scale(${1 + d * .12})`;
  },
};

const vistas = new IntersectionObserver((es) => es.forEach((e) => e.target.closest('.gallery').dispatchEvent(new CustomEvent('vista', { detail: e.isIntersecting }))), { rootMargin: '-49% 0px -50% 0px' });

function marcador(gal) {
  const radios = [...gal.querySelectorAll('.thumb input')];
  const marca = gal.querySelector('.marca');
  let actual = 0;
  radios[0].checked = true;
  return (i) => {
    if (i === actual) return;
    const de = marca.getAnimations().length ? parseFloat(getComputedStyle(marca).left) : actual * 82 - 4;
    const a = i * 82 - 4;
    radios[i].checked = true;
    actual = i;
    marca.getAnimations().forEach((m) => m.cancel());
    marca.animate([
      { left: `${de}px`, width: '80px' },
      { left: `${Math.min(de, a)}px`, width: `${Math.abs(a - de) + 80}px`, offset: .45 },
      { left: `${a}px`, width: '80px' },
    ], { duration: 620, easing: 'ease-in-out' });
  };
}

function control(gal, turno, avanza, alCambiar) {
  const estado = { gira: true, visible: false };
  const boton = document.createElement('button');
  boton.className = 'pausa';
  const barra = Object.assign(document.createElement('span'), { className: 'reloj', innerHTML: '<span></span>' });
  const reloj = barra.firstChild.animate({ transform: ['scaleX(0)', 'scaleX(1)'] }, { duration: turno, delay: VIAJE, fill: 'both' });
  reloj.pause();
  reloj.currentTime = VIAJE;
  estado.arma = () => (estado.gira && estado.visible && !gal.querySelector('.view:popover-open') ? reloj.play() : reloj.pause());
  estado.cero = () => { reloj.currentTime = VIAJE; };
  reloj.onfinish = () => { avanza(); reloj.currentTime = 0; estado.arma(); };
  estado.pon = (gira) => {
    estado.gira = gira;
    boton.innerHTML = gira ? PAUSA : SIGUE;
    boton.setAttribute('aria-label', gira ? textos.para : textos.mueve);
    estado.arma();
    alCambiar?.();
  };
  boton.onclick = () => estado.pon(!estado.gira);
  gal.querySelector('.thumbs').append(boton, barra);
  gal.addEventListener('vista', (e) => { estado.visible = e.detail; estado.arma(); alCambiar?.(); });
  gal.querySelector('.view')?.addEventListener('toggle', estado.arma);
  vistas.observe(gal.querySelector('.marco'));
  estado.pon(true);
  return estado;
}

function escena(gal) {
  const mueve = COREOGRAFIAS[gal.dataset.coreografia];
  const marco = gal.querySelector('.marco');
  const caras = [...marco.querySelectorAll('.slide')];
  const radios = [...gal.querySelectorAll('.thumb input')];
  const marca = marcador(gal);
  const n = caras.length;
  gal.classList.add('escena');
  const videos = caras.map((c) => c.querySelector('.mueve')).filter(Boolean);
  const pie = videos.length ? Object.assign(document.createElement('p'), { className: 'pie' }) : null;
  if (pie) {
    marco.after(pie);
    videos.forEach((v) => { v.autoplay = false; v.controls = false; });
  }
  let pos = 0, frente = 0, viaje = 0, estado;

  function pinta() {
    const ancho = caras[0].offsetWidth;
    caras.forEach((c, k) => {
      const d = n > 2 ? modulo(k - pos + n / 2, n) - n / 2 : modulo(k - pos + .999, 2) - .999;
      const lejos = Math.abs(d), borde = n > 2 ? 1.5 : 1;
      c.style.transform = lejos < .001 ? 'none' : mueve(d, ancho, k);
      c.style.zIndex = gal.dataset.coreografia === 'cilindro' ? 9 - Math.round(lejos * 4) : 9 + Math.ceil(d * 2 - .001);
      c.style.opacity = Math.min(1, Math.max(0, (borde - lejos) * 4));
      c.style.setProperty('--sombra', Math.min(lejos, 1) * .42);
    });
  }
  function atiende() {
    caras.forEach((c, k) => { k === frente ? c.removeAttribute('aria-hidden') : c.setAttribute('aria-hidden', 'true'); });
    if (pie) pie.textContent = caras[frente].querySelector('figcaption').textContent;
    videos.forEach((v, k) => (k === frente && estado?.gira && estado.visible ? v.play().catch(() => {}) : v.pause()));
  }
  function viaja(cara) {
    const salto = cara === undefined ? 1 : modulo(cara - pos + n / 2, n) - n / 2;
    const de = pos, a = Math.round(pos + salto), inicio = performance.now(), este = ++viaje;
    frente = modulo(a, n);
    marca(frente);
    atiende();
    const cuadro = (ahora) => {
      if (este !== viaje) return;
      const t = Math.min(Math.max(ahora - inicio, 0) / VIAJE, 1);
      pos = t === 1 ? frente : de + (a - de) * suave(t);
      pinta();
      if (t < 1) requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
  }
  const elige = (cara) => { viaja(cara); estado.pon(false); estado.cero(); if (videos[cara]) videos[cara].play().catch(() => {}); };
  radios.forEach((r, i) => r.addEventListener('change', () => elige(i)));
  marco.addEventListener('click', (e) => {
    const cara = caras.indexOf(e.target.closest('.slide'));
    if (cara < 0 || cara === frente) return;
    e.preventDefault();
    elige(cara);
  });
  estado = control(gal, videos.length ? 4000 : 2000, viaja, atiende);
  addEventListener('resize', pinta);
  pinta();
}

function fundido(gal) {
  const radios = [...gal.querySelectorAll('.thumb input')];
  const marca = marcador(gal);
  gal.classList.add('funde');
  const estado = control(gal, 2000, () => marca((radios.findIndex((r) => r.checked) + 1) % radios.length));
  radios.forEach((r, i) => r.addEventListener('change', () => { marca(i); estado.pon(false); estado.cero(); }));
}

if (!quieto) {
  for (const gal of document.querySelectorAll('.gallery:has(.thumbs)')) gal.dataset.coreografia ? escena(gal) : fundido(gal);
}

for (const vista of document.querySelectorAll('.view')) {
  const coloca = () => vista.querySelectorAll('.lienzo').forEach((l) => {
    const img = l.querySelector('img');
    const fuente = innerWidth <= 640 && l.querySelector('source') || img;
    const ancho = Number(fuente.getAttribute('width'));
    l.style.setProperty('--razon', ancho / Number(fuente.getAttribute('height')));
    l.style.setProperty('--natural', `${Math.max(ancho, innerWidth)}px`);
    if (l.closest('#atelier, #cardenas-pacheco')) l.scrollLeft = (l.scrollWidth - l.clientWidth) / 2;
  });
  vista.addEventListener('toggle', (e) => {
    document.documentElement.style.overflow = e.newState === 'open' ? 'hidden' : '';
    vista.classList.remove('entera');
    coloca();
  });
  vista.addEventListener('click', (e) => {
    if (e.target.closest('picture')) { vista.classList.toggle('entera'); coloca(); }
    if (e.target.closest('.flecha')) requestAnimationFrame(coloca);
  });
}

function localizador(padre, objetivo, { clase, halla, lado }) {
  const caja = Object.assign(document.createElement('span'), { className: `caja ${clase}` });
  caja.setAttribute('aria-hidden', 'true');
  const etiqueta = document.createElement('span');
  caja.append(etiqueta);
  padre.append(caja);
  const sitio = () => {
    const [x, y] = objetivo === padre ? [0, 0] : [objetivo.offsetLeft, objetivo.offsetTop];
    return { left: `${x - 7}px`, top: `${y - 2}px`, width: `${objetivo.offsetWidth + 14}px`, height: `${objetivo.offsetHeight + 6}px`, opacity: 1 };
  };
  const fija = () => Object.assign(caja.style, sitio());
  fija();
  etiqueta.textContent = halla;
  addEventListener('resize', fija);
  if (quieto) return caja;
  etiqueta.textContent = textos.busca;
  const alto = objetivo.offsetHeight, borde = padre.getBoundingClientRect().left;
  const fin = sitio(), ancho = alto * 4, y = parseFloat(fin.top);
  const fuera = lado < 0 ? -borde - ancho : innerWidth - borde;
  const cerca = parseFloat(fin.left) + lado * alto * .8;
  const paso = (left, top, w, h, offset) => ({ left: `${left}px`, top: `${top}px`, width: `${w}px`, height: `${h}px`, opacity: 1, offset, easing: 'cubic-bezier(.4, 0, .2, 1)' });
  caja.animate([
    paso(fuera, y - alto * .3, ancho, alto * 1.6, 0),
    paso(cerca, y - alto * .2, objetivo.offsetWidth + alto, alto * 1.4, .6),
    paso(cerca, y - alto * .2, objetivo.offsetWidth + alto, alto * 1.4, .72),
    { ...fin, offset: 1 },
  ], { duration: 1700 }).onfinish = () => {
    etiqueta.textContent = halla;
    caja.animate({ transform: ['scale(1.18)', 'scale(1)'] }, { duration: 320, easing: 'ease-out' });
  };
  return caja;
}

function localiza(titulo) {
  const palabras = titulo.textContent.split(' ').map((p) => Object.assign(document.createElement('span'), { textContent: p }));
  titulo.replaceChildren(...palabras.flatMap((p, i) => (i ? [' ', p] : [p])));
  const [objeto, voz] = titulo.dataset.localiza.split(' ').map((texto) => palabras.find((p) => p.textContent === texto));
  const entra = () => {
    localizador(titulo, objeto, { clase: '', halla: textos.objeto, lado: -1 });
    localizador(titulo, voz, { clase: 'azul abajo', halla: textos.voz, lado: 1 });
  };
  document.fonts.load(getComputedStyle(titulo).font).then(() => new IntersectionObserver((es, ojo) => { if (es[0].isIntersecting) { ojo.disconnect(); entra(); } }, { threshold: 1, rootMargin: '0px 0px -15% 0px' }).observe(titulo));
}
document.querySelectorAll('[data-localiza]').forEach(localiza);

let hallado;
function halla(el) {
  hallado?.remove();
  hallado = localizador(el, el, { clase: '', halla: textos.destino, lado: -1 });
}

let desliz = 0;
async function desliza(el, alAcabar) {
  const este = ++desliz;
  await Promise.race([document.fonts.ready, new Promise((listo) => setTimeout(listo, 1000))]);
  const de = scrollY, inicio = performance.now();
  const meta = () => {
    if (el.id === 'inicio') return 0;
    const { top, height } = el.getBoundingClientRect();
    return Math.min(scrollY + top - (innerHeight - height) / 2, document.documentElement.scrollHeight - innerHeight);
  };
  const dura = Math.min(1600, 700 + Math.abs(meta() - de) / 8);
  const cuadro = (ahora) => {
    if (este !== desliz) return;
    const t = Math.min(Math.max(ahora - inicio, 0) / dura, 1);
    scrollTo(0, de + (meta() - de) * suave(t));
    if (t < 1) requestAnimationFrame(cuadro); else alAcabar();
  };
  requestAnimationFrame(cuadro);
}
for (const gesto of ['wheel', 'touchstart', 'keydown']) addEventListener(gesto, () => { desliz++; }, { passive: true });

const destino = (hash) => hash.length > 1 && document.querySelector(`.destino${hash}`);
document.addEventListener('click', (e) => {
  const enlace = e.target.closest('a[href^="#"]');
  if (!enlace || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const el = document.querySelector(enlace.hash);
  const llega = () => { if (el.matches('.destino')) halla(el); };
  if (quieto) { llega(); return; }
  e.preventDefault();
  history.pushState(null, '', enlace.hash);
  if (el.tabIndex < 0) el.tabIndex = -1;
  el.focus({ preventScroll: true });
  desliza(el, llega);
});
if (destino(location.hash)) addEventListener('load', () => document.fonts.ready.then(() => halla(destino(location.hash))));

const nombre = document.querySelector('.barra .nombre');
new IntersectionObserver(([e]) => nombre.classList.toggle('espera', e.isIntersecting), { rootMargin: '-53px 0px 0px' }).observe(document.querySelector('.vuelo'));

const barra = document.querySelector('.barra');
const zonas = [...document.querySelectorAll('.apertura, .intro, .destacado, .solanum, .panel, footer')];
const tema = document.querySelector('meta[name="theme-color"]');
let zona;
function tinta() {
  const linea = barra.offsetHeight;
  const nueva = zonas.map((el) => [el, el.getBoundingClientRect()])
    .filter(([, r]) => r.top <= linea && r.bottom > linea)
    .reduce((a, b) => (a && a[1].width >= b[1].width ? a : b), undefined)?.[0];
  if (!nueva || nueva === zona) return;
  zona = nueva;
  const estilo = getComputedStyle(zona);
  for (const p of ['--fondo', '--tinta']) barra.style.setProperty(p, estilo.getPropertyValue(p));
  tema.content = estilo.getPropertyValue('--fondo').trim();
}
addEventListener('scroll', tinta, { passive: true });
addEventListener('resize', tinta);
tinta();
