/* Estiramiento final según lo entrenado + rutinas de movilidad guiadas (inspiradas en el entrenamiento de movimiento
   de Ido Portal con Conor McGregor). Compartido por PROJECT 75 y FORJA. Todo local. */
'use strict';
window.P70 = window.P70 || {};

P70.Mob = (function () {
  /* ---------- estiramientos (estáticos, suaves, sin rebote) ---------- */
  function st(id, name, secs, muscles, cue, ps) { return { id: id, name: name, secs: secs, muscles: muscles, cue: cue, perSide: !!ps }; }
  var STRETCH = [
    st('st_pecho_marco', 'Pecho en marco de puerta', 30, ['chest', 'delts_f'], 'Antebrazo en el marco a la altura del hombro; avanza hasta sentir el pecho.', 1),
    st('st_pecho_espalda', 'Apertura de pecho con manos atrás', 30, ['chest', 'delts_f', 'biceps'], 'Entrelaza las manos atrás, abre el pecho y sube los brazos suave.'),
    st('st_hombro_cruzado', 'Hombro cruzado', 30, ['delts_r', 'delts_s', 'midback'], 'Lleva el brazo al pecho y sujétalo con el otro.', 1),
    st('st_triceps', 'Tríceps sobre la cabeza', 30, ['triceps'], 'Codo arriba, mano a la espalda; empuja el codo suave.', 1),
    st('st_biceps_pared', 'Bíceps y antebrazo en pared', 30, ['biceps', 'forearms'], 'Palma en la pared detrás de ti, brazo estirado; gira el torso.', 1),
    st('st_munecas', 'Flexores y extensores de muñeca', 30, ['forearms'], 'Brazo al frente; jala los dedos hacia ti, luego al revés.', 1),
    st('st_dorsal', 'Dorsal colgado o en pared', 30, ['lats', 'midback'], 'Manos en la pared o la barra, cadera atrás, pecho abajo.'),
    st('st_nino', 'Postura del niño', 40, ['lats', 'lowerback', 'midback'], 'Rodillas abiertas, glúteos a los talones, brazos lejos.'),
    st('st_cuello', 'Trapecio y cuello', 30, ['traps'], 'Oreja al hombro, mano contraria abajo.', 1),
    st('st_cuad_pie', 'Cuádriceps de pie', 30, ['quads'], 'Talón al glúteo, rodillas juntas, cadera adelante.', 1),
    st('st_flexor_cadera', 'Flexor de cadera en zancada', 30, ['quads', 'glutes'], 'Rodilla atrás en el suelo, aprieta el glúteo y lleva la cadera adelante.', 1),
    st('st_femoral', 'Femoral sentado', 30, ['hamstrings'], 'Pierna estirada, espalda larga; inclínate desde la cadera.', 1),
    st('st_paloma', 'Glúteo en paloma (o figura 4)', 40, ['glutes'], 'Espinilla al frente, cadera cuadrada; respira y relaja.', 1),
    st('st_mariposa', 'Aductores en mariposa', 40, ['adductors'], 'Plantas juntas, codos empujan suave las rodillas.'),
    st('st_rana', 'Aductores en rana', 40, ['adductors', 'glutes'], 'Rodillas abiertas en cuatro apoyos; cadera atrás despacio.'),
    st('st_gemelo_pared', 'Gemelo en pared', 30, ['calves'], 'Pierna atrás estirada, talón en el suelo.', 1),
    st('st_soleo', 'Sóleo con rodilla flexionada', 30, ['calves'], 'Igual que el gemelo, pero con la rodilla de atrás doblada.', 1),
    st('st_cobra', 'Cobra suave', 30, ['abs'], 'Cadera en el suelo, empuja con las manos y abre el pecho.'),
    st('st_lateral', 'Inclinación lateral de pie', 30, ['obliques', 'lats'], 'Brazo arriba e inclínate al lado contrario.', 1),
    st('st_lumbar', 'Rodillas al pecho', 30, ['lowerback', 'glutes'], 'Boca arriba, abraza las rodillas y respira.')
  ];
  var ST = {}; STRETCH.forEach(function (s) { ST[s.id] = s; });

  /* plan de estiramiento según los músculos trabajados (principales primero) */
  function stretchPlan(session) {
    var m = P70.Share && P70.Share.sessionMuscles ? P70.Share.sessionMuscles(session) : { primary: {}, secondary: {} };
    var keys = Object.keys(m.primary).concat(Object.keys(m.secondary));
    var plan = [], covered = {};
    keys.forEach(function (k) {
      if (covered[k] || plan.length >= 7) return;
      var best = null, bs = -1;
      STRETCH.forEach(function (s) {
        if (plan.indexOf(s) >= 0 || s.muscles.indexOf(k) < 0) return;
        var sc = s.muscles.filter(function (x) { return keys.indexOf(x) >= 0 && !covered[x]; }).length;
        if (sc > bs) { bs = sc; best = s; }
      });
      if (best) { plan.push(best); best.muscles.forEach(function (x) { covered[x] = 1; }); }
    });
    if (!plan.length) plan = [ST.st_nino, ST.st_flexor_cadera, ST.st_femoral, ST.st_pecho_marco];
    return plan;
  }
  function planSecs(items) { return items.reduce(function (a, s) { return a + (s.secs || 30) * (s.perSide ? 2 : 1); }, 0); }

  /* ---------- movilidad estilo "movement" ---------- */
  function dr(id, name, secs, cue, ps) { return { id: id, name: name, secs: secs, cue: cue, perSide: !!ps }; }
  var DRILLS = {
    articular: { name: 'Calentamiento articular', icon: '🔄', desc: 'Círculos controlados de cada articulación. Ideal al despertar o antes de entrenar.', items: [
      dr('mv_cuello', 'Círculos de cuello', 30, 'Lento y amplio, sin forzar.'),
      dr('mv_munecas', 'Preparación de muñecas en el suelo', 45, 'En cuatro apoyos: dedos al frente, a los lados y atrás; balancea el peso.'),
      dr('mv_hombros', 'Círculos de hombro (CARs)', 40, 'Brazo estirado, dibuja el círculo más grande posible sin mover el torso.', 1),
      dr('mv_dislocaciones', 'Dislocaciones con toalla o palo', 40, 'Agarre amplio; pasa por encima de la cabeza y atrás con brazos rectos.'),
      dr('mv_cadera_cars', 'Círculos de cadera de pie (CARs)', 40, 'Rodilla arriba, ábrela al lado y bájala atrás. Torso quieto.', 1),
      dr('mv_tobillos', 'Círculos y rodilla al frente de tobillo', 40, 'Rodilla pasa la punta del pie con el talón en el suelo.', 1)] },
    cadera: { name: 'Cadera y sentadilla', icon: '🦵', desc: 'La base de los peleadores: sentadilla profunda y caderas libres.', items: [
      dr('mv_sentadilla_profunda', 'Sentadilla profunda sostenida', 60, 'Talones en el suelo, pecho arriba; muévete dentro de la posición.'),
      dr('mv_9090', 'Cambios 90/90', 60, 'Sentado con ambas rodillas a 90°; gira de un lado al otro sin manos si puedes.'),
      dr('mv_cosaco', 'Sentadilla cosaca', 45, 'Pasa el peso de una pierna a la otra, la estirada con punta arriba.'),
      dr('mv_rana_din', 'Rana dinámica', 45, 'En cuatro apoyos con rodillas abiertas, mece la cadera atrás y adelante.'),
      dr('mv_zancada_rot', 'Zancada con rotación torácica', 45, 'Zancada profunda, mano al suelo y la otra al techo.', 1),
      dr('mv_sentadilla_transicion', 'De sentadilla a sentado y de regreso', 45, 'Rueda atrás desde la sentadilla y regresa sin apoyar manos.')] },
    columna: { name: 'Columna y hombros', icon: '🌊', desc: 'Columna móvil y hombros fuertes en rangos amplios.', items: [
      dr('mv_gato_vaca', 'Gato-vaca con ondas', 45, 'Mueve vértebra por vértebra, como una ola.'),
      dr('mv_onda_pie', 'Ondas de columna de pie', 40, 'Pecho, abdomen y cadera en secuencia; suave.'),
      dr('mv_thread', 'Hilo de aguja (rotación torácica)', 40, 'En cuatro apoyos, pasa el brazo por debajo y luego ábrelo al techo.', 1),
      dr('mv_colgado', 'Colgado de barra (pasivo y activo)', 40, 'Cuelga relajado y alterna con bajar los hombros. Si no hay barra, omítelo.'),
      dr('mv_escapulas', 'Flexiones escapulares', 40, 'Brazos rectos: junta y separa los omóplatos.'),
      dr('mv_puente', 'Puente o media rueda', 30, 'Desde boca arriba, eleva la cadera y abre el pecho; solo hasta donde controles.')] },
    locomocion: { name: 'Locomoción animal', icon: '🐊', desc: 'Gateos y caminatas en patrones lineales y con ángulos: coordinación y condición.', items: [
      dr('mv_oso', 'Gateo de oso', 40, 'Rodillas a un palmo del suelo; mano y pie contrarios a la vez.'),
      dr('mv_lagarto', 'Gateo de lagarto (cocodrilo)', 40, 'Pecho cerca del suelo, rodilla al codo del mismo lado; empieza lento.'),
      dr('mv_simio', 'Caminata de simio', 40, 'Sentadilla baja, manos al frente y salta los pies entre ellas hacia un lado.'),
      dr('mv_cangrejo', 'Gateo de cangrejo', 40, 'Boca arriba, cadera alta; avanza y retrocede.'),
      dr('mv_angulos', 'Gateo de oso en ángulos', 40, 'Avanza, gira 90° y cambia de dirección sin pararte.'),
      dr('mv_rodar', 'Rodadas laterales y de hombro', 40, 'Rueda suave sobre la espalda, nunca sobre el cuello.')] },
    control: { name: 'Equilibrio y control', icon: '🎯', desc: 'Equilibrio, control corporal y reacción.', items: [
      dr('mv_una_pierna', 'Equilibrio a una pierna con ojos cerrados', 30, 'Si pierdes el equilibrio, abre los ojos y vuelve a empezar.', 1),
      dr('mv_cuervo', 'Postura del cuervo (base de equilibrio en manos)', 30, 'Rodillas apoyadas en los brazos y peso adelante, poco a poco.'),
      dr('mv_pared', 'Pino en pared (de cara a la pared)', 30, 'Camina con los pies por la pared solo hasta donde controles.'),
      dr('mv_reaccion', 'Reacción: atrapar una pelota o un calcetín', 60, 'Suéltala desde arriba y atrápala en sentadilla, alternando manos.'),
      dr('mv_desplazamiento', 'Desplazamientos en guardia', 60, 'Adelante, atrás y en ángulo con pies ligeros, como en pelea.')] }
  };
  var ROUTINES = [
    { id: 'r_despertar', name: 'Despertar articular', icon: '☀️', desc: '5 min · al despertar o antes de entrenar', items: DRILLS.articular.items },
    { id: 'r_peleador', name: 'Movilidad de peleador', icon: '🥊', desc: '10 min · cadera, columna y locomoción', items: [DRILLS.cadera.items[0], DRILLS.cadera.items[1], DRILLS.columna.items[0], DRILLS.columna.items[2], DRILLS.locomocion.items[0], DRILLS.locomocion.items[1], DRILLS.locomocion.items[2], DRILLS.control.items[4]] },
    { id: 'r_cadera', name: 'Cadera y sentadilla', icon: '🦵', desc: '5 min · para días de pierna', items: DRILLS.cadera.items },
    { id: 'r_columna', name: 'Columna y hombros', icon: '🌊', desc: '4 min · para días de torso', items: DRILLS.columna.items },
    { id: 'r_animal', name: 'Locomoción animal', icon: '🐊', desc: '4 min · condición y coordinación', items: DRILLS.locomocion.items }
  ];

  function videoUrl(name) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(name + ' movilidad tutorial'); }

  /* ---------- guía con temporizador (por marcas de tiempo) ---------- */
  var G = null, X = null, tickT = null, lastIdx = -1;
  function steps(items) {
    var out = [];
    items.forEach(function (it) {
      if (it.perSide) { out.push({ it: it, side: 'Lado izquierdo', secs: it.secs }); out.push({ it: it, side: 'Lado derecho', secs: it.secs }); }
      else out.push({ it: it, side: '', secs: it.secs });
    });
    return out;
  }
  function elapsed() { return G ? ((G.pausedAt || Date.now()) - G.startAt - G.pausedMs) / 1000 : 0; }
  function locate() {
    var el = elapsed(), acc = 0;
    for (var i = 0; i < G.steps.length; i++) { var dur = G.steps[i].secs + (i ? 5 : 0); if (el < acc + dur) { var into = el - acc; return { i: i, prep: i > 0 && into < 5, left: i > 0 && into < 5 ? 5 - into : acc + dur - el }; } acc += dur; }
    return { i: G.steps.length, done: true, left: 0 };
  }
  function totalSecs(stp) { return stp.reduce(function (a, s, i) { return a + s.secs + (i ? 5 : 0); }, 0); }
  function start(ctx, title, items, onDone) {
    X = ctx; G = { title: title, steps: steps(items), startAt: Date.now(), pausedAt: null, pausedMs: 0, onDone: onDone }; lastIdx = 0;
    clearInterval(tickT); tickT = setInterval(tick, 250);
    if (X.beep) X.beep(1, 880);
  }
  function stop(completed) {
    if (!G) return; clearInterval(tickT); var secs = Math.round(Math.min(elapsed(), totalSecs(G.steps))); var g = G; G = null;
    if (g.onDone) g.onDone(completed, secs);
  }
  function tick() {
    if (!G) return; var p = locate();
    if (p.done) { if (X.beep) X.beep(3, 988); var g = G; var secs = totalSecs(g.steps); clearInterval(tickT); G = null; if (g.onDone) g.onDone(true, secs); return; }
    var key = p.i + (p.prep ? 'p' : '');
    if (key !== lastIdx) { if (X.beep) X.beep(p.prep ? 1 : 2, p.prep ? 660 : 1046); lastIdx = key; X.renderModal(); return; }
    var a = document.getElementById('gd-left'); if (a) a.textContent = Math.ceil(p.left);
    var bar = document.getElementById('gd-bar'); if (bar) bar.style.width = Math.min(100, elapsed() / totalSecs(G.steps) * 100) + '%';
  }
  function guideHtml(esc) {
    if (!G) return '<div class="b">Listo</div><div class="row-btns end"><button class="btn" data-a="modalClose">Cerrar</button></div>';
    var p = locate(); var s = G.steps[Math.min(p.i, G.steps.length - 1)]; var nx = G.steps[p.i + 1];
    return '<div class="gd"><div class="k">' + esc(G.title) + ' · ' + (p.i + 1) + ' de ' + G.steps.length + '</div><div class="gd-bar"><i id="gd-bar" style="width:' + Math.min(100, elapsed() / totalSecs(G.steps) * 100) + '%"></i></div>' +
      (p.prep ? '<div class="gd-prep">Prepárate</div>' : '') + '<div class="gd-name">' + esc(s.it.name) + '</div>' + (s.side ? '<div class="gd-side">' + esc(s.side) + '</div>' : '') +
      '<div class="gd-left" id="gd-left">' + Math.ceil(p.left) + '</div><div class="gd-cue">' + esc(s.it.cue) + '</div>' +
      '<a class="vid-mini" href="' + esc(videoUrl(s.it.name)) + '" target="_blank" rel="noopener">▶ Ver cómo se hace</a>' +
      (nx ? '<div class="muted small">Sigue: ' + esc(nx.it.name) + (nx.side ? ' (' + nx.side.toLowerCase() + ')' : '') + '</div>' : '<div class="muted small">Último</div>') +
      '<div class="row-btns"><button class="btn ghost st-g" data-a="gdPause">' + (G.pausedAt ? 'Reanudar' : 'Pausa') + '</button><button class="btn ghost st-g" data-a="gdNext">Siguiente</button><button class="btn st-g" data-a="gdStop">Terminar</button></div></div>';
  }
  function pause() { if (!G) return; if (G.pausedAt) { G.pausedMs += Date.now() - G.pausedAt; G.pausedAt = null; } else G.pausedAt = Date.now(); }
  function next() {
    if (!G) return; var p = locate(); if (p.done) return;
    var acc = 0; for (var i = 0; i <= p.i; i++) acc += G.steps[i].secs + (i ? 5 : 0);
    G.startAt = (G.pausedAt || Date.now()) - G.pausedMs - acc * 1000;
  }

  return { videoUrl: videoUrl, STRETCH: STRETCH, DRILLS: DRILLS, ROUTINES: ROUTINES, stretchPlan: stretchPlan, planSecs: planSecs, start: start, stop: stop, guideHtml: guideHtml, pause: pause, next: next, active: function () { return !!G; } };
})();
