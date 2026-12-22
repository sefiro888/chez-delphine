(function () {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const TXT = {
    fr: { titulo: 'L’ardoise de Delphine', ayuda: 'Mode d’emploi', ponFoto: 'Ajouter une photo', cambiaFoto: 'Changer la photo', quitaFoto: 'Enlever ma photo', malFoto: 'Cette photo ne s’ouvre pas. Essayez-en une autre.', lleno: 'Trop de photos dans cette démonstration. Enlevez-en une.', olvidar: 'Oublier', tabHoy: 'Aujourd’hui', tabCarta: 'La carte', tabAviso: 'Fermeture', fecha: 'Jour', precio: 'Prix du menu (€)', entrante: 'Entrée', plato: 'Plat', postre: 'Dessert', elegir: 'Choisir', agotado: 'Épuisé', pegarT: 'Coller un message déjà écrit', pegarP: 'Collez le texte de Facebook ou WhatsApp : les plats se placent tout seuls.', leer: 'Remplir l’ardoise', leido: 'C’est rempli. Vérifiez puis publiez.', noLeido: 'Aucun plat trouvé. Écrivez une ligne par plat : « Plat : poulet rôti ».', borrar: 'Effacer l’ardoise', cartaP: 'Changez les prix, cochez ce qui est épuisé, ajoutez ou retirez des plats.', entrantes: 'Entrées', sugerencias: 'Suggestions', platos: 'À la carte', postres: 'Desserts', anadir: 'Ajouter un plat', cerrado: 'Le restaurant est fermé', vuelta: 'De retour le', avisoP: 'Le site affiche « fermé » et refuse les réservations avant cette date. Sans date, la fermeture vaut pour aujourd’hui seulement une fois que vous la décochez.', imagen: 'Image Facebook', publicar: 'Publier', otroP: 'Le français suffit. Sans traduction, le site montre le nom français.', usar: 'Utiliser ce plat', cancelar: 'Annuler', cerrar: 'Fermer', compartir: 'Partager', bajar: 'Télécharger', imgP: 'Prête pour Facebook, Instagram et WhatsApp.', buscar: 'Chercher un plat', nuevo: 'Écrire un autre plat', demo: 'Démonstration : ce que vous publiez reste dans ce navigateur.', ok: 'Publié. C’est déjà sur le site.', vacio: 'Choisissez au moins un plat avant de publier.', mprecio: 'Indiquez le prix du menu, par exemple 16.', cprecio: 'Il manque le prix de : ', pin: 'PIN incorrect. Essayez encore.', espera: 'Trop d’essais. Attendez 15 minutes.', sin_pin: 'Le PIN n’est pas encore configuré sur le serveur.', red: 'Pas publié : vérifiez la connexion et réessayez.', quitar: 'Retirer', otra: 'Español', menu: 'Menu du jour', incl: 'entrée, plat et dessert' },
    es: { titulo: 'La pizarra de Delphine', ayuda: 'Cómo funciona', ponFoto: 'Añadir una foto', cambiaFoto: 'Cambiar la foto', quitaFoto: 'Quitar mi foto', malFoto: 'Esa foto no se puede abrir. Prueba con otra.', lleno: 'Demasiadas fotos en esta demostración. Quita alguna.', olvidar: 'Olvidar', tabHoy: 'Hoy', tabCarta: 'La carta', tabAviso: 'Cierre', fecha: 'Día', precio: 'Precio del menú (€)', entrante: 'Entrante', plato: 'Plato', postre: 'Postre', elegir: 'Elegir', agotado: 'Agotado', pegarT: 'Pegar un mensaje ya escrito', pegarP: 'Pega el texto de Facebook o WhatsApp: los platos se colocan solos.', leer: 'Rellenar la pizarra', leido: 'Rellenado. Revísalo y publica.', noLeido: 'No encuentro ningún plato. Escribe uno por línea: «Plat : poulet rôti».', borrar: 'Borrar la pizarra', cartaP: 'Cambia precios, marca lo agotado, añade o quita platos.', entrantes: 'Entrantes', sugerencias: 'Sugerencias', platos: 'A la carta', postres: 'Postres', anadir: 'Añadir un plato', cerrado: 'El restaurante está cerrado', vuelta: 'Volvemos el', avisoP: 'La web muestra «cerrado» y no deja reservar antes de esa fecha. Sin fecha, sigue cerrada hasta que lo desmarques.', imagen: 'Imagen Facebook', publicar: 'Publicar', otroP: 'Basta con el francés. Sin traducción, la web muestra el nombre francés.', usar: 'Usar este plato', cancelar: 'Cancelar', cerrar: 'Cerrar', compartir: 'Compartir', bajar: 'Descargar', imgP: 'Lista para Facebook, Instagram y WhatsApp.', buscar: 'Buscar un plato', nuevo: 'Escribir otro plato', demo: 'Demostración: lo que publiques se queda en este navegador.', ok: 'Publicado. Ya está en la web.', vacio: 'Elige al menos un plato antes de publicar.', mprecio: 'Pon el precio del menú, por ejemplo 16.', cprecio: 'Falta el precio de: ', pin: 'PIN incorrecto. Prueba otra vez.', espera: 'Demasiados intentos. Espera 15 minutos.', sin_pin: 'El PIN aún no está configurado en el servidor.', red: 'No se ha publicado: revisa la conexión y prueba otra vez.', quitar: 'Quitar', otra: 'Français', menu: 'Menú del día', incl: 'entrante, plato y postre' }
  };
  TXT.fr.avisoP = 'Le site affiche « fermé » et refuse les réservations avant cette date. Sans date, il reste fermé jusqu’à ce que vous décochiez.';
  let l = new URLSearchParams(location.search).get('idioma') || 'fr'; if (!TXT[l]) l = 'fr';
  const t = k => TXT[l][k];
  const TIPO = { entrante: 'e', plato: 'p', postre: 'd', entrantes: 'e', sugerencias: 'p', platos: 'p', postres: 'd' };
  let servidor = false, E = structuredClone(CD.estadoInicial);
  const num = v => parseFloat(String(v).replace(',', '.').replace(/[^\d.]/g, ''));
  const muestra = n => n ? String(n).replace('.', ',') : '';
  function el(tag, p = {}, ...h) { const e = Object.assign(document.createElement(tag), p); e.append(...h); return e; }
  // Foto propia del plato: recién hecha (data:) o ya guardada en el servidor
  const propia = it => typeof it?.foto !== 'string' ? '' : it.foto.startsWith('data:') ? it.foto : '../datos/fotos/' + it.foto;
  function foto(it) { if (typeof it === 'string') it = { id: it }; if (propia(it)) return el('img', { src: propia(it), alt: '', className: 'r' }); const id = it.id, d = CD.platos[id]; if (!d || !(d.mano || d.foto)) return ''; return el('img', { src: '../img/' + (d.mano ? 'mano/' + d.mano : d.foto) + '.webp', alt: '', className: d.mano ? '' : 'r' }); }
  function msg(txt, clase = '') { $('#msg').textContent = txt; $('#msg').className = clase; }

  function textos() {
    document.documentElement.lang = l; document.title = t('titulo');
    $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
    $('#idioma').textContent = t('otra'); $('#buscar').placeholder = t('buscar'); $('#buscar').setAttribute('aria-label', t('buscar'));
    $('#modo').textContent = t('demo'); $('#modo').hidden = servidor; $('#ayuda').textContent = t('ayuda'); $('#ayuda').href = 'guia.html?idioma=' + l;
  }
  function pinta() {
    textos();
    const p = E.pizarra; $('#fecha').value = p.fecha; $('#precio').value = muestra(p.precio);
    $('#cursos').replaceChildren(...['entrante', 'plato', 'postre'].map(k => {
      const it = p[k], b = el('button', { type: 'button', className: 'elige' + (it ? '' : ' vacio') });
      if (it) b.append(foto(it), CD.nombrePlato(it, l)); else b.append(t('elegir'));
      b.setAttribute('aria-label', t(k) + ': ' + (it ? CD.nombrePlato(it, l) : t('elegir')));
      b.onclick = () => abrir(t(k), TIPO[k], n => { p[k] = n; pinta(); }, !!it && (() => { p[k] = null; pinta(); }));
      const c = el('div', { className: 'curso' }, el('h2', { textContent: t(k) }), b);
      if (it) { const x = el('input', { type: 'checkbox', checked: !!it.agotado }); x.onchange = () => { it.agotado = x.checked; }; c.append(el('div', { className: 'bajo' }, el('label', { className: 'agota' }, x, t('agotado')), botonFoto(it))); }
      return c;
    }));
    $('#listas').replaceChildren(...['entrantes', 'sugerencias', 'platos', 'postres'].map(k => {
      const arr = E.carta[k], sec = el('div', { className: 'lista' }, el('h2', { textContent: t(k) }));
      if (arr.length) sec.append(el('div', { className: 'item cabeza' }, el('span'), el('span', { textContent: '€' }), el('span', { textContent: t('agotado') }), el('span')));
      arr.forEach((it, i) => {
        const n = CD.nombrePlato(it, l), pr = el('input', { value: muestra(it.precio), inputMode: 'decimal' }); pr.setAttribute('aria-label', t('precio') + ' ' + n);
        pr.oninput = () => it.precio = num(pr.value) || 0;
        const x = el('input', { type: 'checkbox', checked: !!it.agotado, title: t('agotado') }); x.setAttribute('aria-label', t('agotado') + ' ' + n);
        const q = el('button', { type: 'button', className: 'q', textContent: '×', title: t('quitar') }); q.setAttribute('aria-label', t('quitar') + ' ' + n);
        const f = el('div', { className: 'item' + (it.agotado ? ' no' : '') }, el('span', {}, n, botonFoto(it)), pr, x, q);
        x.onchange = () => { it.agotado = x.checked; f.classList.toggle('no', x.checked); }; q.onclick = () => { arr.splice(i, 1); pinta(); };
        sec.append(f);
      });
      const a = el('button', { type: 'button', className: 'texto', textContent: t('anadir') });
      a.onclick = () => abrir(t(k), TIPO[k], n => { arr.push({ ...n, precio: (n.id && CD.platos[n.id].precio) || 0 }); pinta(); });
      sec.append(a); return sec;
    }));
    $('#cerrado').checked = E.aviso.cerrado; $('#vuelta').value = E.aviso.vuelta || '';
  }

  /* Fotos: se reducen en el móvil antes de subirlas */
  async function reduce(f) {
    const u = URL.createObjectURL(f);
    try { const i = new Image(); i.src = u; await i.decode(); const k = Math.min(1, 900 / Math.max(i.naturalWidth, i.naturalHeight)), c = el('canvas', { width: Math.round(i.naturalWidth * k), height: Math.round(i.naturalHeight * k) }); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .8); }
    finally { URL.revokeObjectURL(u); }
  }
  const mismo = (a, b) => a.id ? a.id === b.id : !b.id && (a.fr || a.es) === (b.fr || b.es);
  function botonFoto(it) {
    const i = el('input', { type: 'file', accept: 'image/*' }), b = el('label', { className: 'pfoto' }, t(propia(it) ? 'cambiaFoto' : 'ponFoto'), i);
    i.setAttribute('aria-label', t('ponFoto') + ': ' + CD.nombrePlato(it, l));
    i.onchange = async () => { if (!i.files[0]) return; try { it.foto = await reduce(i.files[0]); E.mios.filter(m => mismo(m, it)).forEach(m => m.foto = it.foto); msg(''); pinta(); } catch { msg(t('malFoto'), 'mal'); } };
    if (!propia(it)) return b;
    const q = el('button', { type: 'button', className: 'pquita', textContent: t('quitaFoto') }); q.onclick = () => { delete it.foto; E.mios.filter(m => mismo(m, it)).forEach(m => delete m.foto); pinta(); };
    return el('span', { className: 'pfotos' }, b, q);
  }

  /* Selector de platos */
  const norm = s => s.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f’']/g, m => /['’]/.test(m) ? ' ' : '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  function abrir(titulo, tipo, listo, quitar) {
    const d = $('#dlg'); $('#dlg-t').textContent = titulo; $('#buscar').value = ''; $('#otro').hidden = true; $$('#otro input').forEach(i => i.value = '');
    const lista = () => {
      const q = norm($('#buscar').value);
      const bs = Object.entries(CD.platos).filter(([, p]) => p.tipo === tipo && (!q || norm(p.fr + ' ' + p.es).includes(q))).map(([id, p]) => {
        const b = el('button', { type: 'button' }, foto(id), p[l]); b.onclick = () => { d.close(); listo({ id }); }; return b;
      });
      E.mios.filter(m => m.tipo === tipo && (!q || norm((m.fr || '') + ' ' + (m.es || '')).includes(q))).forEach(m => {
        const b = el('button', { type: 'button' }, foto(m), CD.nombrePlato(m, l)); b.onclick = () => { d.close(); const { tipo: _, ...c } = m; listo({ ...c }); };
        const o = el('button', { type: 'button', className: 'olvida', textContent: t('olvidar') }); o.setAttribute('aria-label', t('olvidar') + ' ' + CD.nombrePlato(m, l)); o.onclick = () => { E.mios.splice(E.mios.indexOf(m), 1); lista(); };
        bs.unshift(el('div', { className: 'mio' }, b, o));
      });
      const n = el('button', { type: 'button', className: 'nuevo', textContent: t('nuevo') }); n.onclick = () => { $('#otro').hidden = false; const f = $('#otro [data-l=' + l + ']'); if (!bs.some(b => b.className !== 'nuevo')) f.value = $('#buscar').value; $('#otro').scrollIntoView({ block: 'nearest' }); f.focus(); };
      if (quitar) { const r = el('button', { type: 'button', className: 'nuevo', textContent: t('quitar') }); r.onclick = () => { d.close(); quitar(); }; bs.push(r); }
      $('#chips').replaceChildren(...bs, n);
    };
    $('#buscar').oninput = lista; lista();
    $('#usar').onclick = () => { const r = {}; $$('#otro input').forEach(i => { if (i.value.trim()) r[i.dataset.l] = i.value.trim(); }); if (!r.fr && !r.es) { $('#otro input').focus(); return; } d.close(); const v = E.mios.findIndex(m => mismo(m, r)); if (v >= 0) { if (E.mios[v].foto) r.foto = E.mios[v].foto; E.mios.splice(v, 1); } E.mios.push({ ...r, tipo }); if (E.mios.length > 60) E.mios.shift(); listo(r); };
    d.showModal();
  }

  /* Leer un mensaje pegado */
  const PAL = { entrante: /^(entrees?|entrantes?|primero|starters?)\b/, plato: /^(plats?( du jour)?|platos?|segundo|principal|main)\b/, postre: /^(desserts?|postres?)\b/ };
  const VACIAS = new Set('de du la le les au aux et a con y en sauce'.split(' '));
  function reconoce(txt, tipo) {
    const w = norm(txt).split(' ').filter(x => x && !VACIAS.has(x)); let mejor = null, nota = 0;
    for (const [id, p] of Object.entries(CD.platos)) {
      if (tipo && p.tipo !== tipo) continue;
      for (const nom of [p.fr, p.es]) {
        const k = norm(nom).split(' ').filter(x => !VACIAS.has(x)), raiz = x => x.replace(/s$/, '');
        const s = k.filter(x => w.some(y => raiz(y) === raiz(x))).length / Math.max(k.length, w.length);
        if (s > nota) { nota = s; mejor = id; }
      }
    }
    return nota >= .6 ? mejor : null;
  }
  function leer(txt) {
    const r = {}; let pend = null;
    for (const bruta of txt.split(/\n+/)) {
      const pm = bruta.match(/(\d{1,3}(?:[.,]\d{1,2})?)\s*(?:€|eur)/i); if (pm) r.precio = num(pm[1]);
      const linea = bruta.replace(/(\d{1,3}(?:[.,]\d{1,2})?)\s*(?:€|euros?)/i, '').replace(/^[\s•\-*–—]+|[\s\-–—]+$/g, ''); if (!linea) continue;
      const n = norm(linea), k = Object.keys(PAL).find(x => PAL[x].test(n));
      const resto = k && /[:：]|\s[-–—]\s/.test(linea) ? linea.replace(/^.*?(?:[:：]|\s[-–—]\s)\s*/, '').trim() : k ? '' : linea;
      if (k && !resto) { pend = k; continue; }
      const c = k || pend;
      if (c) { if (!r[c]) { const id = reconoce(resto, TIPO[c]); r[c] = id ? { id } : { fr: resto[0].toUpperCase() + resto.slice(1, 90) }; } pend = null; }
      else { const id = reconoce(resto); if (id) { const c2 = { e: 'entrante', p: 'plato', d: 'postre' }[CD.platos[id].tipo]; r[c2] ??= { id }; } }
    }
    return r;
  }
  CD._leer = leer;
  $('#leer').onclick = () => { const r = leer($('#pegar').value), hay = r.entrante || r.plato || r.postre; msg(''); if (hay) { Object.assign(E.pizarra, { entrante: null, plato: null, postre: null }, r); pinta(); } $('#leido').textContent = t(hay ? 'leido' : 'noLeido'); };

  /* Imagen para redes: la misma pizarra, lista para publicar */
  const carga = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  // Abierto con doble clic (file://) el navegador bloquea exportar el lienzo: se usan copias incrustadas
  async function fuente(m) {
    if (location.protocol !== 'file:') return '../img/mano/' + m + '.webp';
    if (!CD.manos) await new Promise(r => { const s = el('script', { src: 'manos.js' }); s.onload = s.onerror = r; document.head.append(s); });
    return CD.manos?.[m] || '';
  }
  async function dibuja() {
    await Promise.all(['40px "Playwrite FR"', '800 90px Sansita', '500 30px "Alegreya Sans"'].map(f => document.fonts.load(f)));
    const c = $('#lienzo'), x = c.getContext('2d'), p = E.pizarra, W = 1080, H = 1350, q = 90;
    x.fillStyle = '#223dae'; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.08)';
    for (let i = 0; i < W; i += q * 2) x.fillRect(i, 0, q, H); for (let j = 0; j < H; j += q * 2) x.fillRect(0, j, W, q);
    x.fillStyle = '#c08a55'; x.fillRect(70, 60, 940, 860); x.fillStyle = '#1d2422'; x.fillRect(100, 90, 880, 800);
    x.fillStyle = '#fff'; x.font = '800 84px Sansita'; x.fillText('Menu du jour', 150, 200);
    x.fillStyle = '#fcb009'; x.font = '34px "Playwrite FR"'; x.fillText(CD.fechaLarga(p.fecha, 'fr'), 150, 275);
    let y = 350;
    for (const [k, n] of [['entrante', 'Entrée'], ['plato', 'Plat'], ['postre', 'Dessert']]) {
      if (!p[k]) continue;
      x.fillStyle = '#c3cbc6'; x.font = '500 32px "Alegreya Sans"'; x.fillText(n, 150, y);
      x.fillStyle = '#fff'; let s = 46; const nom = CD.nombrePlato(p[k], 'fr'); do { x.font = s + 'px "Playwrite FR"'; s -= 2; } while (x.measureText(nom).width > 780 && s > 20);
      x.fillText(nom, 150, y + 70); y += 146;
    }
    x.fillStyle = '#fcb009'; x.font = '800 104px Sansita'; const pr = CD.precio(p.precio, 'fr'); x.fillText(pr, 150, 860);
    const suya = [p.plato, p.entrante, p.postre].find(i => i && propia(i)), mf = suya && await carga(propia(suya));
    const conFoto = !mf && [p.plato, p.entrante, p.postre].find(i => i && CD.platos[i.id]?.mano), im = conFoto && await carga(await fuente(CD.platos[conFoto.id].mano));
    if (im) { const w = 760, h = w * im.height / im.width; x.save(); x.shadowColor = 'rgba(5,10,45,.5)'; x.shadowBlur = 40; x.shadowOffsetY = 24; const alto = CD.platos[conFoto.id].mano === 'boulettes'; x.drawImage(im, 0, H - h - (alto ? 40 : 0), w, h); x.restore(); }
    if (mf) { const w = 500, h = 320, k = Math.max(w / mf.width, h / mf.height), sw = w / k, sh = h / k; x.save(); x.translate(90, 965); x.rotate(-.04); x.shadowColor = 'rgba(5,10,45,.5)'; x.shadowBlur = 40; x.shadowOffsetY = 20; x.fillStyle = '#fff'; x.fillRect(-18, -18, w + 36, h + 36); x.shadowColor = 'transparent'; x.drawImage(mf, (mf.width - sw) / 2, (mf.height - sh) / 2, sw, sh, 0, 0, w, h); x.restore(); }
    x.textAlign = 'right'; x.fillStyle = '#fff'; x.font = '800 46px Sansita'; x.fillText('Chez Delphine', 1030, 1000); x.font = '500 30px "Alegreya Sans"'; x.fillText('Edificio Simón', 1030, 1044); x.fillText('Los Cristianos', 1030, 1080); x.textAlign = 'left';
  }
  const blob = () => new Promise(r => $('#lienzo').toBlob(r, 'image/jpeg', .92));
  $('#imagen').onclick = async () => { if (!valida()) return; await dibuja(); $('#compartir').hidden = !navigator.canShare; $('#dimg').showModal(); };
  $('#bajar').onclick = async () => { const a = el('a', { href: URL.createObjectURL(await blob()), download: 'ardoise-' + E.pizarra.fecha + '.jpg' }); a.click(); };
  $('#compartir').onclick = async () => { const f = new File([await blob()], 'ardoise.jpg', { type: 'image/jpeg' }); try { await navigator.share({ files: [f] }); } catch { /* cancelado */ } };

  /* Publicar */
  const hay = () => E.pizarra.entrante || E.pizarra.plato || E.pizarra.postre;
  function valida() { if (!hay()) { msg(t('vacio'), 'mal'); return false; } if (!E.pizarra.precio) { msg(t('mprecio'), 'mal'); return false; } return true; }
  function limpio() { const s = structuredClone(E); delete s.pizarra.ejemplo; if (!hay()) s.pizarra = null; s.version = 1; return s; }
  $('#publicar').onclick = async () => {
    msg('');
    if (hay() && !valida()) return;
    if (!hay() && !$('#p-hoy').hidden && !borrada) { msg(t('vacio'), 'mal'); return; }
    const falta = Object.values(E.carta).flat().find(i => !i.precio); if (falta) { msg(t('cprecio') + CD.nombrePlato(falta, l) + '.', 'mal'); return; }
    if (!servidor) { try { localStorage.setItem(CD.CLAVE, JSON.stringify(limpio())); } catch { return msg(t('lleno'), 'mal'); } return msg(t('ok'), 'bien'); }
    let pin = sessionStorage.getItem('pin');
    if (!pin) { $('#pin').value = ''; $('#dpin').returnValue = ''; $('#dpin').showModal(); await new Promise(r => $('#dpin').addEventListener('close', r, { once: true })); if ($('#dpin').returnValue !== 'ok') return; pin = $('#pin').value; }
    try {
      const r = await fetch('../api/estado.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pin, estado: limpio() }) }), d = await r.json();
      if (r.ok) { sessionStorage.setItem('pin', pin); if (d.estado) { E.mios = d.estado.mios || []; E.carta = d.estado.carta; if (d.estado.pizarra) E.pizarra = d.estado.pizarra; pinta(); } msg(t('ok'), 'bien'); } else { if (d.error === 'pin') sessionStorage.removeItem('pin'); msg(TXT[l][d.error] || t('red'), 'mal'); }
    } catch { msg(t('red'), 'mal'); }
  };
  let borrada = false;
  $('#borrar').onclick = () => { Object.assign(E.pizarra, { entrante: null, plato: null, postre: null }); borrada = true; pinta(); };
  $('#fecha').onchange = e => E.pizarra.fecha = e.target.value || CD.hoy();
  $('#precio').oninput = e => E.pizarra.precio = num(e.target.value) || 0;
  $('#cerrado').onchange = e => E.aviso.cerrado = e.target.checked; $('#vuelta').onchange = e => E.aviso.vuelta = e.target.value;
  $('#idioma').onclick = () => { l = l === 'fr' ? 'es' : 'fr'; msg(''); pinta(); };
  const tab = k => { $$('[data-tab]').forEach(b => { b.setAttribute('aria-selected', b.dataset.tab === k); $('#p-' + b.dataset.tab).hidden = b.dataset.tab !== k; }); msg(''); };
  $$('[data-tab]').forEach(b => b.onclick = () => tab(b.dataset.tab));
  $$('dialog').forEach(d => d.onclick = e => { if (e.target === d) d.close(); });

  (async function () {
    let d = null;
    if (location.protocol.startsWith('http')) try { const r = await fetch('../api/estado.php', { cache: 'no-store' }); if (r.ok && (r.headers.get('content-type') || '').includes('json')) { servidor = true; d = await r.json(); } } catch { /* sin servidor */ }
    if (!servidor) try { d = JSON.parse(localStorage.getItem(CD.CLAVE)); } catch { /* nada */ }
    if (d && d.version) E = { ...E, ...d };
    if (!Array.isArray(E.mios)) E.mios = [];
    const hoy = CD.hoy(), vieja = !E.pizarra || E.pizarra.ejemplo || E.pizarra.fecha < hoy;
    E.pizarra = vieja ? { fecha: hoy, precio: E.pizarra?.precio || 16, entrante: null, plato: null, postre: null } : { entrante: null, plato: null, postre: null, ...E.pizarra };
    tab('hoy'); pinta();
  })();
})();
