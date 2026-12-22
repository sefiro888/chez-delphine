(function () {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const L = TX.l, C = CD.config, raiz = document.documentElement.dataset.raiz;
  let estado = CD.estadoInicial;

  /* ---------- La mano que sirve ---------- */
  // corte: el brazo sale por el borde inferior de la foto; el resto puede flotar
  const CORTE = ['tomates', 'mousse', 'tartare', 'landaise', 'brochette', 'poulet', 'gambas', 'asado', 'basquaise', 'endivias'];
  // Un plato puede traer foto propia (subida desde el panel) o una de las nuestras
  const propia = it => typeof it.foto !== 'string' ? '' : /^data:image\/jpeg;base64,/.test(it.foto) ? it.foto : /^[a-f0-9]{40}\.jpg$/.test(it.foto) ? raiz + 'datos/fotos/' + it.foto : '';
  const seVe = it => !it.agotado && !!(propia(it) || CD.platos[it.id]?.mano || CD.platos[it.id]?.foto);
  const clave = it => it.id || it.fr || it.es || '';

  /* ---------- Horario ---------- */
  function ahora() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: C.zona, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    const f = CD.hoy(); return { f, d: new Date(f + 'T12:00:00Z').getUTCDay(), h: p.hour + ':' + p.minute };
  }
  const suma = (iso, n) => { const x = new Date(iso + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const diaDe = iso => new Date(iso + 'T12:00:00Z').getUTCDay();
  function avisoActivo() { const a = estado.aviso || {}; return !!a.cerrado && (!a.vuelta || CD.hoy() < a.vuelta); }
  const cerradoEl = f => { const a = estado.aviso || {}; return !C.horario[diaDe(f)] || (a.cerrado && (a.vuelta ? f < a.vuelta : f === CD.hoy())); };

  function pintaEstado() {
    const el = $('#estado'), n = ahora(), t = TX.estado, h = C.horario[n.d];
    $$('tr[data-dia]').forEach(r => r.classList.toggle('hoy', +r.dataset.dia === n.d));
    if (!el) return;
    el.classList.remove('si');
    if (avisoActivo() && estado.aviso.vuelta) { el.textContent = t.cerradoHasta + ' ' + CD.fechaLarga(estado.aviso.vuelta, L) + '.'; }
    else if (!cerradoEl(n.f) && n.h >= h[0] && n.h < h[1]) { el.classList.add('si'); el.textContent = t.abierto + ' ' + h[1]; }
    else for (let i = 0; i < 30; i++) {
      const f = suma(n.f, i), hh = C.horario[diaDe(f)];
      if (cerradoEl(f) || (i === 0 && n.h >= hh[0])) continue;
      const loc = { fr: 'fr-FR', es: 'es-ES', en: 'en-GB', nl: 'nl-NL' }[L];
      const dia = new Intl.DateTimeFormat(loc, { weekday: 'long', timeZone: 'UTC' }).format(new Date(f + 'T12:00:00Z'));
      el.textContent = t.abre + ' ' + (i === 0 ? t.hoyA : i === 1 ? t.mananaA : t.elA.replace('{d}', dia)) + ' ' + hh[0]; break;
    }
  }

  /* ---------- Pizarra ---------- */
  function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function pintaPizarra() {
    if (!$('.pizarra')) return;
    const p = estado.pizarra, hoy = CD.hoy(), caja = $('.pizarra'), ul = $('#pz-lineas'), pr = $('#pz-precio');
    const vale = p && (p.ejemplo || p.fecha === hoy) && (p.plato || p.entrante || p.postre);
    $('#pz-fecha').textContent = CD.fechaLarga(hoy, L).replace(/^./, c => c.toUpperCase());
    caja.querySelector('.pz-msg')?.remove(); caja.querySelector('.pz-ir')?.remove(); caja.querySelector('.pz-plato')?.remove();
    ul.textContent = '';
    const cerrado = avisoActivo() || (cerradoEl(hoy) && !p?.ejemplo && !vale);
    if (cerrado || !vale) {
      pr.hidden = true;
      let m = TX.pz.vacia;
      if (cerrado) { m = TX.pz.cerrado; let v = estado.aviso?.cerrado && estado.aviso.vuelta; if (!v) for (let i = 1; i < 30; i++) if (!cerradoEl(suma(hoy, i))) { v = suma(hoy, i); break; } if (v) m += ' ' + TX.pz.vuelve + ' ' + CD.fechaLarga(v, L) + '.'; }
      ul.before(el('p', 'pz-msg tiza', m));
      const a = el('a', 'boton pz-ir', TX.pz.verCarta); a.href = TX.carta; caja.append(a);
      const pl = new Image(); pl.src = raiz + 'img/mano/landaise.webp'; pl.alt = CD.platos.landaise[L]; pl.className = 'pz-plato'; caja.append(pl);
    } else {
      pr.hidden = false; pr.querySelector('strong').textContent = CD.precio(p.precio, L);
      [['e', p.entrante], ['p', p.plato], ['d', p.postre]].forEach(([k, it], i) => {
        if (!it) return;
        const d = CD.platos[it.id] || {}, mia = propia(it), b = el('div', 'linea' + (it.agotado ? ' agotado' : '')), tx = el('div', 'txt');
        tx.append(el('small', '', TX.pz[k] + (it.agotado ? ', ' + TX.pz.agotado : '')), el('strong', '', CD.nombrePlato(it, L))); b.append(tx);
        if (seVe(it)) { const im = new Image(); im.alt = ''; im.className = !mia && d.mano ? 'corte' : 'foto'; im.src = mia || raiz + 'img/' + (d.mano ? 'mano/' + d.mano : d.foto) + '.webp'; b.append(im); }
        const li = el('li'); li.style.setProperty('--i', i); li.append(b); ul.append(li);
      });
    }
    caja.classList.remove('escribe'); void caja.offsetWidth; caja.classList.add('escribe');
  }

  /* ---------- Carta ---------- */
  function pintaCarta() {
    // Precio de cada plato explicado, solo si está en la carta de esta semana
    $$('[data-precio]').forEach(p => { const it = Object.values(estado.carta || {}).flat().find(i => i.id === p.dataset.precio); p.textContent = it && it.precio && !it.agotado ? p.dataset.si + ' ' + CD.precio(it.precio, L) : p.dataset.no; p.classList.toggle('hay', !!(it && !it.agotado)); });
    const caja = $('.bistro #grupos'); if (!caja) return;
    caja.innerHTML = CD.cartaHTML(estado.carta, { L, raiz, t: TX.tc, propia });
    $$('.secciones a').forEach(a => a.hidden = !$(a.getAttribute('href')));
    caja.querySelectorAll('.servido').forEach(b => b.onclick = () => abrePlato(estado.carta[b.dataset.k][b.dataset.n], b));
  }
  function abrePlato(it, b) {
    const d = $('#plato'), im = b.querySelector('.im').cloneNode(true), fr = b.querySelector('i'), precio = it.precio ? CD.precio(it.precio, L) : '';
    im.querySelector('img').alt = CD.nombrePlato(it, L); d.querySelector('.pg-f').replaceChildren(im);
    d.querySelector('h2').textContent = CD.nombrePlato(it, L); d.querySelector('i').textContent = fr ? fr.textContent : '';
    d.querySelector('p').textContent = [TX.x[it.id], b.dataset.k === 'platos' ? TX.tc.guarnicion : ''].filter(Boolean).join(' ');
    d.querySelector('b').textContent = precio;
    d.onclick = e => { if (e.target === d || e.target.closest('button')) d.close(); }; d.showModal();
  }

  /* ---------- Fiestas: se retiran solas ---------- */
  function pintaFiestas() {
    const hoy = CD.hoy(); let quedan = 0;
    $$('.menus article, .noches a').forEach(a => { a.hidden = a.dataset.fin < hoy; if (!a.hidden) quedan++; });
    $$('[data-si-fiestas]').forEach(e => e.hidden = !quedan);
    const sin = $('#sin-fiestas'); if (sin) sin.hidden = !!quedan;
  }

  /* ---------- Reserva ---------- */
  const rd = $('#r-dia'), rh = $('#r-hora'), rp = $('#r-per'), rn = $('#r-nombre'), rt = $('#r-nota');
  let personas = 2;
  function dias() {
    if (!rd) return;
    const prev = rd.value, n = ahora(); rd.textContent = '';
    for (let i = 0; i < 31 && rd.length < 16; i++) {
      const f = suma(n.f, i); if (cerradoEl(f) || (i === 0 && !horasDe(f).length)) continue;
      rd.add(new Option(CD.fechaLarga(f, L).replace(/^./, c => c.toUpperCase()), f));
    }
    if ([...rd.options].some(o => o.value === prev)) rd.value = prev;
    horas();
  }
  function horasDe(f) {
    const h = C.horario[diaDe(f)], n = ahora(), r = []; if (!h) return r;
    const fin = +h[1].slice(0, 2) * 60 + +h[1].slice(3) - 60;
    for (let m = 720; m <= fin; m += 30) { const s = String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); if (f !== n.f || s > n.h) r.push(s); }
    return r;
  }
  function horas() {
    const prev = rh.value; rh.textContent = ''; const hs = horasDe(rd.value); hs.forEach(h => rh.add(new Option(h, h)));
    rh.value = hs.includes(prev) ? prev : hs.includes('13:30') ? '13:30' : hs[0] || '';
    mensaje();
  }
  function mensaje() {
    if (!rd.value) return '';
    const fiesta = CD.fiestas.find(f => rd.value === f.dia || (rd.value > f.dia && rd.value <= f.fin));
    const nom = rn.value.trim(), nota = rt.value.trim(), h = rh.value.replace(':', 'h');
    let m = `Bonjour Delphine ! Je voudrais réserver une table pour ${personas} ${personas > 1 ? 'personnes' : 'personne'}, ${CD.fechaLarga(rd.value, 'fr')} à ${h}`;
    if (fiesta) m += `, pour le menu « ${fiesta.nombre.fr} »`;
    m += '.'; if (nom) m += `\nNom : ${nom}`; if (nota) m += `\nNote : ${nota}`; m += '\nMerci !';
    $('#burbuja').textContent = m; $('#r-enviar').href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(m)}`;
    return m;
  }
  if (rd) {
    rd.onchange = horas; rh.onchange = mensaje; rt.oninput = mensaje;
    rn.oninput = () => { $('#r-error').textContent = ''; rn.removeAttribute('aria-invalid'); mensaje(); };
    $$('.paso button').forEach(b => b.onclick = () => { personas = Math.min(20, Math.max(1, personas + +b.dataset.p)); rp.textContent = personas; mensaje(); });
    $('#form').onsubmit = e => { e.preventDefault(); $('#r-enviar').click(); };
    $('#r-enviar').onclick = e => { if (!rn.value.trim()) { e.preventDefault(); $('#r-error').textContent = TX.error; rn.setAttribute('aria-invalid', 'true'); rn.focus(); } };
  }
  let pedido = new URLSearchParams(location.search).get('dia');   // viene de la página de fiestas
  function diaPedido() {
    if (!rd || !pedido || ![...rd.options].some(o => o.value === pedido)) return;
    rd.value = pedido; horas(); if (pedido.endsWith('12-31') && horasDe(pedido).includes('20:00')) { rh.value = '20:00'; mensaje(); } pedido = null;
  }

  /* ---------- Menú en móvil ---------- */
  const ham = $('.hambre');
  const menu = x => { document.body.classList.toggle('con-menu', x); ham.setAttribute('aria-expanded', x); ham.textContent = x ? ham.dataset.cerrar : ham.dataset.abrir; };
  if (ham) ham.onclick = () => menu(!document.body.classList.contains('con-menu'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('con-menu')) { menu(false); ham.focus(); } });

  /* ---------- Platos explicados: la mano sirve al llegar ---------- */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(xs => xs.forEach(x => { if (x.isIntersecting) { x.target.classList.add('ya'); io.unobserve(x.target); } }), { threshold: .3 });
    $$('[data-sirve]').forEach(d => { d.classList.add('espera'); io.observe(d); });
  }

  // Con teclado: si el mantel siguiente tapa el enlace, volvemos a su sitio
  $$('.acto a').forEach(a => a.addEventListener('focus', () => { if (a.matches(':focus-visible')) a.closest('.acto').previousElementSibling.scrollIntoView(); }));

  /* ---------- Escuchar en francés ---------- */
  const voz = 'speechSynthesis' in window;
  $$('[data-oir]').forEach(b => { if (!voz) { if (!b.querySelector('.tiza')) b.hidden = true; return; } b.onclick = () => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(b.dataset.oir); u.lang = 'fr-FR'; u.rate = .88; const f = speechSynthesis.getVoices().find(v => v.lang.startsWith('fr')); if (f) u.voice = f; b.classList.add('suena'); u.onend = u.onerror = () => b.classList.remove('suena'); speechSynthesis.speak(u); }; });

  /* ---------- Idioma: si el navegador está en otro de los nuestros, se lo ofrecemos ---------- */
  (function () {
    const mio = (navigator.language || '').slice(0, 2), T = { es: ['Esta web también está en español.', 'Ver en español', 'Cerrar'], fr: ['Ce site existe aussi en français.', 'Voir en français', 'Fermer'], en: ['This site is also in English.', 'View in English', 'Close'], nl: ['Deze site is er ook in het Nederlands.', 'Bekijk in het Nederlands', 'Sluiten'] }[mio];
    const lee = () => { try { return sessionStorage.getItem('idioma'); } catch { return null; } }, fija = v => { try { sessionStorage.setItem('idioma', v); } catch { /* nada */ } };
    $$('.idiomas a').forEach(a => a.addEventListener('click', () => fija(a.lang)));
    const link = $(`.idiomas a[lang="${mio}"]`); if (!T || mio === L || !link || lee() || self !== top) return;
    const c = el('div', 'otro-idioma'), a = el('a', 'boton', T[1]), b = el('button', '', '×'); c.lang = mio; a.href = link.href; b.type = 'button'; b.setAttribute('aria-label', T[2]);
    a.onclick = () => fija(mio); b.onclick = () => { fija(L); c.remove(); }; c.append(el('span', '', T[0]), a, b); document.body.append(c);
  })();

  /* ---------- Fotos en grande ---------- */
  const visor = $('#visor'), fotos = $$('[data-foto]'); let vi = 0;
  if (visor) {
    const pon = n => { vi = (n + fotos.length) % fotos.length; const i = fotos[vi].querySelector('img'), g = visor.querySelector('img'); g.src = i.dataset.g; g.alt = i.alt; visor.querySelector('p').textContent = i.alt; };
    fotos.forEach((b, n) => b.onclick = () => { pon(n); visor.showModal(); });
    visor.onclick = e => { const d = e.target.dataset.v; if (d === '0' || e.target === visor) visor.close(); else if (d) pon(vi + +d); };
    visor.onkeydown = e => { if (e.key === 'ArrowRight') pon(vi + 1); if (e.key === 'ArrowLeft') pon(vi - 1); };
  }
  $('[data-imprimir]')?.addEventListener('click', () => print());
  $('[data-mapa]')?.addEventListener('click', e => { const f = el('iframe'); f.src = e.target.dataset.mapa; f.title = e.target.textContent; $('#mapa').replaceChildren(f); });

  /* ---------- Vídeos ---------- */
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('.vid').forEach(f => {
    const v = f.querySelector('video'), b = f.querySelector('button'); let manual = false;
    const pinta = () => { b.classList.toggle('on', !v.paused); b.setAttribute('aria-label', v.paused ? b.dataset.play : b.dataset.pausa); };
    v.onplay = v.onpause = pinta;
    b.onclick = () => { manual = true; v.paused ? v.play() : v.pause(); };
    if (!quieto) new IntersectionObserver(([x]) => { if (!manual) x.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .35 }).observe(f);
  });

  /* ---------- Datos: servidor si lo hay; si no, demostración local ---------- */
  function pinta() { pintaEstado(); pintaPizarra(); pintaCarta(); pintaFiestas(); dias(); diaPedido(); CD.vivo = { estado, propia, seVe, avisoActivo, cerradoEl, suma, ahora }; dispatchEvent(new Event('cd')); }
  const local = () => { try { return JSON.parse(localStorage.getItem(CD.CLAVE)); } catch { return null; } };
  let firma = '', servidor = false;
  function aplica(e) { const f = JSON.stringify(e); if (f === firma) return; firma = f; estado = { ...CD.estadoInicial, ...e }; pinta(); }
  async function carga() {
    if (location.protocol.startsWith('http')) try {
      const r = await fetch(raiz + 'api/estado.php', { cache: 'no-store' });
      if (r.ok && (r.headers.get('content-type') || '').includes('json')) { servidor = true; const d = await r.json(); return aplica(d.version ? d : { ...CD.estadoInicial, pizarra: null }); }
    } catch { /* sin servidor */ }
    if (servidor) return;          // fallo puntual: se mantiene lo último
    aplica(local() || CD.estadoInicial);
  }
  addEventListener('storage', e => { if (!servidor && e.key === CD.CLAVE) aplica(local() || CD.estadoInicial); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) carga(); });
  setInterval(pintaEstado, 60000); setInterval(() => { if (servidor && !document.hidden) carga(); }, 120000);
  carga();
})();
