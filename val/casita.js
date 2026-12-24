{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calma = matchMedia('(prefers-reduced-motion:reduce)').matches;
const azar = i => Math.abs(Math.sin(i * 78.233 + 4.1) * 43758.5453) % 1;
const COL = ['#ffb1c8', '#a9d1f5', '#ffe08c', '#c9b4ef', '#ffc49f'];

// ---------- lo que se guarda en el teléfono de quien la abre ----------
const CLAVE = 'casita-val';
const nuevo = () => ({ luces: [], dulces: [], estrellas: [], usados: [] });
let S = nuevo();
try { S = { ...S, ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch {}
const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch {} };

// ---------- dibujos ----------
const corazon = 'M0 10C-14 0-17-6-13-12-9-17-2-15 0-10 2-15 9-17 13-12 17-6 14 0 0 10z';
const cara = (o = {}) => `
  <circle r="34" cy="3" fill="#a4643a"/><circle r="34" fill="${o.piel || '#d3935f'}"/>
  ${o.mask ? `<path d="M0-29c21 0 28 14 28 28S14 29 0 29-28 14-28-1-21-29 0-29z" fill="${o.mask}"/><ellipse cy="13" rx="11" ry="${o.risa ? 10 : 7}" fill="#d3935f"/>` : ''}
  ${o.fresa ? [-12, 12].map(x => `<g transform="translate(${x} -5)"><circle r="8.5" fill="#e2648f"/><circle r="5" fill="#ffd3e0"/></g>`).join('')
    : o.risa ? '<path d="M-17-4q5-7 10 0M7-4q5-7 10 0" fill="none" stroke="#4b2747" stroke-width="3.4" stroke-linecap="round"/>'
    : `<circle cx="-12" cy="-5" r="4" fill="#4b2747"/><circle cx="12" cy="-5" r="4" fill="#4b2747"/>`}
  ${o.risa ? '<path d="M-9 8h18c0 12-18 12-18 0z" fill="#4b2747"/>' : '<path d="M-8 10q8 8 16 0" fill="none" stroke="#4b2747" stroke-width="3.2" stroke-linecap="round"/>'}
  ${o.mask ? '' : '<circle cx="-21" cy="7" r="5" fill="#f48fb0" opacity=".8"/><circle cx="21" cy="7" r="5" fill="#f48fb0" opacity=".8"/>'}
  ${o.mono ? '<g transform="translate(17 -29) rotate(18)"><path d="M0 0-16-10V10zM0 0 16-10V10z" fill="#c42f68" stroke="#c42f68" stroke-width="5" stroke-linejoin="round"/><circle r="5.5" fill="#ff8fb4"/></g>'
    : '<path d="M-24-24c4-20 44-20 48 0z" fill="#7fb0e0"/><path d="M-27-23h54" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cy="-42" r="6.5" fill="#fff"/>'}`;
const jen = (o = {}) => `
  <g stroke="#bd7a49" stroke-linecap="round" stroke-width="25"><path d="M-40 58 40 58M-11 90-18 124M11 90l7 34"/></g><rect x="-24" y="34" width="48" height="68" rx="20" fill="#bd7a49"/>
  <g stroke="#d3935f" stroke-linecap="round" stroke-width="25"><path d="M-40 55 40 55M-11 86-18 120M11 86l7 34"/></g><rect x="-24" y="30" width="48" height="68" rx="20" fill="#d3935f"/>
  <path d="M-46 44q5 11 0 22M46 44q-5 11 0 22M-29 112q10 6 21 5M29 112q-10 6-21 5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <circle cy="58" r="4.5" fill="${o.mono ? '#c42f68' : '#7fb0e0'}"/><circle cy="76" r="4.5" fill="${o.mono ? '#c42f68' : '#7fb0e0'}"/>${cara(o)}`;
const ella = o => ({ mono: true, piel: '#dda06c', ...o }), el = o => ({ ...o });
const g = (x, y, s, dentro) => `<g transform="translate(${x} ${y}) scale(${s})">${dentro}</g>`;

const rebanadas = r => T.ruleta.map((_, i, a) => {
  const w = 2 * Math.PI / a.length, p = t => `${(r * Math.sin(t)).toFixed(2)} ${(-r * Math.cos(t)).toFixed(2)}`;
  return `<path d="M0 0L${p(i * w)}A${r} ${r} 0 0 1 ${p((i + 1) * w)}z" fill="${['#ffb1c8', '#fff', '#a9d1f5', '#ffe08c'][i % 4]}"/>`;
}).join('');

const casaLisa = `<path d="M90 300V160L200 62l110 98v140z" fill="#a4643a" transform="translate(5 5)"/><path d="M90 300V160L200 62l110 98v140z" fill="#d3935f"/>
  <path d="M70 172 200 54l130 118" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 176 200 58M330 176 200 58" fill="none" stroke="#fff" stroke-width="32" stroke-linecap="round" stroke-dasharray="0 25"/>
  <path d="M176 300v-52c0-32 48-32 48 0v52z" fill="#c42f68"/><circle cx="214" cy="270" r="4" fill="#ffe08c"/>
  <g fill="#fff3c4" stroke="#fff" stroke-width="6"><path d="M112 200h38v38h-38zM250 200h38v38h-38z"/></g><path d="M131 200v38M112 219h38M269 200v38M250 219h38" stroke="#fff" stroke-width="4"/>
  <path d="M60 304h280" stroke="#fff" stroke-width="22" stroke-linecap="round"/>`;
const DULCES = {
  gomita: ['Gomita', '<path d="M-13 10c-2-28 28-28 26 0z" fill="#f48fb0"/><path d="M-6-4q3-6 8-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'],
  menta: ['Menta', '<circle r="13" fill="#fff"/><path d="M0 0V-13A13 13 0 0 1 11.3-6.5zM0 0 11.3 6.5A13 13 0 0 1 0 13zM0 0-11.3 6.5A13 13 0 0 1-11.3-6.5z" fill="#c42f68"/>'],
  corazon: ['Corazón', `<path d="${corazon}" fill="#e2648f"/>`],
  boton: ['Botón', '<circle r="11" fill="#7fb0e0"/><circle r="7" cx="-2" cy="-2" fill="#a9d1f5"/>'],
  estrella: ['Estrella', '<path d="M0-14 4-5l10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#ffd75e" stroke="#ffd75e" stroke-width="3" stroke-linejoin="round"/>'],
  baston: ['Bastón', '<path d="M-5 15V-6a7 7 0 0 1 14 0" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M-5 15V-6a7 7 0 0 1 14 0" fill="none" stroke="#c42f68" stroke-width="8" stroke-dasharray="6 7"/>']
};

// ---------- fotos y videos ----------
const esVideo = a => /\.(mp4|webm)$/i.test(a), ruta = a => 'fotos/' + a, quieta = a => ruta(a.replace(/\.\w+$/, '.jpg'));
const visor = $('#visor'); let tanda = [], cual = 0, habiaMusica = false;
const polas = (lista, clase = '') => `<div class="album ${clase}">${lista.map(([a, t], i) => `<button class="pola" data-i="${i}" aria-label="${esVideo(a) ? 'Ver video' : 'Ver foto'}: ${t}"><span class="${esVideo(a) ? 'vid' : ''}"><img src="${quieta(a)}" alt=""></span><b>${t}</b></button>`).join('')}</div>`;
const prende = (raiz, lista) => raiz.querySelectorAll('.pola').forEach(b => { b.onclick = () => { tanda = lista; muestra(+b.dataset.i); }; b.querySelector('img').onerror = () => b.remove(); });
const muestra = i => {
  cual = (i + tanda.length) % tanda.length; const [a, t] = tanda[cual], v = esVideo(a);
  $('#marco').innerHTML = v ? `<video src="${ruta(a)}" poster="${quieta(a)}" controls playsinline loop></video>` : `<img src="${ruta(a)}" alt="${t}">`;
  $('#pie').textContent = t; $('#vAnt').hidden = $('#vSig').hidden = tanda.length < 2;
  if (!visor.open) { habiaMusica = sonando; visor.showModal(); }
  if (v) { musica(false); $('#marco video').play().catch(() => {}); }
};
$('#vAnt').onclick = () => muestra(cual - 1); $('#vSig').onclick = () => muestra(cual + 1); $('#vCerrar').onclick = () => visor.close();
visor.onclick = e => { if (e.target === visor) visor.close(); };
visor.onkeydown = e => { if (e.target.tagName !== 'VIDEO' && tanda.length > 1) { if (e.key === 'ArrowLeft') muestra(cual - 1); if (e.key === 'ArrowRight') muestra(cual + 1); } };
visor.addEventListener('close', () => { $('#marco').innerHTML = ''; if (habiaMusica) musica(true); });

// ---------- armar la casa ----------
$('#mEspejo').innerHTML = cara(ella({ mask: '#ffc6d8', fresa: true }));
$('#mSofa').innerHTML = g(148, 658, .62, cara(el())) + g(188, 660, .62, cara(ella({ risa: true })));
$('#mRuleta').innerHTML = rebanadas(49) + '<circle r="8" fill="#c42f68"/>';
const lado = (t, d) => [[22 + 278 * t + d, 354 - 272 * t + d], [578 - 278 * t - d, 354 - 272 * t + d]];
$('#gomitas').innerHTML = [.1, .32, .54, .76].flatMap((t, i) => lado(t, -4).map(([x, y], j) => `<g transform="translate(${x} ${y}) rotate(${j ? 45 : -45})"><path d="M-12 4c-2-26 26-26 24 0z" fill="${COL[(i + j * 2) % 4]}"/><path d="M-5-8q3-5 7-5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`)).join('') + `<g transform="translate(300 62)"><path d="M0-30 8-10l21 2-16 14 5 21L0 16l-18 11 5-21-16-14 21-2z" fill="#ffd75e" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g>`;
const pts = [.14, .36, .58, .8].map(t => lado(t, 29)), orden = [...pts.map(p => p[0]), ...pts.map(p => p[1]).reverse()];
$('#luces').innerHTML = orden.map(([x, y], i) => `<g class="foco" style="--c:${['#ff8fb4', '#ffd84f', '#7fc0ff', '#c79bff'][i % 4]}" transform="translate(${x} ${y})"><circle class="luz" r="23" fill="var(--c)"/><path d="M-5-12h10v8H-5z" fill="#6a4a7c"/><ellipse class="bola" cy="4" rx="9" ry="11"/><path d="M-3 0q1-4 4-4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`).join('');
$('#bastones').innerHTML = [[24, 1], [576, -1]].map(([x, s]) => `<g transform="translate(${x} 752) scale(${s} 1)" fill="none" stroke-linecap="round"><path d="M0 0V-108a17 17 0 0 1 34 0" stroke="#fff" stroke-width="17"/><path d="M0 0V-108a17 17 0 0 1 34 0" stroke="#e2648f" stroke-width="17" stroke-dasharray="12 24"/></g>`).join('');
$('#nieve').innerHTML = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;width:${4 + i % 4 * 2}px;height:${4 + i % 4 * 2}px;animation-duration:${9 + i % 7 * 2}s;animation-delay:-${(i * 3.7) % 20}s"></i>`).join('');

// ---------- cuartos ----------
const NOMBRES = { tele: 'La tele', sofa: 'El sofá', jengibre: 'La casita dulce', frasco: 'El frasco', espejo: 'El espejo', fotos: 'Las fotos', ruleta: 'La ruleta', ventana: 'La ventana' };
const IDS = Object.keys(NOMBRES);
let limpia = null; // lo que hay que apagar al cerrar un cuarto

const CUARTOS = {
  tele: ['Nuestra película', '#ffdcc5', c => {
    c.innerHTML = `<svg viewBox="0 0 640 380" role="img" aria-label="Dos galletas de jengibre viendo la tele"><path d="M0 0h640v380H0z" fill="#ffc49f"/><rect x="130" y="14" width="380" height="220" rx="16" fill="#6a4a7c"/><path id="tCielo" d="M146 30h348v188H146z" fill="#bcdcf8"/><g id="tEsc"></g><path d="M0 330h640v50H0z" fill="#f3b893"/><rect x="110" y="262" width="420" height="130" rx="44" fill="#f48fb0"/><g id="tYo" class="juntos">${g(0, 270, 1.05, cara(el()))}</g><g id="tVal" class="juntos">${g(0, 274, 1.05, cara(ella()))}</g><path id="tCor" d="${corazon}" fill="#c42f68" transform="translate(320 214) scale(1.5)"/><path d="M130 338c110-34 270-34 380 0v50H130z" fill="#fff"/></svg>
      <p class="dicho" id="tDice" aria-live="polite"></p>
      <label for="minuto"><b>Minuto <span id="tMin">0</span> de 120</b></label><input id="minuto" type="range" min="0" max="120" value="0">
      <dl class="resena"><div><dt>Trama</dt><dd>Ni idea</dd></div><div><dt>Final</dt><dd>Dicen que tuvo</dd></div><div><dt>Compañía</dt><dd>10 de 10</dd></div></dl>${polas(T.enTele, 'solo')}`; prende(c, T.enTele);
    const esc = ['<circle cx="430" cy="74" r="24" fill="#fff3c4"/><path d="M146 170c70-60 130-40 170-10 50-40 110-40 178 0v58H146z" fill="#c9b4ef"/>',
      '<path d="M200 218V110h60v108zM280 218V80h70v138zM370 218V130h60v88z" fill="#8f7cc4"/><path d="M214 128h12v14h-12zM296 100h14v16h-14zM320 140h14v16h-14zM386 150h12v14h-12z" fill="#ffe08c"/>',
      '<path d="M146 178h348v40H146z" fill="#7fb0e0"/><path d="M270 170h110l-20 28h-72z" fill="#c42f68"/><path d="M324 90v78h-46zM332 104v64h34z" fill="#fff"/>',
      '<g fill="#fff"><rect x="250" y="66" width="140" height="12" rx="6"/><rect x="270" y="94" width="100" height="12" rx="6"/><rect x="240" y="122" width="160" height="12" rx="6"/><rect x="280" y="150" width="80" height="12" rx="6"/></g>'];
    const pon = () => {
      const m = +$('#minuto').value, k = m > 117 ? 3 : m > 65 ? 2 : m > 25 ? 1 : 0, d = 118 - 78 * Math.min(1, m / 60);
      $('#tMin').textContent = m; $('#tDice').textContent = T.peli.filter(p => p[0] <= m).pop()[1];
      $('#tEsc').innerHTML = esc[k]; $('#tCielo').setAttribute('fill', ['#bcdcf8', '#ffb1c8', '#ffe08c', '#54468c'][k]);
      $('#tYo').style.transform = `translateX(${320 - d}px)`; $('#tVal').style.transform = `translateX(${320 + d}px)`;
      $('#tCor').style.opacity = m > 55 ? 1 : 0;
    };
    $('#minuto').oninput = pon; pon();
  }],

  sofa: ['Lo que me gusta de ti', '#ffd3e0', c => {
    c.innerHTML = '<p>Levanta los cojines.</p><div class="cojines">' + T.sofa.map(([a, b], i) => `<button class="cojin" style="--c:${COL[i]}" aria-expanded="false"><b>${a}</b><span>${b}</span></button>`).join('') + '</div>' + polas(T.enSofa); prende(c, T.enSofa);
    $$('.cojin').forEach(b => b.onclick = () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'));
  }],

  jengibre: ['Decora nuestra casita', '#fff0bd', c => {
    let tipo = 'gomita';
    c.innerHTML = `<p>Elige un dulce y toca la casita para pegarlo. Esta no se cae.</p><div class="fila" id="dulces">${Object.entries(DULCES).map(([k, [n, s]]) => `<button class="muestra" style="--c:#ffe3ec" data-k="${k}" aria-label="${n}" aria-pressed="${k === tipo}"><svg viewBox="-20 -20 40 40">${s}</svg></button>`).join('')}</div>
      <svg id="lienzo" viewBox="0 0 400 330" role="img" aria-label="Casita de jengibre para decorar" style="cursor:pointer;border-radius:24px"><path d="M0 0h400v330H0z" fill="#bcdcf8"/><circle cx="342" cy="52" r="24" fill="#fff"/><path d="M0 290q100-30 200-6t200 0v46H0z" fill="#fff"/>${casaLisa}<g id="pegados"></g></svg>
      <div class="fila"><button class="btn" id="azar">Ponme uno sorpresa</button><button class="btn claro" id="quita">Quitar el último</button><button class="btn claro" id="limpia">Empezar otra</button></div><h3 class="sub">Basada en hechos reales</h3>${polas(T.enCasita, 'solo')}`; prende(c, T.enCasita);
    const pinta = () => { $('#pegados').innerHTML = S.dulces.map(([k, x, y]) => DULCES[k] ? `<g transform="translate(${+x} ${+y})">${DULCES[k][1]}</g>` : '').join(''); $('#quita').disabled = $('#limpia').disabled = !S.dulces.length; guarda(); };
    const pega = (k, x, y) => { if (S.dulces.length < 250) S.dulces.push([k, Math.round(x), Math.round(y)]); pinta(); };
    $$('#dulces button').forEach(b => b.onclick = () => { tipo = b.dataset.k; $$('#dulces button').forEach(o => o.setAttribute('aria-pressed', o === b)); });
    $('#lienzo').onclick = e => { const r = $('#lienzo').getBoundingClientRect(); pega(tipo, (e.clientX - r.left) * 400 / r.width, (e.clientY - r.top) * 330 / r.height); };
    $('#azar').onclick = () => { const ks = Object.keys(DULCES); pega(ks[Math.random() * ks.length | 0], 105 + Math.random() * 190, 165 + Math.random() * 120); };
    $('#quita').onclick = () => { S.dulces.pop(); pinta(); };
    $('#limpia').onclick = () => { S.dulces = []; pinta(); };
    pinta();
  }],

  frasco: ['Vales para ti', '#cbe4fb', c => {
    let actual = -1;
    c.innerHTML = '<div class="vale" aria-live="polite"><p>Vale por</p><h3 id="vT">una sorpresa</h3><p id="vD">Mete la mano al frasco y saca un papelito.</p></div><div class="fila"><button class="btn" id="saca">Sacar un vale</button></div><ul class="lista" id="vL"></ul><p>Cuando quieras usar uno, márcalo y mándame captura.</p>';
    const pinta = () => {
      $('#vL').innerHTML = T.vales.map(([a], i) => `<li class="${S.usados.includes(i) ? 'usado' : ''}"><span>${a}</span><button class="btn ${S.usados.includes(i) ? 'claro' : ''}" data-i="${i}" aria-label="${S.usados.includes(i) ? 'Devolver' : 'Usar'}: ${a}">${S.usados.includes(i) ? 'Devolver' : 'Usar'}</button></li>`).join('');
      $$('#vL button').forEach(b => b.onclick = () => { const i = +b.dataset.i; S.usados = S.usados.includes(i) ? S.usados.filter(x => x !== i) : [...S.usados, i]; guarda(); pinta(); $(`#vL [data-i="${i}"]`).focus(); });
      $('#saca').disabled = S.usados.length >= T.vales.length;
    };
    $('#saca').onclick = () => { let q = T.vales.map((_, i) => i).filter(i => !S.usados.includes(i)); if (q.length > 1) q = q.filter(i => i !== actual); actual = q[Math.random() * q.length | 0]; $('#vT').textContent = T.vales[actual][0]; $('#vD').textContent = T.vales[actual][1]; };
    pinta();
  }],

  espejo: ['Spa de dos raritos', '#e1d3fa', c => {
    const m = ['#a9d1f5', '#ffc6d8'], TONOS = ['', '#ffc6d8', '#a9d1f5', '#fff0bd', '#e1d3fa']; let fresa = true, risa = false, reloj = null, t0 = 0;
    c.innerHTML = `<p>Toca cada carita para cambiarle la mascarilla.</p><svg viewBox="0 0 640 330"><path d="M0 0h640v330H0z" fill="#cbe4fb"/><path d="M0 80h640M0 160h640M0 240h640M80 0v330M160 0v330M240 0v330M320 0v330M400 0v330M480 0v330M560 0v330" stroke="#fff" stroke-width="4" opacity=".7"/><g class="estrella" id="c0" tabindex="0" role="button" aria-label="Cambiar mi mascarilla"></g><g class="estrella" id="c1" tabindex="0" role="button" aria-label="Cambiar la mascarilla de Val"></g><path d="M0 296q80-24 160 0t160 0 160 0 160 0v34H0z" fill="#fff"/></svg>
      <div class="fila"><button class="btn claro" id="fresas" aria-pressed="true">Quitar fresas</button></div>
      <p class="dicho" id="eD" aria-live="polite">Reto: 15 segundos viéndonos sin reírnos.</p><div class="fila"><button class="btn" id="reto">Empezar el reto</button></div>${polas(T.enEspejo)}`; prende(c, T.enEspejo);
    const pinta = () => { $('#c0').innerHTML = g(200, 170, 2.7, cara(el({ mask: m[0], fresa, risa }))); $('#c1').innerHTML = g(440, 176, 2.7, cara(ella({ mask: m[1], fresa, risa }))); };
    [0, 1].forEach(i => { const f = () => { m[i] = TONOS[(TONOS.indexOf(m[i]) + 1) % TONOS.length]; pinta(); }; $('#c' + i).onclick = f; $('#c' + i).onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
    $('#fresas').onclick = () => { fresa = !fresa; $('#fresas').textContent = fresa ? 'Quitar fresas' : 'Poner fresas'; $('#fresas').setAttribute('aria-pressed', fresa); pinta(); };
    const fin = txt => { clearInterval(reloj); reloj = null; risa = true; pinta(); $('#eD').textContent = txt; $('#reto').textContent = 'Otra vez'; };
    $('#reto').onclick = () => {
      if (reloj) { const s = Math.floor((Date.now() - t0) / 1000); return fin(`Aguantaste ${s} ${s === 1 ? 'segundo' : 'segundos'}. Ya se te cuarteó la mascarilla.`); }
      t0 = Date.now(); risa = false; pinta(); $('#reto').textContent = 'Ya me reí';
      const tic = () => { const s = 15 - Math.floor((Date.now() - t0) / 1000); s <= 0 ? fin('¡15 segundos! No te creo. Revancha en persona.') : $('#eD').textContent = `${s}… ni una sonrisa`; };
      tic(); reloj = setInterval(tic, 250);
    };
    limpia = () => clearInterval(reloj); pinta();
  }],

  fotos: ['Cómo llegamos aquí', '#ffd3e0', c => {
    c.innerHTML = '<ol class="linea">' + T.historia.map(([f, a, b]) => `<li><small>${f}</small><h3>${a}</h3><p>${b}</p></li>`).join('') + '</ol><h3 class="sub">Pruebas de lo raritos que somos</h3>' + polas(T.album);
    prende(c, T.album);
  }],

  ruleta: ['¿Qué hacemos hoy?', '#e1d3fa', c => {
    const n = T.ruleta.length, w = 360 / n; let giro = 0, espera = null;
    c.innerHTML = `<svg viewBox="-210 -222 420 432" role="img" aria-label="Ruleta de planes" style="max-width:430px;margin:auto"><circle r="206" fill="#c42f68"/><g id="gira">${rebanadas(194)}${T.ruleta.map((t, i) => `<text transform="rotate(${(i + .5) * w - 90}) translate(184 0)" text-anchor="end" dominant-baseline="central" font-size="${t.length > 13 ? 16.5 : 19}" font-weight="800" fill="#4b2747">${t}</text>`).join('')}</g><circle r="30" fill="#fff"/><path d="${corazon}" fill="#c42f68" transform="translate(0 4) scale(1.2)"/><path d="M0-176-19-220h38z" fill="#4b2747" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg><p class="dicho" id="rD" aria-live="polite">Lo que salga, se hace.</p><div class="fila"><button class="btn" id="girar">Girar</button></div>`;
    $('#girar').onclick = () => {
      const i = Math.random() * n | 0, meta = 360 - (i + .2 + Math.random() * .6) * w;
      giro += 1800 + ((meta - giro % 360) + 360) % 360;
      $('#gira').style.transform = `rotate(${giro}deg)`; $('#girar').disabled = true; $('#rD').textContent = 'A ver, a ver…';
      espera = setTimeout(() => { $('#rD').textContent = `Hoy toca: ${T.ruleta[i].toLowerCase()}.`; $('#girar').disabled = false; $('#girar').textContent = 'Girar otra vez'; }, calma ? 50 : 4050);
    };
    limpia = () => clearTimeout(espera);
  }],

  ventana: ['Planes que nos faltan', '#54468c', c => {
    const P = [[320, 122], [408, 62], [500, 106], [474, 214], [320, 330], [166, 214], [140, 106], [232, 62]];
    c.innerHTML = `<p>Toca las estrellas. Cada una es un plan contigo.</p><svg viewBox="0 0 640 390"><path d="M0 0h640v390H0z" fill="#3f3472"/><g fill="#a99add">${Array.from({ length: 60 }, (_, i) => `<circle cx="${(azar(i) * 640).toFixed()}" cy="${(azar(i + 50) * 380).toFixed()}" r="${1.5 + i % 3 * .7}"/>`).join('')}</g><g id="trazos" stroke="#ffb1c8" stroke-width="5" stroke-linecap="round"></g>${T.planes.slice(0, 8).map((_, i) => `<g class="estrella" data-i="${i}" tabindex="0" role="button" aria-label="Estrella ${i + 1}" transform="translate(${P[i]})"><circle r="42" fill="transparent"/><path class="brillo" d="M0-26 7-9l19 2-14 13 4 19L0 15l-16 10 4-19-14-13 19-2z" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>`).join('')}</svg><p class="dicho" id="sD" aria-live="polite"></p>`;
    const total = Math.min(8, T.planes.length);
    const pinta = () => {
      $$('.estrella').forEach(e => e.classList.toggle('on', S.estrellas.includes(+e.dataset.i)));
      $('#trazos').innerHTML = P.slice(0, total).map((p, i) => { const j = (i + 1) % total; return S.estrellas.includes(i) && S.estrellas.includes(j) ? `<path d="M${p}L${P[j]}"/>` : ''; }).join('');
    };
    $('#sD').textContent = S.estrellas.length >= total ? 'Ya están todas. Mira qué forma tienen.' : `${S.estrellas.length} de ${total} estrellas`;
    $$('.estrella').forEach(e => { const f = () => { const i = +e.dataset.i; if (!S.estrellas.includes(i)) S.estrellas.push(i); guarda(); $('#sD').textContent = T.planes[i]; pinta(); }; e.onclick = f; e.onkeydown = k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); f(); } }; });
    pinta();
  }],

  puerta: ['Para ti, Val', '#ffd3e0', c => {
    const preg = T.final === 'pregunta';
    const op = preg ? [['Sí', '¡Sí! Oficialmente raritos. Ven, te debo un abrazo.'], ['Platiquémoslo', 'Claro. Sin prisa y con calma. Aquí sigo, igual que siempre.']] : T.salidas;
    c.innerHTML = `<svg viewBox="0 0 640 260" role="img" aria-label="Dos galletas de jengibre tomadas de la mano"><path d="M0 0h640v260H0z" fill="#bcdcf8"/><circle cx="540" cy="58" r="30" fill="#fff3c4"/><path d="M0 200q160-50 320-10t320-6v76H0z" fill="#fff"/>${g(268, 84, 1.12, jen(el({ risa: true })))}${g(372, 84, 1.12, jen(ella({ risa: true })))}<path d="${corazon}" fill="#c42f68" transform="translate(320 60) scale(1.7)"/></svg>
      <div class="carta">${T.carta.map(p => `<p>${p}</p>`).join('')}</div>${polas(T.enCarta, 'solo')}<h3 class="dicho" style="font-weight:400;font-size:28px;min-height:0">${preg ? '¿Quieres ser mi novia?' : '¿A dónde vamos en la próxima?'}</h3><div class="fila">${op.map(([a], i) => `<button class="btn" data-i="${i}">${a}</button>`).join('')}</div><p class="dicho" id="fD" aria-live="polite"></p>`;
    prende(c, T.enCarta);
    c.querySelectorAll('.fila .btn').forEach(b => b.onclick = () => { $('#fD').textContent = op[+b.dataset.i][1] + (preg ? '' : ' Mándame captura y le ponemos fecha.'); $('#fD').scrollIntoView({ block: 'end', behavior: calma ? 'auto' : 'smooth' }); });
  }]
};

// ---------- luces y puerta ----------
const lista = () => S.luces.length >= IDS.length;
const di = t => $('#estado').textContent = t;
const progreso = () => { const f = IDS.length - S.luces.length; return !S.luces.length ? 'Toca lo que veas en la casita. Cada cosa prende una luz.' : f ? `${f === 1 ? 'Falta 1 luz' : `Faltan ${f} luces`} para que se abra la puerta.` : '¡Se abrió la puerta! Entra.'; };
const pintaCasa = () => {
  $$('.foco').forEach((f, i) => f.classList.toggle('on', i < S.luces.length));
  $$('.cosa').forEach((e, i) => { const a = e.dataset.a; e.classList.toggle('nueva', a === 'puerta' ? lista() : !S.luces.includes(a)); e.style.setProperty('--d', i * .6 + 's'); });
  $('.puerta').classList.toggle('lista', lista());
  $('#lista').innerHTML = IDS.map(a => `<button data-a="${a}" class="${S.luces.includes(a) ? 'on' : ''}">${NOMBRES[a]}</button>`).join('') + `<button data-a="puerta" class="${lista() ? 'fin' : ''}">La puerta</button>`;
  $$('#lista button').forEach(b => b.onclick = () => abre(b.dataset.a));
  di(progreso());
};
const panel = $('#panel'); let abierto = '';
const abre = a => {
  if (a === 'puerta' && !lista()) { const f = IDS.length - S.luces.length; return di(`Está cerrada. ${f === 1 ? 'Falta 1 luz' : `Faltan ${f} luces`} por prender.`); }
  const [t, fondo, arma] = CUARTOS[a]; abierto = a; limpia = null;
  $('#titulo').textContent = t; panel.style.setProperty('--fondo', fondo); panel.classList.toggle('noche', a === 'ventana');
  panel.showModal(); arma($('#cuerpo')); panel.scrollTop = 0; document.body.classList.add('quieto');
};
$('#cerrar').onclick = () => panel.close();
panel.onclick = e => { if (e.target === panel) panel.close(); };
panel.addEventListener('close', () => {
  limpia?.(); $('#cuerpo').innerHTML = ''; document.body.classList.remove('quieto');
  if (IDS.includes(abierto) && !S.luces.includes(abierto)) { S.luces.push(abierto); guarda(); }
  pintaCasa(); $(`#lista [data-a="${abierto}"]`)?.focus({ preventScroll: true });
});
$$('.cosa').forEach(e => {
  e.setAttribute('tabindex', 0); e.setAttribute('role', 'button'); e.setAttribute('aria-label', NOMBRES[e.dataset.a] || 'La puerta');
  e.onclick = () => abre(e.dataset.a); e.onkeydown = k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); abre(e.dataset.a); } };
});
$('#otra').onclick = () => { S = nuevo(); guarda(); pintaCasa(); scrollTo({ top: 0, behavior: calma ? 'auto' : 'smooth' }); };

