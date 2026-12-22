/* Datos compartidos por la web, el panel y el generador.
   Los platos y precios salen de las cartas que Delphine publica en Facebook e Instagram
   (la vigente: publicación del 21/12/2026). */
(function (g) {
  const CD = {};

  CD.config = {
    // OJO: la web anterior y Google dan el +34; Facebook, Instagram y Tripadvisor dan el +33.
    // En su publicación del 21/12/2026 Delphine pide reservar por WhatsApp en el +33.
    whatsapp: '33785815331',
    whatsappTexto: '+33 7 85 81 53 31',
    telefono: '+34639367863',
    telefonoTexto: '+34 639 36 78 63',
    mapa: 'https://www.google.com/maps?cid=11145551283088319264',
    resena: 'https://search.google.com/local/writereview?placeid=ChIJCfx2dUaZagwRIONgHtfzrJo',
    facebook: 'https://www.facebook.com/profile.php?id=61551087880415',
    instagram: 'https://www.instagram.com/chez_delphine_los_cristianos/',
    tripadvisor: 'https://www.tripadvisor.es/Restaurant_Review-g659661-d26753963-Reviews-Chez_Delphine-Los_Cristianos_Arona_Tenerife_Canary_Islands.html',
    zona: 'Atlantic/Canary',
    // 0 = domingo. Horario de su ficha de Google y de la web anterior.
    horario: { 0: null, 1: null, 2: ['09:00', '18:00'], 3: ['09:00', '18:00'], 4: ['10:00', '21:30'], 5: ['10:00', '21:30'], 6: ['09:00', '21:30'] }
  };

  // tipo: e = entrante, p = plato, d = postre. mano = recorte; foto = fotografía normal.
  CD.platos = {
    tomates:      { tipo: 'e', precio: 5,    mano: 'tomates', fr: 'Tomates mozzarella', es: 'Tomate con mozzarella', en: 'Tomato and mozzarella', nl: 'Tomaat met mozzarella' },
    mimosa:       { tipo: 'e', precio: 5,    foto: 'mimosa', fr: 'Œuf mimosa', es: 'Huevos mimosa', en: 'Egg mimosa', nl: 'Ei mimosa' },
    pate:         { tipo: 'e', precio: 5,    fr: 'Pâté et jambon', es: 'Paté y jamón', en: 'Pâté and ham', nl: 'Paté en ham' },
    charcuterie:  { tipo: 'e', precio: 5,    fr: 'Assiette de charcuterie', es: 'Tabla de embutidos', en: 'Cured meat plate', nl: 'Bordje charcuterie' },
    melon:        { tipo: 'e', precio: 5,    fr: 'Melon et jambon de pays', es: 'Melón con jamón curado', en: 'Melon and cured ham', nl: 'Meloen met rauwe ham' },
    boulettes:    { tipo: 'p', precio: 13.5, mano: 'boulettes', fr: 'Boulettes sauce tomate', es: 'Albóndigas en salsa de tomate', en: 'Meatballs in tomato sauce', nl: 'Balletjes in tomatensaus' },
    bourguignon:  { tipo: 'p', precio: 15.5, fr: 'Bœuf bourguignon', es: 'Ternera a la borgoñona', en: 'Beef bourguignon', nl: 'Boeuf bourguignon' },
    landaise:     { tipo: 'p', precio: 16.5, mano: 'landaise', fr: 'Salade landaise', es: 'Ensalada landesa', en: 'Landaise salad', nl: 'Salade landaise' },
    hamburger:    { tipo: 'p', precio: 12.5, fr: 'Hamburger', es: 'Hamburguesa', en: 'Hamburger', nl: 'Hamburger' },
    camembert:    { tipo: 'p', precio: 12.5, foto: 'camembert', fr: 'Camembert rôti', es: 'Camembert al horno', en: 'Baked camembert', nl: 'Camembert uit de oven' },
    brochpoulet:  { tipo: 'p', precio: 14,   fr: 'Brochettes de poulet', es: 'Brochetas de pollo', en: 'Chicken skewers', nl: 'Kipspiesen' },
    brochette:    { tipo: 'p', precio: 16,   mano: 'brochette', fr: 'Brochettes de bœuf', es: 'Brochetas de ternera', en: 'Beef skewers', nl: 'Runderspiesen' },
    entrecote:    { tipo: 'p', precio: 18,   fr: 'Entrecôte', es: 'Entrecot', en: 'Rib-eye steak', nl: 'Entrecote' },
    tartare:      { tipo: 'p', precio: 15.5, mano: 'tartare', fr: 'Tartare de bœuf', es: 'Steak tartar', en: 'Steak tartare', nl: 'Steak tartaar' },
    parmentier:   { tipo: 'p', precio: null, foto: 'parmentier', fr: 'Hachis parmentier', es: 'Pastel de carne y puré', en: 'French cottage pie', nl: 'Hachis parmentier' },
    poulet:       { tipo: 'p', precio: null, mano: 'poulet', fr: 'Poulet rôti', es: 'Pollo asado', en: 'Roast chicken', nl: 'Gebraden kip' },
    orloff:       { tipo: 'p', precio: null, mano: 'asado', fr: 'Rôti Orloff', es: 'Asado Orloff', en: 'Orloff roast', nl: 'Orloffgebraad' },
    agneau:       { tipo: 'p', precio: 17.5, fr: 'Côtelettes d’agneau', es: 'Chuletillas de cordero', en: 'Lamb chops', nl: 'Lamskoteletten' },
    gambas:       { tipo: 'p', precio: null, mano: 'gambas', fr: 'Gambas à la plancha', es: 'Gambas a la plancha', en: 'Grilled prawns', nl: 'Gegrilde gamba’s' },
    chicons:      { tipo: 'p', precio: null, mano: 'endivias', fr: 'Chicons au gratin', es: 'Endivias gratinadas con jamón', en: 'Gratinated endives with ham', nl: 'Witloof met ham en kaassaus' },
    pouletriz:    { tipo: 'p', precio: null, mano: 'basquaise', fr: 'Poulet aux poivrons et riz', es: 'Pollo con pimientos y arroz', en: 'Chicken with peppers and rice', nl: 'Kip met paprika en rijst' },
    mousse:       { tipo: 'd', precio: 5,    mano: 'mousse', fr: 'Mousse au chocolat', es: 'Mousse de chocolate', en: 'Chocolate mousse', nl: 'Chocolademousse' },
    tiramisu:     { tipo: 'd', precio: 5,    fr: 'Tiramisu', es: 'Tiramisú', en: 'Tiramisu', nl: 'Tiramisu' },
    fromage:      { tipo: 'd', precio: 5,    fr: 'Assiette de fromage', es: 'Tabla de quesos', en: 'Cheese plate', nl: 'Kaasbordje' }
  };

  // Estado que edita Delphine desde el panel.
  // ejemplo:true hace que la pizarra de muestra valga para cualquier día (solo en la demostración).
  CD.estadoInicial = {
    version: 1,
    pizarra: {
      ejemplo: true, fecha: '2026-12-22', precio: 16,
      entrante: { id: 'tomates' }, plato: { id: 'boulettes' }, postre: { id: 'mousse' }
    },
    carta: {
      entrantes:   [{ id: 'tomates', precio: 5 }, { id: 'mimosa', precio: 5 }, { id: 'pate', precio: 5 }],
      sugerencias: [{ id: 'boulettes', precio: 13.5 }, { id: 'bourguignon', precio: 15.5 }, { id: 'landaise', precio: 16.5 }],
      platos:      [{ id: 'hamburger', precio: 12.5 }, { id: 'camembert', precio: 12.5 }, { id: 'brochpoulet', precio: 14 }, { id: 'brochette', precio: 16 }, { id: 'entrecote', precio: 18 }, { id: 'tartare', precio: 15.5 }],
      postres:     [{ id: 'mousse', precio: 5 }, { id: 'tiramisu', precio: 5 }, { id: 'fromage', precio: 5 }]
    },
    aviso: { cerrado: false, vuelta: '' }
  };

  // Las fiestas desaparecen solas al pasar la fecha "fin".
  CD.fiestas = [
    { id: 'navidad', precio: 42, fin: '2026-12-25', dia: '2026-12-24',
      nombre: { fr: 'Noël', es: 'Navidad', en: 'Christmas', nl: 'Kerstmis' },
      cuando: { fr: '24 et 25 décembre', es: '24 y 25 de diciembre', en: '24 and 25 December', nl: '24 en 25 december' },
      menu: {
        fr: ['Verrine festive aux crevettes et avocat', 'Foie gras, chutney de figues et pain toasté', 'Magret de canard, sauce aux fruits rouges, gratin dauphinois et légumes', 'Bûche façon tiramisu, spéculoos et caramel'],
        es: ['Vasito de gambas y aguacate', 'Foie gras, chutney de higos y pan tostado', 'Magret de pato con salsa de frutos rojos, gratén de patata y verduras', 'Tronco de Navidad estilo tiramisú, con speculoos y caramelo'],
        en: ['Prawn and avocado verrine', 'Foie gras, fig chutney and toast', 'Duck breast with red berry sauce, gratin dauphinois and vegetables', 'Tiramisu-style yule log with speculoos and caramel'],
        nl: ['Glaasje met garnalen en avocado', 'Foie gras, vijgenchutney en toast', 'Eendenborst met rode vruchtensaus, gratin dauphinois en groenten', 'Kerststronk in tiramisustijl met speculoos en karamel']
      } },
    { id: 'nochevieja', precio: 55, fin: '2026-12-31', dia: '2026-12-31',
      nombre: { fr: 'Réveillon du Nouvel An', es: 'Nochevieja', en: 'New Year’s Eve', nl: 'Oudejaarsavond' },
      cuando: { fr: '31 décembre', es: '31 de diciembre', en: '31 December', nl: '31 december' },
      menu: {
        fr: ['Verrine de crevettes et avocat', 'Feuilleté croustillant au foie gras et champignons, crème légère', 'Filet de bœuf, sauce aux échalotes et porto, gratin dauphinois et fagots de haricots verts', 'Dôme chocolat, cœur caramel et croustillant praliné'],
        es: ['Vasito de gambas y aguacate', 'Hojaldre crujiente de foie gras y setas con crema ligera', 'Solomillo de ternera con salsa de chalotas y oporto, gratén de patata y judías verdes', 'Cúpula de chocolate con corazón de caramelo y praliné crujiente'],
        en: ['Prawn and avocado verrine', 'Crisp puff pastry with foie gras and mushrooms, light cream', 'Beef fillet with shallot and port sauce, gratin dauphinois and green beans', 'Chocolate dome with a caramel heart and praline crunch'],
        nl: ['Glaasje met garnalen en avocado', 'Krokant bladerdeeg met foie gras en champignons, lichte room', 'Ossenhaas met sjalotten-portsaus, gratin dauphinois en sperzieboontjes', 'Chocoladekoepel met karamelhart en krokante praliné']
      } }
  ];

  CD.CLAVE = 'chezdelphine-estado';

  CD.hoy = function () {
    // Fecha local de Canarias en formato AAAA-MM-DD
    return new Intl.DateTimeFormat('en-CA', { timeZone: CD.config.zona, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  };
  CD.nombrePlato = function (item, idioma) {
    if (!item) return '';
    if (item.id && CD.platos[item.id]) return CD.platos[item.id][idioma];
    return item[idioma] || item.fr || item.es || '';
  };
  CD.precio = function (n, idioma) {
    const loc = { fr: 'fr-FR', es: 'es-ES', en: 'en-GB', nl: 'nl-NL' }[idioma];
    return new Intl.NumberFormat(loc, { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(+n) ? 0 : 2 }).format(+n);
  };
  CD.fechaLarga = function (iso, idioma) {
    const loc = { fr: 'fr-FR', es: 'es-ES', en: 'en-GB', nl: 'nl-NL' }[idioma];
    return new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z'));
  };

  // La carta. o: { L, raiz, t (textos), x (explicaciones), propia (foto subida por Delphine) }
  CD.cartaHTML = function (carta, o) {
    const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const L = o.L, propia = o.propia || (() => '');
    return ['entrantes', 'sugerencias', 'platos', 'postres'].map(k => {
      const its = carta?.[k] || []; if (!its.length) return '';
      const p0 = its[0].precio, igual = its.length > 1 && p0 && its.every(i => i.precio === p0), fotos = [], lista = [];
      its.forEach((it, n) => {
        const d = CD.platos[it.id] || {}, mia = propia(it), nom = CD.nombrePlato(it, L), fr = L !== 'fr' && (d.fr || it.fr) || '';
        const src = mia || (d.mano ? o.raiz + 'img/mano/' + d.mano + '.webp' : d.foto ? o.raiz + 'img/' + d.foto + '.webp' : '');
        const orig = fr && fr.toLowerCase() !== nom.toLowerCase() ? `<i lang="fr">${e(fr)}</i>` : '';
        const pr = it.agotado ? `<b class="no">${e(o.t.agotado)}</b>` : it.precio && !igual ? `<b>${CD.precio(it.precio, L)}</b>` : '';
        const txt = `<strong>${e(nom)}</strong>${orig}`;
        if (src && !it.agotado) fotos.push(`<button type="button" class="servido" data-k="${k}" data-n="${n}"><span class="im ${!mia && d.mano ? 'corte' : 'foto'}"><img src="${e(src)}" alt=""></span><span class="tx">${txt}${pr}</span></button>`);
        else lista.push(`<li${it.agotado ? ' class="agotado"' : ''}><span>${txt}</span>${pr}</li>`);
      });
      return `<section class="tanda t-${k}" id="g-${k}"><div class="tit"><h2>${e(o.t[k])}</h2>${igual ? `<p>${o.t.todo} <b>${CD.precio(p0, L)}</b></p>` : ''}</div><div class="platos n${fotos.length}">${fotos.join('')}${lista.length ? `<ul class="lista">${lista.join('')}</ul>` : ''}</div>${k === 'platos' ? `<p class="guarni">${e(o.t.guarnicion)}</p>` : ''}</section>`;
    }).join('');
  };

  g.CD = CD;
})(globalThis);
