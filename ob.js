/* FORJA — asistente de configuración inicial (rutina, ejercicios por grupo muscular, días, descansos, hábitos y tono) */
'use strict';
window.P70 = window.P70 || {};

P70.GROUP_MUSCLES = {
  pecho: [['chest'], ['delts_f']], espalda: [['lats', 'midback'], ['biceps']], hombro: [['delts_f', 'delts_s'], []], biceps: [['biceps'], []],
  triceps: [['triceps'], []], antebrazo: [['forearms'], []], cuadriceps: [['quads'], ['glutes']], femoral: [['hamstrings'], ['glutes']],
  gluteo: [['glutes'], []], aductor: [['adductors'], []], pantorrilla: [['calves'], []], core: [['abs'], ['obliques']]
};
P70.HOME_CUES = {
  sentadilla_tempo: 'Baja en 3 s, pausa 1 s abajo, sube fuerte.', bulgara_casa: 'Pie atrás en una silla; baja en 3 s.', zancada_1y12: 'Baja, sube a medias, vuelve a bajar y sube = 1 repetición.',
  sissy: 'Sostente de algo firme; rodillas al frente, cadera extendida.', sentadilla_salto: 'Aterriza suave. En Readaptación y Descarga, sin salto.', isometrica_pared: 'Muslos paralelos al suelo, espalda plana.',
  gemelos_unilateral: 'Rango completo; pausa 2 s arriba.', plancha: 'Línea recta de cabeza a talones.', flexiones: 'Cuerpo recto, pecho cerca del suelo.',
  flexiones_tempo: 'Baja en 3 s, pausa 1 s, sube explosivo.', flexiones_pies_elevados: 'Pies en silla o cama.', flexiones_arqueras: 'Carga un brazo; el otro casi extendido.',
  fondos_banco: 'Codos hacia atrás; baja hasta ~90°.', flexiones_diamante: 'Manos juntas bajo el pecho.', pike: 'Cadera alta, cabeza hacia adelante de las manos.',
  remo_invertido: 'Solo con una mesa muy estable. Pausa 1 s arriba.', remo_toalla: 'Toalla en el marco con la puerta abierta y trabada.', superman: 'Aprieta la espalda 2 s.',
  ytw: '10 de cada letra, pulgares arriba.', lateral_iso: 'Empuja contra la pared al máximo esfuerzo.', curl_toalla: 'Pisa la toalla y jala con codos a 90°.',
  rumano_unilateral: 'Baja en 3 s con espalda neutra.', curl_femoral_toalla: 'Talones sobre toalla, cadera arriba.', nordico: 'Baja lo más lento posible y frena con las manos.',
  desplante_pausa: 'Pausa 2 s abajo.', puente_gluteo: 'Aprieta glúteos 2 s arriba.', copenhague: 'Pierna de arriba apoyada en una silla.', dead_bug: 'Lumbar pegada al suelo.',
  hollow: 'Lumbar pegada al suelo; si se despega, flexiona rodillas.', plancha_toques: 'Cadera quieta.', crunch: 'Sube sin jalar el cuello.', elevacion_piernas: 'Baja en 3 s.',
  giros_rusos: 'Gira desde el torso, no solo los brazos.', escaladores: 'Ritmo constante, cadera baja.', plancha_lateral: 'Cadera alta, cuerpo recto.'
};