// ---------- cajita de música: Noche de paz ----------
const N = { E4: 64, F4: 65, G4: 67, A4: 69, B4: 71, C5: 72, D5: 74, E5: 76, F5: 77, D4: 62, C4: 60 };
const MEL = 'G4 1.5 A4 .5 G4 1 E4 3 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3 C5 1 G4 1 E4 1 G4 1.5 F4 .5 D4 1 C4 6'.split(' ');
const BAJO = [48, 48, 48, 48, 43, 43, 48, 48, 53, 53, 48, 48, 53, 53, 48, 48, 43, 43, 48, 48, 48, 43, 48, 48], PULSO = .56, notas = [];
{ let t = 0; for (let i = 0; i < MEL.length; i += 2) { notas.push([t, N[MEL[i]] + 12, .16]); t += +MEL[i + 1]; } BAJO.forEach((b, i) => [0, 7, 12].forEach((d, k) => notas.push([i * 3 + k, b + d + 12, .05]))); notas.sort((a, b) => a[0] - b[0]); }
let ac = null, sonando = false, idx = 0, base = 0, tic = null;
const suena = (t, m, v) => [[1, v], [4, v * .18]].forEach(([k, a]) => { const o = ac.createOscillator(), q = ac.createGain(); o.frequency.value = 440 * 2 ** ((m - 69) / 12) * k; q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(a, t + .008); q.gain.exponentialRampToValueAtTime(.0001, t + 1.6 / Math.sqrt(k)); o.connect(q).connect(ac.destination); o.start(t); o.stop(t + 1.7); });
const agenda = () => { while (base + notas[idx][0] * PULSO < ac.currentTime + .6) { const [t, m, v] = notas[idx]; suena(Math.max(ac.currentTime, base + t * PULSO), m, v); if (++idx >= notas.length) { idx = 0; base += 72 * PULSO; } } };
function musica(si) {
  try {
    if (si && !ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); base = ac.currentTime + .8; }
    if (!ac) return;
    clearInterval(tic); sonando = si;
    if (si) { ac.resume(); tic = setInterval(agenda, 200); } else ac.suspend();
    $('#musica').textContent = si ? 'Quitar música' : 'Poner música'; $('#musica').setAttribute('aria-pressed', si);
  } catch {}
}
$('#musica').onclick = () => musica(!sonando);
document.addEventListener('visibilitychange', () => { if (ac && sonando) document.hidden ? ac.suspend() : ac.resume(); });

// ---------- abrir el regalo ----------
const principal = $('main'); principal.inert = true; document.body.classList.add('quieto');
$('#abrir').onclick = () => {
  $('#regalo').classList.add('abierto'); principal.inert = false; document.body.classList.remove('quieto'); musica(true);
  setTimeout(() => $('#regalo').remove(), calma ? 0 : 1200);
};
pintaCasa();
}