P70.OB = (function () {
  var X; // contexto de la app
  var STEPS = ['Bienvenida', 'Tono', 'Rutina', 'Días', 'Ejercicios', 'Descansos y hábitos', 'Listo'];
  var DOWS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  var DOW_S = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  var DOW_ORDER = [1, 2, 3, 4, 5, 6, 0];
  var DEF_DOWS = { 1: [1], 2: [1, 4], 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5], 6: [1, 2, 3, 4, 5, 6], 7: [1, 2, 3, 4, 5, 6, 0] };

  function esc(s) { return X.esc(s); }
  function D() { return X.S.obDraft; }
  function save() { clearTimeout(save._t); save._t = setTimeout(function () { X.saveKV('obDraft'); }, 300); }
  function newDraft() {
    return { step: 0, userName: '', unit: 'kg', startDate: X.L.today(), bw: '', target: '', returning: false, tone: 'guerrero',
      source: null, preset: null, days: {}, rest: 90, autoRest: true, habits: P70.DEFAULT_HABITS.map(function (h) { return h.id; }), importText: '', importResult: null };
  }
  function exFromLib(id, sets, reps, rest) {
    var e = P70.LIB[id];
    return { libId: id, name: e.name, group: e.group, sets: sets || 3, reps: reps || (e.loadType === 'time' ? '30-45' : '10-12'), rest: rest || X.S.obDraft.rest || 90, loadType: e.loadType };
  }
  function dayCount() { return Object.keys(D().days).length; }
  function sortedDows() { return DOW_ORDER.filter(function (d) { return D().days[d]; }); }

  /* ---------- vista ---------- */
  function view() {
    var d = D(); if (!d) { X.S.obDraft = newDraft(); d = D(); }
    var h = '<div class="ob"><div class="ob-top"><div class="logo">FOR<b>JA</b></div><div class="ob-step">Paso ' + (d.step + 1) + ' de ' + STEPS.length + ' · ' + STEPS[d.step] + '</div>' +
      '<div class="ob-bar"><i style="width:' + Math.round((d.step + 1) / STEPS.length * 100) + '%"></i></div>' + (X.S.meta.reconfig ? '<button class="link" data-a="obCancel">Cancelar y volver sin cambios</button>' : '') + '</div>';
    h += [stWelcome, stTone, stSource, stDays, stExercises, stRest, stDone][d.step]();
    h += '<div class="ob-nav">' + (d.step > 0 ? '<button class="btn ghost" data-a="obBack">Atrás</button>' : '<span></span>') +
      (d.step < STEPS.length - 1 ? '<button class="btn" data-a="obNext">Siguiente</button>' : '<button class="btn" data-a="obFinish">Empezar</button>') + '</div></div>';
    return h;
  }
  function stWelcome() {
    var d = D();
    return '<h1 class="vt">' + (X.S.meta.reconfig ? 'Reconfigura tu rutina' : 'Bienvenido') + '</h1><p class="muted">Vamos a armar tu plan en unos minutos. Todo se guarda solo en este teléfono y puedes cambiarlo después.</p>' +
      '<section class="card"><label class="mini">Tu nombre (opcional)<input class="in" data-in="obF" data-f="userName" value="' + esc(d.userName) + '" placeholder="Ej. Sergio" autocomplete="given-name"></label>' +
      '<div class="set-l"><span>Unidad de peso</span><div class="seg"><button class="' + (d.unit === 'kg' ? 'on' : '') + '" data-a="obSet" data-f="unit" data-v="kg">kg</button><button class="' + (d.unit === 'lb' ? 'on' : '') + '" data-a="obSet" data-f="unit" data-v="lb">lb</button></div></div>' +
      '<label class="mini">Fecha de inicio<input class="in" type="date" data-ch="obF" data-f="startDate" value="' + esc(d.startDate) + '"' + (X.S.meta.reconfig ? ' disabled' : '') + '></label>' +
      '<div class="grid2"><label class="mini">Peso actual (kg, opcional)<input class="in" inputmode="decimal" data-in="obF" data-f="bw" value="' + esc(d.bw) + '"></label>' +
      '<label class="mini">Peso meta (kg, opcional)<input class="in" inputmode="decimal" data-in="obF" data-f="target" value="' + esc(d.target) + '"></label></div>' +
      '<div class="set-l"><span>¿Vienes de una pausa de más de un mes?</span><button class="tg' + (d.returning ? ' on' : '') + '" data-a="obToggle" data-f="returning"><i></i></button></div>' +
      '<div class="muted small">' + (d.returning ? 'Tu primer ciclo será de retorno: Readaptación → Recuperación → Hipertrofia → Consolidación.' : 'Empezarás con: Hipertrofia → Consolidación → Fuerza → Descarga.') + '</div></section>';
  }
  function stTone() {
    var d = D();
    var h = '<h1 class="vt">Tu tono</h1><p class="muted">¿Cómo quieres que te hablen las frases del día y la tarjeta para redes?</p>';
    P70.TONE_ORDER.concat(['mix']).forEach(function (k) {
      var t = k === 'mix' ? { label: 'Mezclar', emoji: '🎲', desc: 'Un poco de todos los tonos.' } : P70.TONES[k];
      var qs = k === 'mix' ? [] : P70.quotesForTone(k).slice(0, 2);
      h += '<button class="card tone' + (d.tone === k ? ' on' : '') + '" data-a="obSet" data-f="tone" data-v="' + k + '"><div class="tone-h"><span class="tone-e">' + t.emoji + '</span><div><div class="b">' + esc(t.label) + '</div><div class="muted small">' + esc(t.desc) + '</div></div><span class="ck">' + (d.tone === k ? '✓' : '') + '</span></div>' +
        qs.map(function (q) { return '<div class="tone-q">“' + esc(q.t) + '”</div>'; }).join('') + '</button>';
    });
    return h;
  }
  function stSource() {
    var d = D();
    var h = '<h1 class="vt">Tu rutina</h1><p class="muted">Elige cómo empezar. Después podrás ajustar todo.</p>';
    [['preset', '📋', 'Usar una rutina de ejemplo', 'Torso/Pierna, Empuje/Jalón/Pierna, Cuerpo completo o PROJECT 75.'],
     ['import', '📄', 'Importar PDF o texto', 'Sube el PDF de tu rutina o pega el texto (de notas, WhatsApp, etc.).'],
     ['scratch', '🛠️', 'Armarla desde cero', 'Eliges días y ejercicios de la biblioteca por grupo muscular.']].forEach(function (o) {
      h += '<button class="card tone' + (d.source === o[0] ? ' on' : '') + '" data-a="obSource" data-v="' + o[0] + '"><div class="tone-h"><span class="tone-e">' + o[1] + '</span><div><div class="b">' + o[2] + '</div><div class="muted small">' + o[3] + '</div></div><span class="ck">' + (d.source === o[0] ? '✓' : '') + '</span></div></button>';
    });
    if (d.source === 'preset') {
      h += '<h2 class="st">Rutinas de ejemplo</h2>';
      Object.keys(P70.PRESETS).forEach(function (k) {
        var p = P70.PRESETS[k];
        h += '<button class="card row-c' + (d.preset === k ? ' sel-c' : '') + '" data-a="obPreset" data-v="' + k + '"><div><div class="b">' + esc(p.name) + '</div><div class="muted small">' + esc(p.desc) + '</div></div><span class="ck">' + (d.preset === k ? '✓' : '') + '</span></button>';
      });
    }
    if (d.source === 'import') h += importBox();
    if (dayCount()) h += '<div class="card ok-c small">Rutina cargada: ' + dayCount() + ' días, ' + totalEx() + ' ejercicios. En los siguientes pasos puedes revisarla.</div>';
    return h;
  }
  function totalEx() { var n = 0; Object.keys(D().days).forEach(function (k) { n += D().days[k].exercises.length; }); return n; }
  function importBox() {
    var d = D(), r = d.importResult;
    var h = '<section class="card"><div class="k">Desde PDF</div><button class="btn ghost wide" data-a="obPdf">Elegir PDF…</button><input type="file" id="ob-pdf" accept="application/pdf,.pdf" hidden>' +
      '<div class="muted small">Funciona con PDFs con texto seleccionable. Si es una foto o escaneo, copia el texto y pégalo abajo.</div>' +
      '<div class="k mt">O pega el texto</div><textarea class="in ta" rows="7" data-in="obF" data-f="importText" placeholder="Lunes - Pecho y tríceps&#10;Press banca 4x8-10 descanso 120s&#10;Aperturas en polea 3x12 60s&#10;&#10;Miércoles - Pierna&#10;Sentadilla 4x6-8 2 min">' + esc(d.importText) + '</textarea>' +
      '<button class="btn wide" data-a="obParse">Analizar texto</button></section>';
    if (r) {
      h += '<section class="card"><div class="k">Detectado</div>';
      if (!r.days.length) h += '<div class="muted">No encontré ejercicios. Revisa que haya un ejercicio por línea con series × repeticiones (por ejemplo "Sentadilla 4x8").</div>';
      r.days.forEach(function (dy) {
        h += '<div class="b mt">' + esc(dy.name) + (dy.dow !== null && dy.dow !== undefined ? ' <span class="muted small">(' + DOWS[dy.dow] + ')</span>' : '') + '</div><ul class="imp-l">' +
          dy.exercises.map(function (e) { return '<li><span>' + (e.matched ? '✓ ' : '<b class="gold-t">＋</b> ') + esc(e.name) + '</span><span class="muted">' + e.sets + '×' + esc(e.reps) + ' · ' + e.rest + 's</span></li>'; }).join('') + '</ul>';
      });
      if (r.days.length) h += '<div class="muted small">✓ = reconocido en la biblioteca · ＋ = se agregará como ejercicio personalizado (podrás asignarle grupo).</div><button class="btn wide" data-a="obUseImport">Usar esta rutina</button>';
      if (r.ignored && r.ignored.length) h += '<details class="mt"><summary class="muted small">' + r.ignored.length + ' líneas ignoradas</summary><div class="muted small">' + r.ignored.slice(0, 30).map(esc).join('<br>') + '</div></details>';
      h += '</section>';
    }
    return h;
  }
  function stDays() {
    var d = D();
    var h = '<h1 class="vt">Días de entrenamiento</h1><p class="muted">Toca los días que entrenas. Los demás serán de descanso.</p><div class="dow-g">';
    DOW_ORDER.forEach(function (w) { h += '<button class="dow' + (d.days[w] ? ' on' : '') + '" data-a="obDow" data-v="' + w + '">' + DOW_S[w] + '<small>' + DOWS[w].slice(0, 3) + '</small></button>'; });
    h += '</div><div class="muted small center">' + dayCount() + ' días por semana · ' + (7 - dayCount()) + ' de descanso</div>';
    sortedDows().forEach(function (w) {
      var dy = d.days[w];
      h += '<section class="card"><div class="k">' + DOWS[w] + '</div><label class="mini">Nombre de la sesión<input class="in" data-in="obDay" data-d="' + w + '" data-f="name" value="' + esc(dy.name) + '" placeholder="Ej. Pecho y tríceps"></label>' +
        '<div class="k mt">Grupos musculares</div><div class="chips">' + P70.GROUPS.map(function (g) { return '<button class="chip' + (dy.groups.indexOf(g.id) >= 0 ? ' on' : '') + '" data-a="obGroup" data-d="' + w + '" data-v="' + g.id + '">' + esc(g.name) + '</button>'; }).join('') + '</div>' +
        '<div class="set-l"><span>Cardio de 15 min al final</span><button class="tg' + (dy.cardio ? ' on' : '') + '" data-a="obDayToggle" data-d="' + w + '" data-f="cardio"><i></i></button></div>' +
        '<div class="muted small">Calentamiento: ' + esc(dy.mobility || P70.WARM_BY_GROUP(dy.groups)) + '</div></section>';
    });
    if (!dayCount()) h += '<div class="card muted">Elige al menos un día.</div>';
    return h;
  }
  function stExercises() {
    var d = D(); var h = '<h1 class="vt">Ejercicios</h1><p class="muted">Agrega ejercicios a cada día desde la biblioteca (dividida por grupo muscular) y ajusta series, repeticiones y descanso.</p>';
    sortedDows().forEach(function (w) {
      var dy = d.days[w];
      h += '<section class="card"><div class="row-c"><div><div class="k">' + DOWS[w] + '</div><div class="b">' + esc(dy.name || 'Sin nombre') + '</div></div><span class="badge">' + dy.exercises.length + ' ej.</span></div>';
      dy.exercises.forEach(function (e, i) {
        h += '<div class="ob-ex"><div class="ob-ex-h"><b>' + esc(e.name) + '</b><span class="muted small">' + esc(P70.GROUP_NAME[e.group] || 'Sin grupo') + '</span></div>' +
          '<div class="rt-g"><label class="mini">Series<input class="in" inputmode="numeric" data-in="obEx" data-d="' + w + '" data-i="' + i + '" data-f="sets" value="' + e.sets + '"></label>' +
          '<label class="mini">Reps' + (e.loadType === 'time' ? ' (s)' : '') + '<input class="in" data-in="obEx" data-d="' + w + '" data-i="' + i + '" data-f="reps" value="' + esc(e.reps) + '"></label>' +
          '<label class="mini">Descanso (s)<input class="in" inputmode="numeric" data-in="obEx" data-d="' + w + '" data-i="' + i + '" data-f="rest" value="' + e.rest + '"></label></div>' +
          (!e.libId ? '<label class="mini">Grupo muscular<select class="in sel" data-ch="obExGroup" data-d="' + w + '" data-i="' + i + '"><option value="">Elegir…</option>' + P70.GROUPS.map(function (g) { return '<option value="' + g.id + '"' + (e.group === g.id ? ' selected' : '') + '>' + esc(g.name) + '</option>'; }).join('') + '</select></label>' : '') +
          '<div class="row-btns"><button class="btn sm ghost" data-a="obExMove" data-d="' + w + '" data-i="' + i + '" data-v="-1">↑</button><button class="btn sm ghost" data-a="obExMove" data-d="' + w + '" data-i="' + i + '" data-v="1">↓</button><button class="btn sm ghost danger-t" data-a="obExDel" data-d="' + w + '" data-i="' + i + '">Quitar</button></div></div>';
      });
      h += '<button class="btn ghost wide" data-a="obPick" data-d="' + w + '">+ Agregar ejercicios</button></section>';
    });
    return h;
  }
  function stRest() {
    var d = D();
    var h = '<h1 class="vt">Descansos y hábitos</h1><section class="card"><div class="k">Descanso entre series (predeterminado)</div><div class="chips">' +
      [60, 75, 90, 120, 150, 180].map(function (s) { return '<button class="chip' + (d.rest === s ? ' on' : '') + '" data-a="obRest" data-v="' + s + '">' + s + ' s</button>'; }).join('') + '</div>' +
      '<div class="muted small">Cada ejercicio conserva el descanso que le pusiste; este valor se usa para los nuevos.</div>' +
      '<div class="set-l"><span>Iniciar el descanso al completar cada serie</span><button class="tg' + (d.autoRest ? ' on' : '') + '" data-a="obToggle" data-f="autoRest"><i></i></button></div>' +
      '<button class="btn sm ghost" data-a="obRestAll">Aplicar ' + d.rest + ' s a todos los ejercicios</button></section>';
    h += '<section class="card"><div class="k">Hábitos diarios a seguir</div>';
    P70.DEFAULT_HABITS.forEach(function (hb) {
      var on = d.habits.indexOf(hb.id) >= 0;
      h += '<button class="hb-pick' + (on ? ' on' : '') + '" data-a="obHabit" data-v="' + hb.id + '"><span class="ck">' + (on ? '✓' : '') + '</span><span>' + esc(hb.label) + '</span><span class="muted small">' + esc(hb.time) + '</span></button>';
    });
    return h + '<div class="muted small">Puedes editar nombres y horarios después en Ajustes.</div></section>';
  }
  function stDone() {
    var d = D();
    var h = '<h1 class="vt">¡Listo' + (d.userName ? ', ' + esc(d.userName) : '') + '!</h1><section class="card"><div class="k">Resumen</div><ul class="obj-l">' +
      '<li><b>Inicio:</b> ' + esc(X.L.fmtLong(d.startDate)) + '</li><li><b>Días:</b> ' + sortedDows().map(function (w) { return DOWS[w]; }).join(', ') + '</li>' +
      '<li><b>Ejercicios:</b> ' + totalEx() + '</li><li><b>Tono:</b> ' + esc(d.tone === 'mix' ? 'Mezclar' : P70.TONES[d.tone].label) + '</li>' +
      '<li><b>Primer ciclo:</b> ' + (d.returning ? 'Retorno' : 'Estándar') + '</li><li><b>Hábitos:</b> ' + d.habits.length + '</li></ul></section>';
    var empty = sortedDows().filter(function (w) { return !d.days[w].exercises.length; });
    if (empty.length) h += '<div class="card warn-c small">' + empty.map(function (w) { return DOWS[w]; }).join(', ') + ' no tiene ejercicios. Puedes agregarlos ahora (Atrás) o después en Ajustes.</div>';
    var q = P70.quotesForTone(d.tone)[0];
    h += '<div class="quote">“' + esc(q.t) + '”' + (q.a ? '<span class="q-a">— ' + esc(q.a) + '</span>' : '') + '</div>';
    return h;
  }

  /* ---------- selector de ejercicios ---------- */
  function pickerModal(m) {
    var d = D(); var dy = m.target === 'ob' ? d.days[m.dow] : null;
    var selIds = dy ? dy.exercises.map(function (e) { return e.libId; }) : (m.selected || []);
    var q = P70.Import.norm(m.q || '');
    var list = P70.LIBRARY.filter(function (e) {
      if (q) return P70.Import.norm(e.name + ' ' + (e.alias || []).join(' ') + ' ' + P70.GROUP_NAME[e.group]).indexOf(q) >= 0;
      return e.group === m.group;
    });
    var h = '<div class="b">Biblioteca de ejercicios</div><input class="in mt" type="search" id="pk-q" data-in="pickQ" placeholder="Buscar ejercicio…" value="' + esc(m.q || '') + '">' +
      '<div class="chips pk-g">' + P70.GROUPS.map(function (g) { var n = P70.LIBRARY.filter(function (e) { return e.group === g.id && selIds.indexOf(e.id) >= 0; }).length;
        return '<button class="chip' + (!q && m.group === g.id ? ' on' : '') + '" data-a="pickGroup" data-v="' + g.id + '">' + esc(g.name) + (n ? ' · ' + n : '') + '</button>'; }).join('') + '</div><div id="pk-list" class="pk-list">';
    if (!list.length) h += '<div class="muted small">Sin resultados.</div>';
    list.forEach(function (e) {
      var on = selIds.indexOf(e.id) >= 0;
      h += '<button class="pk-i' + (on ? ' on' : '') + '" data-a="pickToggle" data-v="' + e.id + '"><span class="ck">' + (on ? '✓' : '') + '</span><span><b>' + esc(e.name) + '</b><small>' + esc(P70.GROUP_NAME[e.group]) + ' · ' + esc(P70.LOAD_TYPES[e.loadType].label) + (e.home ? ' · casa' : '') + '</small></span></button>';
    });
    h += '</div><details class="mt"><summary class="link">¿No está? Crear ejercicio personalizado</summary><label class="mini">Nombre<input class="in" id="pk-cn"></label><div class="grid2"><label class="mini">Grupo<select class="in sel" id="pk-cg">' +
      P70.GROUPS.map(function (g) { return '<option value="' + g.id + '"' + (g.id === m.group ? ' selected' : '') + '>' + esc(g.name) + '</option>'; }).join('') + '</select></label><label class="mini">Carga<select class="in sel" id="pk-cl">' +
      Object.keys(P70.LOAD_TYPES).map(function (k) { return '<option value="' + k + '"' + (k === 'machine' ? ' selected' : '') + '>' + esc(P70.LOAD_TYPES[k].label) + '</option>'; }).join('') + '</select></label></div><button class="btn sm" data-a="pickCustom">Agregar personalizado</button></details>' +
      '<div class="row-btns end"><button class="btn" data-a="modalClose">Listo</button></div>';
    return h;
  }

  /* ---------- terminar ---------- */
  function finish() {
    var d = D(), S = X.S, L = X.L;
    var dows = sortedDows(); if (!dows.length) { X.toast('Elige al menos un día de entrenamiento.'); return false; }
    S.settings.userName = d.userName.trim(); S.settings.defaultUnit = d.unit; S.settings.tone = d.tone; S.settings.restDefault = d.rest; S.settings.autoRest = d.autoRest;
    if (d.target !== '' && !isNaN(parseFloat(d.target))) S.settings.targetWeight = parseFloat(d.target);
    var reconfig = !!S.meta.reconfig;
    if (!reconfig) S.settings.startDate = d.startDate;
    P70.PROGRAM_START = S.settings.startDate; P70.CYCLE1_START = L.monday(S.settings.startDate);
    var templates = {};
    dows.forEach(function (w) {
      var dy = d.days[w]; var id = 't' + w;
      var groups = dy.groups.length ? dy.groups.slice() : uniq(dy.exercises.map(function (e) { return e.group; }).filter(Boolean));
      templates[id] = {
        id: id, dow: w, name: dy.name || DOWS[w], short: dy.name || DOWS[w], groups: groups,
        focus: groups.map(function (g) { return P70.GROUP_NAME[g]; }).join(', ') + '.', mobility: dy.mobility || P70.WARM_BY_GROUP(groups), cardio: !!dy.cardio,
        exercises: dy.exercises.map(function (e) { return tplExercise(e); })
      };
    });
    var from = reconfig ? (L.today() > S.settings.startDate ? L.today() : S.settings.startDate) : P70.CYCLE1_START;
    S.routines = S.routines.filter(function (v) { return v.effectiveFrom !== from; });
    S.routines.push({ id: 'v' + Date.now().toString(36), effectiveFrom: from, createdAt: Date.now(), templates: templates });
    if (!S.cycles.length) S.cycles = [{ n: 1, start: P70.CYCLE1_START, weeks: 4, plan: (d.returning ? P70.RETURN_PLAN : P70.STD_PLAN).slice() }];
    if (!reconfig) {
      S.habits = P70.DEFAULT_HABITS.filter(function (h) { return d.habits.indexOf(h.id) >= 0; }).map(function (h) { return JSON.parse(JSON.stringify(h)); });
      S.goals = [];
      if (S.settings.targetWeight) S.goals.push({ id: 'g_peso', kind: 'bodyweight', label: 'Peso corporal', startText: d.bw ? d.bw + ' kg' : 'Pendiente de registrar', targetText: S.settings.targetWeight + ' kg', startVal: d.bw ? parseFloat(d.bw) : null, targetVal: S.settings.targetWeight });
      S.goals.push({ id: 'g_entrenos', kind: 'sessions', label: 'Entrenamientos del ciclo', startText: 'Inicio del ciclo', targetText: dows.length * 4 + ' sesiones programadas', startVal: 0, targetVal: dows.length * 4 });
      if (d.habits.indexOf('creatina') >= 0) S.goals.push({ id: 'g_creatina', kind: 'creatine', label: 'Creatina', startText: 'Inicio del seguimiento', targetText: 'Consumo diario', startVal: 0, targetVal: 100 });
      S.goals.push({ id: 'g_cardio', kind: 'cardio', label: 'Cardio', startText: 'Pendiente de registrar', targetText: '30 minutos semanales', startVal: 0, targetVal: 30 });
      S.goals.push({ id: 'g_sueno', kind: 'sleep', label: 'Sueño', startText: 'Pendiente de registrar', targetText: '7-9 horas diarias', startVal: 0, targetVal: 7 });
      S.goals.push({ id: 'g_alimentacion', kind: 'nutrition', label: 'Alimentación', startText: 'Inicio del seguimiento', targetText: '90% de cumplimiento', startVal: 0, targetVal: 90 });
      if (d.bw && !isNaN(parseFloat(d.bw))) { var r = X.ensureDay(S.settings.startDate <= L.today() ? L.today() : S.settings.startDate); r.bodyweight = parseFloat(d.bw); X.saveDayNow(r.date); }
    }
    S.meta.onboarded = true; S.meta.reconfig = false; S.obDraft = null;
    ['settings', 'routines', 'cycles', 'habits', 'goals', 'meta', 'obDraft'].forEach(function (k) { X.saveKV(k); });
    return true;
  }
  function uniq(a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }); }
  function tplExercise(e) {
    var lib = e.libId ? P70.LIB[e.libId] : null;
    var group = e.group || (lib && lib.group) || null;
    var base = lib ? lib : { loadType: e.loadType || 'machine', equip: 'machine', region: ['cuadriceps', 'femoral', 'gluteo', 'aductor', 'pantorrilla'].indexOf(group) >= 0 ? 'lower' : group === 'core' ? 'core' : 'upper', perSide: false, compound: false, muscles: P70.GROUP_MUSCLES[group] || [[], []] };
    var rest = parseInt(e.rest, 10) || 90;
    return { id: lib ? lib.id : 'custom_' + X.L.slug(e.name), name: e.name, sets: Math.max(1, Math.min(10, parseInt(e.sets, 10) || 3)), reps: String(e.reps || '10-12'), rest: rest, restText: rest + ' s',
      loadType: e.loadType || base.loadType, region: base.region, equip: base.equip, perSide: !!base.perSide, compound: !!base.compound, muscles: base.muscles, group: group };
  }
  /* borrador desde la rutina actual (para reconfigurar) */
  function draftFromCurrent() {
    var dr = newDraft(), S = X.S;
    dr.userName = S.settings.userName || ''; dr.unit = S.settings.defaultUnit; dr.startDate = S.settings.startDate; dr.tone = S.settings.tone; dr.rest = S.settings.restDefault; dr.autoRest = S.settings.autoRest;
    dr.target = S.settings.targetWeight || ''; dr.habits = S.habits.map(function (h) { return h.id; }); dr.source = 'current'; dr.step = 2;
    var r = X.L.routineFor(X.L.today());
    Object.keys(r.templates || {}).forEach(function (k) {
      var t = r.templates[k];
      dr.days[t.dow] = { name: t.name, groups: (t.groups || []).slice(), cardio: !!t.cardio, mobility: t.mobility,
        exercises: t.exercises.map(function (e) { return { libId: P70.LIB[e.id] ? e.id : null, name: e.name, group: e.group || (P70.LIB[e.id] && P70.LIB[e.id].group) || null, sets: e.sets, reps: e.reps, rest: e.rest, loadType: e.loadType }; }) };
    });
    return dr;
  }
  function applyDays(days) {
    var d = D(); d.days = {};
    var noDow = days.filter(function (x) { return x.dow === null || x.dow === undefined; });
    var used = {}; days.forEach(function (x) { if (x.dow !== null && x.dow !== undefined) used[x.dow] = 1; });
    var defaults = (DEF_DOWS[Math.min(days.length, 7)] || []).filter(function (w) { return !used[w]; });
    var free = defaults.concat(DOW_ORDER.filter(function (w) { return !used[w] && defaults.indexOf(w) < 0; }));
    days.forEach(function (x) {
      var w = x.dow !== null && x.dow !== undefined && !d.days[x.dow] ? x.dow : free.shift(); if (w === undefined) return;
      var groups = x.groups || uniq(x.exercises.map(function (e) { return e.group; }).filter(Boolean));
      d.days[w] = { name: x.name, groups: groups, cardio: !!x.cardio, mobility: x.mobility || '', exercises: x.exercises.map(function (e) { return Object.assign({}, e); }) };
    });
    void noDow;
  }

  /* ---------- acciones ---------- */
  var A = {
    obNext: function () {
      var d = D();
      if (d.step === 2 && !dayCount() && d.source !== 'scratch') { X.toast(d.source ? 'Carga una rutina o elige "Armarla desde cero".' : 'Elige una opción para empezar.'); return; }
      if (d.step === 3 && !dayCount()) { X.toast('Elige al menos un día.'); return; }
      if (d.step === 4) { var bad = []; sortedDows().forEach(function (w) { d.days[w].exercises.forEach(function (e) { if (!e.group) bad.push(e.name); }); }); if (bad.length) { X.toast('Asigna grupo muscular a: ' + bad.slice(0, 2).join(', ')); return; } }
      d.step = Math.min(STEPS.length - 1, d.step + 1); save(); X.render(); window.scrollTo(0, 0);
    },
    obBack: function () { var d = D(); d.step = Math.max(0, d.step - 1); save(); X.render(); window.scrollTo(0, 0); },
    obCancel: function () { X.S.meta.reconfig = false; X.S.meta.onboarded = true; X.S.obDraft = null; X.saveKV('meta'); X.saveKV('obDraft'); X.render(); },
    obFinish: function () { if (finish()) { X.ui.tab = 'home'; X.render(); window.scrollTo(0, 0); X.toast('¡Rutina lista! A entrenar.'); } },
    obSet: function (el) { D()[el.getAttribute('data-f')] = el.getAttribute('data-v'); save(); X.render(); },
    obToggle: function (el) { var f = el.getAttribute('data-f'); D()[f] = !D()[f]; save(); X.render(); },
    obSource: function (el) { D().source = el.getAttribute('data-v'); save(); X.render(); },
    obPreset: function (el) {
      var k = el.getAttribute('data-v'), p = P70.PRESETS[k], d = D();
      var go = function () {
        d.preset = k;
        applyDays(p.days.map(function (x) { return { name: x.name, dow: x.dow, groups: x.groups, cardio: x.cardio, mobility: x.mobility, exercises: x.exercises.map(function (e) { return exFromLib(e[0], e[1], e[2], e[3]); }) }; }));
        save(); X.render();
      };
      if (dayCount() && d.preset !== k) X.confirmDlg('Reemplazar rutina', 'Se reemplazará la rutina cargada por "' + p.name + '".', 'Reemplazar', go, false); else go();
    },
    obPdf: function () {
      var f = document.getElementById('ob-pdf'); f.value = '';
      f.onchange = function () {
        if (!f.files[0]) return; X.toast('Leyendo PDF…');
        P70.Import.pdfToText(f.files[0]).then(function (t) {
          if (!t.trim()) { X.toast('El PDF no tiene texto seleccionable (¿es una foto o escaneo?). Copia el texto y pégalo.'); return; }
          D().importText = t; D().importResult = P70.Import.parseText(t); save(); X.render();
        }).catch(function (e) { console.error(e); X.toast('No se pudo leer el PDF: ' + (e && e.message ? e.message : e)); });
      };
      f.click();
    },
    obParse: function () { var d = D(); if (!d.importText.trim()) { X.toast('Pega el texto de tu rutina.'); return; } d.importResult = P70.Import.parseText(d.importText); save(); X.render(); },
    obUseImport: function () {
      var r = D().importResult; if (!r || !r.days.length) return;
      applyDays(r.days.map(function (x) { return { name: x.name, dow: x.dow, exercises: x.exercises.map(function (e) { return { libId: e.libId, name: e.name, group: e.group, sets: e.sets, reps: e.reps, rest: e.rest, loadType: e.loadType }; }) }; }));
      D().preset = null; save(); X.render(); X.toast('Rutina importada. Revísala en los siguientes pasos.');
    },
    obDow: function (el) {
      var w = +el.getAttribute('data-v'), d = D();
      if (d.days[w]) {
        var rm = function () { delete d.days[w]; save(); X.render(); };
        if (d.days[w].exercises.length) X.confirmDlg('Quitar día', 'El ' + DOWS[w] + ' tiene ' + d.days[w].exercises.length + ' ejercicios. ¿Quitarlo?', 'Quitar', rm); else rm();
      } else { d.days[w] = { name: '', groups: [], cardio: false, mobility: '', exercises: [] }; save(); X.render(); }
    },
    obGroup: function (el) { var dy = D().days[el.getAttribute('data-d')]; var g = el.getAttribute('data-v'); var i = dy.groups.indexOf(g); if (i >= 0) dy.groups.splice(i, 1); else dy.groups.push(g); if (!dy.name) dy.name = ''; save(); X.render(); },
    obDayToggle: function (el) { var dy = D().days[el.getAttribute('data-d')]; var f = el.getAttribute('data-f'); dy[f] = !dy[f]; save(); X.render(); },
    obExMove: function (el) { var ex = D().days[el.getAttribute('data-d')].exercises; var i = +el.getAttribute('data-i'), j = i + +el.getAttribute('data-v'); if (j < 0 || j >= ex.length) return; var t = ex[i]; ex[i] = ex[j]; ex[j] = t; save(); X.render(); },
    obExDel: function (el) { var ex = D().days[el.getAttribute('data-d')].exercises; ex.splice(+el.getAttribute('data-i'), 1); save(); X.render(); },
    obPick: function (el) { var w = +el.getAttribute('data-d'); var dy = D().days[w]; X.ui.modal = { type: 'picker', target: 'ob', dow: w, group: dy.groups[0] || 'pecho', q: '' }; X.renderModal(); },
    obRest: function (el) { D().rest = +el.getAttribute('data-v'); save(); X.render(); },
    obRestAll: function () { var d = D(); sortedDows().forEach(function (w) { d.days[w].exercises.forEach(function (e) { e.rest = d.rest; }); }); save(); X.toast('Descanso aplicado a todos los ejercicios.'); X.render(); },
    obHabit: function (el) { var h = D().habits, id = el.getAttribute('data-v'), i = h.indexOf(id); if (i >= 0) h.splice(i, 1); else h.push(id); save(); X.render(); },
    pickGroup: function (el) { X.ui.modal.group = el.getAttribute('data-v'); X.ui.modal.q = ''; X.renderModal(); },
    pickToggle: function (el) {
      var m = X.ui.modal, id = el.getAttribute('data-v');
      if (m.target === 'ob') {
        var ex = D().days[m.dow].exercises; var i = -1; ex.forEach(function (e, k) { if (e.libId === id) i = k; });
        if (i >= 0) ex.splice(i, 1); else ex.push(exFromLib(id)); save();
      } else if (m.onPick) m.onPick(id);
      var y = document.getElementById('pk-list') ? document.getElementById('pk-list').scrollTop : 0;
      X.renderModal(); var nl = document.getElementById('pk-list'); if (nl) nl.scrollTop = y;
    },
    pickCustom: function () {
      var n = document.getElementById('pk-cn').value.trim(); if (!n) { X.toast('Escribe el nombre.'); return; }
      var g = document.getElementById('pk-cg').value, lt = document.getElementById('pk-cl').value, m = X.ui.modal;
      if (m.target === 'ob') { D().days[m.dow].exercises.push({ libId: null, name: n, group: g, sets: 3, reps: lt === 'time' ? '30-45' : '10-12', rest: D().rest, loadType: lt }); save(); }
      else if (m.onCustom) m.onCustom(n, g, lt);
      X.toast('Agregado: ' + n); X.renderModal();
    }
  };
  var IN = {
    obF: function (el) { D()[el.getAttribute('data-f')] = el.value; save(); },
    obDay: function (el) { D().days[el.getAttribute('data-d')][el.getAttribute('data-f')] = el.value; save(); },
    obEx: function (el) { var e = D().days[el.getAttribute('data-d')].exercises[+el.getAttribute('data-i')]; var f = el.getAttribute('data-f'); e[f] = f === 'reps' ? el.value : (parseInt(el.value, 10) || ''); save(); },
    pickQ: function (el) {
      X.ui.modal.q = el.value; var tmp = document.createElement('div'); tmp.innerHTML = pickerModal(X.ui.modal);
      ['pk-list'].forEach(function (id) { var n = tmp.querySelector('#' + id), o = document.getElementById(id); if (n && o) o.replaceWith(n); });
      var ng = tmp.querySelector('.pk-g'), og = document.querySelector('.pk-g'); if (ng && og) og.replaceWith(ng);
    }
  };
  var CH = {
    obF: function (el) { D()[el.getAttribute('data-f')] = el.value; save(); },
    obExGroup: function (el) { var e = D().days[el.getAttribute('data-d')].exercises[+el.getAttribute('data-i')]; e.group = el.value || null; save(); }
  };

  return {
    init: function (ctx) { X = ctx; },
    view: view, pickerModal: pickerModal, newDraft: newDraft, draftFromCurrent: draftFromCurrent, A: A, IN: IN, CH: CH, tplExercise: tplExercise
  };
})();
