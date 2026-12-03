/* FORJA — datos predeterminados (todo local, sin recursos externos) */
'use strict';
window.P70 = window.P70 || {};

P70.APP_NAME = 'FORJA';
P70.APP_VERSION = '1.3.1';
P70.PROGRAM_START = null; // se define con la fecha de inicio elegida en el asistente
P70.CYCLE1_START = null;

P70.LOAD_TYPES = {
  total:   { label: 'Peso total de barra', short: 'total' },
  side:    { label: 'Peso por lado', short: '/lado' },
  db:      { label: 'Peso por mancuerna', short: '/manc.' },
  machine: { label: 'Peso de máquina', short: 'máq.' },
  bw:      { label: 'Peso corporal', short: 'PC' },
  assist:  { label: 'Peso de asistencia', short: 'asist.' },
  time:    { label: 'Tiempo (segundos)', short: 's' }
};

/* ---------------- Grupos musculares ---------------- */
P70.GROUPS = [
  { id: 'pecho', name: 'Pecho' }, { id: 'espalda', name: 'Espalda' }, { id: 'hombro', name: 'Hombro' },
  { id: 'biceps', name: 'Bíceps' }, { id: 'triceps', name: 'Tríceps' }, { id: 'antebrazo', name: 'Antebrazo' },
  { id: 'cuadriceps', name: 'Cuádriceps' }, { id: 'femoral', name: 'Femoral' }, { id: 'gluteo', name: 'Glúteo' },
  { id: 'aductor', name: 'Aductores' }, { id: 'pantorrilla', name: 'Pantorrilla' }, { id: 'core', name: 'Abdomen / core' }
];
P70.GROUP_NAME = {}; P70.GROUPS.forEach(function (g) { P70.GROUP_NAME[g.id] = g.name; });

/* ---------------- Biblioteca de ejercicios ----------------
   x(id, nombre, grupo, [principales], [secundarios], tipoCarga, equipo, región, extras)
   Extras: c = básico/compuesto, ps = por lado, h = apto para casa (solo peso corporal), a = alias para el lector de PDF */
function x(id, name, group, p, s, lt, eq, rg, o) {
  o = o || {};
  return { id: id, name: name, group: group, muscles: [p, s], loadType: lt, equip: eq, region: rg, compound: !!o.c, perSide: !!o.ps, home: !!o.h, alias: o.a || [] };
}
P70.LIBRARY = [
  // Pecho
  x('press_plano', 'Press plano con barra', 'pecho', ['chest'], ['delts_f', 'triceps'], 'side', 'barbell', 'upper', { c: 1, a: ['press banca', 'bench press', 'press de banca', 'press plano'] }),
  x('press_inclinado', 'Press inclinado con barra', 'pecho', ['chest', 'delts_f'], ['triceps'], 'side', 'barbell', 'upper', { c: 1, a: ['press inclinado', 'incline bench'] }),
  x('press_declinado', 'Press declinado con barra', 'pecho', ['chest'], ['triceps'], 'side', 'barbell', 'upper', { c: 1, a: ['press declinado'] }),
  x('press_plano_mancuernas', 'Press plano con mancuernas', 'pecho', ['chest'], ['delts_f', 'triceps'], 'db', 'dumbbell', 'upper', { c: 1, a: ['press mancuernas', 'dumbbell press'] }),
  x('press_inclinado_mancuernas', 'Press inclinado con mancuernas', 'pecho', ['chest', 'delts_f'], ['triceps'], 'db', 'dumbbell', 'upper', { c: 1, a: ['press inclinado mancuernas'] }),
  x('press_maquina_pecho', 'Press de pecho en máquina', 'pecho', ['chest'], ['delts_f', 'triceps'], 'machine', 'machine', 'upper', { c: 1, a: ['chest press', 'press maquina'] }),
  x('press_inclinado_smith', 'Press inclinado en Smith', 'pecho', ['chest', 'delts_f'], ['triceps'], 'side', 'smith', 'upper', { c: 1, a: ['smith inclinado'] }),
  x('aperturas_mancuernas', 'Aperturas con mancuernas', 'pecho', ['chest'], ['delts_f'], 'db', 'dumbbell', 'upper', { a: ['aperturas', 'flyes', 'flys'] }),
  x('aperturas_polea', 'Aperturas en polea (cruce)', 'pecho', ['chest'], ['delts_f'], 'machine', 'machine', 'upper', { a: ['cruce de poleas', 'crossover', 'cable fly'] }),
  x('aperturas_polea_baja', 'Aperturas en polea baja', 'pecho', ['chest', 'delts_f'], [], 'machine', 'machine', 'upper', { a: ['polea baja aperturas'] }),
  x('pec_deck', 'Pec deck', 'pecho', ['chest'], ['delts_f'], 'machine', 'machine', 'upper', { a: ['peck deck', 'contractora', 'mariposa'] }),
  x('fondos_paralelas', 'Fondos en paralelas', 'pecho', ['chest', 'triceps'], ['delts_f'], 'bw', 'bodyweight', 'upper', { c: 1, a: ['fondos', 'dips'] }),
  x('fondos', 'Fondos asistidos', 'pecho', ['chest', 'triceps'], ['delts_f'], 'assist', 'assist', 'upper', { c: 1, a: ['fondos asistidos', 'dips asistidos'] }),
  x('flexiones', 'Flexiones', 'pecho', ['chest'], ['triceps', 'delts_f'], 'bw', 'bodyweight', 'upper', { c: 1, h: 1, a: ['lagartijas', 'push ups', 'pushups'] }),
  x('flexiones_pies_elevados', 'Flexiones con pies elevados', 'pecho', ['chest', 'delts_f'], ['triceps'], 'bw', 'bodyweight', 'upper', { h: 1, a: ['flexiones declinadas'] }),
  x('flexiones_tempo', 'Flexiones tempo 3-1-1', 'pecho', ['chest'], ['triceps', 'delts_f'], 'bw', 'bodyweight', 'upper', { h: 1 }),
  x('flexiones_arqueras', 'Flexiones arqueras', 'pecho', ['chest'], ['triceps', 'delts_f'], 'bw', 'bodyweight', 'upper', { h: 1, ps: 1 }),
  x('pullover_mancuerna', 'Pullover con mancuerna', 'pecho', ['chest', 'lats'], [], 'db', 'dumbbell', 'upper', { a: ['pullover'] }),
  // Espalda
  x('dominadas', 'Dominadas', 'espalda', ['lats'], ['biceps', 'midback'], 'bw', 'bodyweight', 'upper', { c: 1, a: ['pull ups', 'chin ups', 'dominada'] }),
  x('dominadas_asistidas', 'Dominadas asistidas', 'espalda', ['lats'], ['biceps', 'midback'], 'assist', 'assist', 'upper', { c: 1, a: ['dominadas asistidas'] }),
  x('jalon_pecho', 'Jalón al pecho', 'espalda', ['lats'], ['biceps', 'midback'], 'machine', 'machine', 'upper', { c: 1, a: ['jalon', 'lat pulldown', 'polea al pecho', 'jalón'] }),
  x('jalon_neutro', 'Jalón al pecho agarre neutro', 'espalda', ['lats'], ['biceps', 'midback'], 'machine', 'machine', 'upper', { c: 1, a: ['jalon neutro', 'agarre neutro'] }),
  x('jalon_unilateral', 'Jalón unilateral en polea', 'espalda', ['lats'], ['biceps'], 'machine', 'machine', 'upper', { ps: 1 }),
  x('remo_barra', 'Remo con barra', 'espalda', ['midback', 'lats'], ['biceps', 'delts_r', 'lowerback'], 'side', 'barbell', 'upper', { c: 1, a: ['barbell row', 'remo inclinado con barra'] }),
  x('remo_unilateral', 'Remo unilateral con mancuerna', 'espalda', ['lats', 'midback'], ['biceps', 'delts_r'], 'db', 'dumbbell', 'upper', { c: 1, ps: 1, a: ['remo unilateral', 'remo con mancuerna', 'dumbbell row'] }),
  x('remo_pecho_apoyado', 'Remo con pecho apoyado', 'espalda', ['midback', 'lats'], ['delts_r', 'biceps'], 'machine', 'machine', 'upper', { c: 1, a: ['remo pecho apoyado', 'chest supported row'] }),
  x('remo_polea_baja', 'Remo en polea baja (sentado)', 'espalda', ['midback', 'lats'], ['biceps'], 'machine', 'machine', 'upper', { c: 1, a: ['remo sentado', 'seated row', 'remo gironda', 'remo polea'] }),
  x('remo_maquina', 'Remo en máquina', 'espalda', ['midback', 'lats'], ['biceps', 'delts_r'], 'machine', 'machine', 'upper', { c: 1, a: ['remo maquina'] }),
  x('remo_t', 'Remo en T', 'espalda', ['midback', 'lats'], ['biceps', 'lowerback'], 'side', 'plates', 'upper', { c: 1, a: ['t bar row', 'remo t'] }),
  x('pullover_polea', 'Pullover en polea (brazos rectos)', 'espalda', ['lats'], [], 'machine', 'machine', 'upper', { a: ['straight arm pulldown', 'pullover polea'] }),
  x('encogimientos', 'Encogimientos con mancuernas', 'espalda', ['traps'], [], 'db', 'dumbbell', 'upper', { a: ['shrugs', 'encogimientos'] }),
  x('hiperextensiones', 'Hiperextensiones', 'espalda', ['lowerback', 'glutes'], ['hamstrings'], 'bw', 'bodyweight', 'lower', { a: ['extensiones lumbares', 'back extension'] }),
  x('remo_invertido', 'Remo invertido bajo mesa firme', 'espalda', ['midback', 'lats'], ['biceps', 'delts_r'], 'bw', 'bodyweight', 'upper', { c: 1, h: 1, a: ['remo invertido', 'inverted row', 'australianas'] }),
  x('remo_toalla', 'Remo con toalla en marco de puerta', 'espalda', ['lats', 'midback'], ['biceps'], 'bw', 'bodyweight', 'upper', { h: 1, ps: 1 }),
  x('superman', 'Superman con pausa', 'espalda', ['lowerback', 'glutes'], ['midback'], 'bw', 'bodyweight', 'upper', { h: 1 }),
  x('ytw', 'Y-T-W boca abajo', 'espalda', ['delts_r', 'midback'], ['traps'], 'bw', 'bodyweight', 'upper', { h: 1 }),
  // Hombro
  x('press_militar', 'Press militar con barra', 'hombro', ['delts_f'], ['triceps', 'delts_s'], 'side', 'barbell', 'upper', { c: 1, a: ['press militar', 'overhead press', 'press de hombro con barra'] }),
  x('press_hombro_mancuernas', 'Press de hombro con mancuernas', 'hombro', ['delts_f', 'delts_s'], ['triceps'], 'db', 'dumbbell', 'upper', { c: 1, a: ['press hombro', 'press de hombro', 'shoulder press'] }),
  x('press_hombro_maquina', 'Press de hombro en máquina', 'hombro', ['delts_f', 'delts_s'], ['triceps'], 'machine', 'machine', 'upper', { c: 1, a: ['press hombro maquina'] }),
  x('press_arnold', 'Press Arnold', 'hombro', ['delts_f', 'delts_s'], ['triceps'], 'db', 'dumbbell', 'upper', { c: 1, a: ['arnold'] }),
  x('elevaciones_laterales', 'Elevaciones laterales', 'hombro', ['delts_s'], ['traps'], 'db', 'dumbbell', 'upper', { a: ['laterales', 'lateral raise', 'vuelos laterales'] }),
  x('laterales_polea', 'Elevaciones laterales en polea', 'hombro', ['delts_s'], [], 'machine', 'machine', 'upper', { ps: 1, a: ['laterales polea'] }),
  x('laterales_maquina', 'Elevaciones laterales en máquina', 'hombro', ['delts_s'], [], 'machine', 'machine', 'upper', { a: ['laterales maquina'] }),
  x('elevaciones_frontales', 'Elevaciones frontales', 'hombro', ['delts_f'], [], 'db', 'dumbbell', 'upper', { a: ['frontales', 'front raise'] }),
  x('reverse_pec_deck', 'Reverse pec deck', 'hombro', ['delts_r'], ['midback'], 'machine', 'machine', 'upper', { a: ['pec deck inverso', 'deltoide posterior maquina'] }),
  x('pajaros', 'Pájaros con mancuernas', 'hombro', ['delts_r'], ['midback'], 'db', 'dumbbell', 'upper', { a: ['pajaros', 'rear delt fly', 'posteriores'] }),
  x('face_pull', 'Face pull', 'hombro', ['delts_r', 'midback'], ['traps'], 'machine', 'machine', 'upper', { a: ['face pull', 'facepull'] }),
  x('remo_menton', 'Remo al mentón', 'hombro', ['delts_s', 'traps'], [], 'total', 'ezbar', 'upper', { a: ['upright row', 'remo al menton'] }),
  x('pike', 'Flexiones pike', 'hombro', ['delts_f', 'delts_s'], ['triceps'], 'bw', 'bodyweight', 'upper', { h: 1, a: ['pike push up'] }),
  x('lateral_iso', 'Elevación lateral isométrica contra pared', 'hombro', ['delts_s'], [], 'time', 'bodyweight', 'upper', { h: 1 }),
  // Bíceps
  x('curl_barra', 'Curl con barra', 'biceps', ['biceps'], ['forearms'], 'total', 'barbell', 'upper', { a: ['curl barra', 'barbell curl'] }),
  x('curl_barra_z', 'Curl con barra Z', 'biceps', ['biceps'], ['forearms'], 'total', 'ezbar', 'upper', { a: ['curl z', 'curl barra z'] }),
  x('curl_mancuernas', 'Curl alterno con mancuernas', 'biceps', ['biceps'], ['forearms'], 'db', 'dumbbell', 'upper', { a: ['curl alterno', 'curl mancuernas', 'curl de biceps'] }),
  x('curl_inclinado', 'Curl inclinado', 'biceps', ['biceps'], ['forearms'], 'db', 'dumbbell', 'upper', { a: ['curl inclinado'] }),
  x('curl_martillo', 'Curl martillo', 'biceps', ['biceps', 'forearms'], [], 'db', 'dumbbell', 'upper', { a: ['martillo', 'hammer curl'] }),
  x('curl_predicador', 'Curl predicador (Scott)', 'biceps', ['biceps'], [], 'machine', 'machine', 'upper', { a: ['predicador', 'scott', 'preacher'] }),
  x('curl_polea', 'Curl en polea', 'biceps', ['biceps'], [], 'machine', 'machine', 'upper', { a: ['curl polea', 'cable curl'] }),
  x('curl_concentrado', 'Curl concentrado', 'biceps', ['biceps'], [], 'db', 'dumbbell', 'upper', { ps: 1, a: ['concentrado'] }),
  x('curl_toalla', 'Curl isométrico con toalla', 'biceps', ['biceps'], ['forearms'], 'time', 'bodyweight', 'upper', { h: 1 }),
  // Tríceps
  x('extension_triceps_polea', 'Extensión de tríceps en polea', 'triceps', ['triceps'], [], 'machine', 'machine', 'upper', { a: ['extension triceps', 'pushdown', 'jalon triceps', 'triceps polea'] }),
  x('extension_cuerda', 'Extensión de tríceps con cuerda', 'triceps', ['triceps'], [], 'machine', 'machine', 'upper', { a: ['cuerda', 'rope pushdown'] }),
  x('press_frances', 'Press francés', 'triceps', ['triceps'], [], 'total', 'ezbar', 'upper', { a: ['frances', 'skull crusher', 'rompecraneos'] }),
  x('extension_sobre_cabeza', 'Extensión sobre la cabeza con mancuerna', 'triceps', ['triceps'], [], 'db', 'dumbbell', 'upper', { a: ['extension sobre la cabeza', 'overhead extension', 'copa'] }),
  x('extension_overhead_polea', 'Extensión sobre la cabeza en polea', 'triceps', ['triceps'], [], 'machine', 'machine', 'upper', { a: ['overhead polea'] }),
  x('patada_triceps', 'Patada de tríceps', 'triceps', ['triceps'], [], 'db', 'dumbbell', 'upper', { ps: 1, a: ['patada', 'kickback'] }),
  x('press_cerrado', 'Press cerrado con barra', 'triceps', ['triceps', 'chest'], ['delts_f'], 'side', 'barbell', 'upper', { c: 1, a: ['press cerrado', 'close grip'] }),
  x('fondos_banco', 'Fondos en banco o silla', 'triceps', ['triceps'], ['chest', 'delts_f'], 'bw', 'bodyweight', 'upper', { h: 1, a: ['fondos en banco', 'bench dips', 'fondos en silla'] }),
  x('flexiones_diamante', 'Flexiones diamante', 'triceps', ['triceps'], ['chest'], 'bw', 'bodyweight', 'upper', { h: 1, a: ['diamante'] }),
  // Antebrazo
  x('curl_muneca', 'Curl de muñeca', 'antebrazo', ['forearms'], [], 'db', 'dumbbell', 'upper', { a: ['curl muñeca', 'wrist curl'] }),
  x('curl_muneca_inverso', 'Curl de muñeca inverso', 'antebrazo', ['forearms'], [], 'db', 'dumbbell', 'upper'),
  x('curl_inverso', 'Curl inverso con barra', 'antebrazo', ['forearms', 'biceps'], [], 'total', 'barbell', 'upper', { a: ['curl inverso', 'reverse curl'] }),
  x('paseo_granjero', 'Paseo del granjero', 'antebrazo', ['forearms', 'traps'], ['abs'], 'db', 'dumbbell', 'upper', { a: ['granjero', 'farmer walk'] }),
  // Cuádriceps
  x('sentadilla', 'Sentadilla con barra', 'cuadriceps', ['quads', 'glutes'], ['adductors', 'lowerback'], 'side', 'barbell', 'lower', { c: 1, a: ['sentadilla', 'squat', 'back squat', 'sentadilla libre'] }),
  x('sentadilla_frontal', 'Sentadilla frontal', 'cuadriceps', ['quads'], ['glutes', 'abs'], 'side', 'barbell', 'lower', { c: 1, a: ['front squat', 'sentadilla frontal'] }),
  x('hack_squat', 'Hack squat', 'cuadriceps', ['quads', 'glutes'], ['adductors'], 'machine', 'machine', 'lower', { c: 1, a: ['hack', 'sentadilla hack'] }),
  x('prensa_45', 'Prensa 45°', 'cuadriceps', ['quads', 'glutes'], ['adductors', 'hamstrings'], 'side', 'plates', 'lower', { c: 1, a: ['prensa', 'leg press', 'prensa de piernas'] }),
  x('sentadilla_smith', 'Sentadilla en Smith', 'cuadriceps', ['quads', 'glutes'], ['adductors'], 'side', 'smith', 'lower', { c: 1, a: ['smith sentadilla'] }),
  x('sentadilla_goblet', 'Sentadilla goblet', 'cuadriceps', ['quads', 'glutes'], ['adductors'], 'db', 'dumbbell', 'lower', { c: 1, a: ['goblet'] }),
  x('sentadilla_bulgara', 'Sentadilla búlgara', 'cuadriceps', ['quads', 'glutes'], ['adductors', 'hamstrings'], 'db', 'dumbbell', 'lower', { c: 1, ps: 1, a: ['bulgara', 'bulgarian split squat', 'split squat'] }),
  x('zancadas', 'Zancadas caminando', 'cuadriceps', ['quads', 'glutes'], ['hamstrings', 'adductors'], 'db', 'dumbbell', 'lower', { c: 1, ps: 1, a: ['zancadas', 'lunges', 'estocadas'] }),
  x('step_up', 'Subida al cajón', 'cuadriceps', ['quads', 'glutes'], [], 'db', 'dumbbell', 'lower', { c: 1, ps: 1, a: ['step up', 'subida al banco'] }),
  x('extension_cuadriceps', 'Extensión de cuádriceps', 'cuadriceps', ['quads'], [], 'machine', 'machine', 'lower', { a: ['extension de piernas', 'leg extension', 'extensiones', 'extension cuadriceps'] }),
  x('sentadilla_tempo', 'Sentadilla tempo 3-1-1 (peso corporal)', 'cuadriceps', ['quads', 'glutes'], ['adductors'], 'bw', 'bodyweight', 'lower', { h: 1, a: ['sentadilla peso corporal', 'sentadilla libre sin peso'] }),
  x('bulgara_casa', 'Sentadilla búlgara en silla (peso corporal)', 'cuadriceps', ['quads', 'glutes'], ['adductors', 'hamstrings'], 'bw', 'bodyweight', 'lower', { h: 1, ps: 1 }),
  x('zancada_1y12', 'Zancada atrás con 1½ repetición', 'cuadriceps', ['quads', 'glutes'], ['hamstrings'], 'bw', 'bodyweight', 'lower', { h: 1, ps: 1 }),
  x('sissy', 'Sissy squat asistida', 'cuadriceps', ['quads'], [], 'bw', 'bodyweight', 'lower', { h: 1, a: ['sissy'] }),
  x('sentadilla_salto', 'Sentadilla con salto', 'cuadriceps', ['quads', 'glutes'], ['calves'], 'bw', 'bodyweight', 'lower', { h: 1, a: ['jump squat'] }),
  x('isometrica_pared', 'Sentadilla isométrica en pared', 'cuadriceps', ['quads'], ['glutes'], 'time', 'bodyweight', 'lower', { h: 1, a: ['wall sit', 'silla en pared'] }),
  // Femoral
  x('peso_muerto', 'Peso muerto convencional', 'femoral', ['glutes', 'hamstrings', 'lowerback'], ['quads', 'traps', 'midback'], 'side', 'barbell', 'lower', { c: 1, a: ['peso muerto', 'deadlift'] }),
  x('peso_muerto_rumano', 'Peso muerto rumano', 'femoral', ['hamstrings', 'glutes'], ['lowerback'], 'side', 'barbell', 'lower', { c: 1, a: ['rumano', 'rdl', 'romanian deadlift', 'peso muerto rumano'] }),
  x('rumano_mancuernas', 'Peso muerto rumano con mancuernas', 'femoral', ['hamstrings', 'glutes'], ['lowerback'], 'db', 'dumbbell', 'lower', { c: 1, a: ['rumano mancuernas'] }),
  x('curl_femoral_sentado', 'Curl femoral sentado', 'femoral', ['hamstrings'], [], 'machine', 'machine', 'lower', { a: ['femoral sentado', 'seated leg curl'] }),
  x('curl_femoral_acostado', 'Curl femoral acostado', 'femoral', ['hamstrings'], [], 'machine', 'machine', 'lower', { a: ['femoral acostado', 'lying leg curl', 'curl femoral', 'femoral'] }),
  x('curl_femoral_pie', 'Curl femoral de pie', 'femoral', ['hamstrings'], [], 'machine', 'machine', 'lower', { ps: 1 }),
  x('buenos_dias', 'Buenos días con barra', 'femoral', ['hamstrings', 'lowerback'], ['glutes'], 'side', 'barbell', 'lower', { c: 1, a: ['good morning', 'buenos dias'] }),
  x('nordico', 'Curl nórdico (excéntrico asistido)', 'femoral', ['hamstrings'], [], 'bw', 'bodyweight', 'lower', { h: 1, a: ['nordico', 'nordic curl'] }),
  x('curl_femoral_toalla', 'Curl femoral deslizante con toalla', 'femoral', ['hamstrings'], ['glutes'], 'bw', 'bodyweight', 'lower', { h: 1 }),
  x('rumano_unilateral', 'Peso muerto rumano a una pierna', 'femoral', ['hamstrings', 'glutes'], ['lowerback'], 'bw', 'bodyweight', 'lower', { h: 1, ps: 1, a: ['rumano a una pierna', 'single leg rdl'] }),
  // Glúteo
  x('hip_thrust', 'Hip thrust con barra', 'gluteo', ['glutes'], ['hamstrings'], 'side', 'barbell', 'lower', { c: 1, a: ['hip thrust', 'empuje de cadera'] }),
  x('puente_gluteo', 'Puente de glúteo', 'gluteo', ['glutes'], ['hamstrings'], 'bw', 'bodyweight', 'lower', { h: 1, a: ['puente', 'glute bridge'] }),
  x('patada_gluteo_polea', 'Patada de glúteo en polea', 'gluteo', ['glutes'], [], 'machine', 'machine', 'lower', { ps: 1, a: ['patada de gluteo', 'kickback gluteo'] }),
  x('abduccion_maquina', 'Abducción en máquina', 'gluteo', ['glutes'], [], 'machine', 'machine', 'lower', { a: ['abductores', 'abduccion'] }),
  x('desplante_largo', 'Desplante largo', 'gluteo', ['glutes', 'quads'], ['hamstrings', 'adductors'], 'db', 'dumbbell', 'lower', { c: 1, ps: 1, a: ['desplante', 'desplantes'] }),
  x('desplante_pausa', 'Desplante largo con pausa (peso corporal)', 'gluteo', ['glutes', 'quads'], ['hamstrings'], 'bw', 'bodyweight', 'lower', { h: 1, ps: 1 }),
  x('peso_muerto_sumo', 'Peso muerto sumo', 'gluteo', ['glutes', 'adductors', 'hamstrings'], ['quads', 'lowerback'], 'side', 'barbell', 'lower', { c: 1, a: ['sumo deadlift', 'peso muerto sumo'] }),
  // Aductores
  x('aductores', 'Aductores en máquina', 'aductor', ['adductors'], [], 'machine', 'machine', 'lower', { a: ['aductores', 'adductor'] }),
  x('sentadilla_sumo', 'Sentadilla sumo con mancuerna', 'aductor', ['adductors', 'glutes', 'quads'], [], 'db', 'dumbbell', 'lower', { c: 1, a: ['sentadilla sumo', 'sumo squat'] }),
  x('copenhague', 'Plancha Copenhague', 'aductor', ['adductors'], ['obliques'], 'time', 'bodyweight', 'lower', { h: 1, ps: 1, a: ['copenhague', 'copenhagen'] }),
  // Pantorrilla
  x('gemelos', 'Elevación de gemelos de pie', 'pantorrilla', ['calves'], [], 'machine', 'machine', 'lower', { a: ['gemelos', 'pantorrilla', 'calf raise', 'pantorrillas', 'elevacion de gemelos'] }),
  x('gemelos_sentado', 'Elevación de gemelos sentado', 'pantorrilla', ['calves'], [], 'machine', 'machine', 'lower', { a: ['gemelos sentado', 'soleo'] }),
  x('gemelos_prensa', 'Gemelos en prensa', 'pantorrilla', ['calves'], [], 'machine', 'machine', 'lower', { a: ['gemelos prensa'] }),
  x('gemelos_unilateral', 'Gemelos a una pierna en escalón', 'pantorrilla', ['calves'], [], 'bw', 'bodyweight', 'lower', { h: 1, ps: 1 }),
  // Core
  x('plancha', 'Plancha abdominal', 'core', ['abs'], ['obliques'], 'time', 'bodyweight', 'core', { h: 1, a: ['plancha', 'plank'] }),
  x('plancha_lateral', 'Plancha lateral', 'core', ['obliques'], ['abs'], 'time', 'bodyweight', 'core', { h: 1, ps: 1, a: ['plancha lateral', 'side plank'] }),
  x('crunch', 'Crunch abdominal', 'core', ['abs'], [], 'bw', 'bodyweight', 'core', { h: 1, a: ['crunch', 'abdominales', 'encogimientos abdominales'] }),
  x('crunch_polea', 'Crunch en polea', 'core', ['abs'], [], 'machine', 'machine', 'core', { a: ['crunch polea', 'cable crunch'] }),
  x('elevacion_piernas', 'Elevación de piernas', 'core', ['abs'], ['obliques'], 'bw', 'bodyweight', 'core', { h: 1, a: ['elevacion de piernas', 'leg raise'] }),
  x('elevacion_piernas_colgado', 'Elevación de piernas colgado', 'core', ['abs'], ['obliques'], 'bw', 'bodyweight', 'core', { a: ['hanging leg raise', 'colgado'] }),
  x('rueda_abdominal', 'Rueda abdominal', 'core', ['abs'], ['obliques'], 'bw', 'bodyweight', 'core', { a: ['rueda', 'ab wheel'] }),
  x('pallof', 'Press Pallof', 'core', ['obliques', 'abs'], [], 'machine', 'machine', 'core', { ps: 1, a: ['pallof'] }),
  x('lenador', 'Leñador en polea', 'core', ['obliques'], ['abs'], 'machine', 'machine', 'core', { ps: 1, a: ['leñador', 'woodchopper'] }),
  x('giros_rusos', 'Giros rusos', 'core', ['obliques'], ['abs'], 'bw', 'bodyweight', 'core', { h: 1, a: ['russian twist', 'giros rusos'] }),
  x('dead_bug', 'Dead bug', 'core', ['abs'], ['obliques'], 'bw', 'bodyweight', 'core', { h: 1, ps: 1, a: ['dead bug'] }),
  x('hollow', 'Hollow body hold', 'core', ['abs'], [], 'time', 'bodyweight', 'core', { h: 1, a: ['hollow'] }),
  x('plancha_toques', 'Plancha con toques de hombro', 'core', ['abs', 'obliques'], ['delts_f'], 'bw', 'bodyweight', 'core', { h: 1, ps: 1 }),
  x('escaladores', 'Escaladores', 'core', ['abs'], ['quads'], 'time', 'bodyweight', 'core', { h: 1, a: ['mountain climbers', 'escaladores'] })
];
P70.LIB = {}; P70.LIBRARY.forEach(function (e) { P70.LIB[e.id] = e; });
P70.COMPOUND_IDS = P70.LIBRARY.filter(function (e) { return e.compound; }).map(function (e) { return e.id; });

/* Tipos de semana */
P70.PHASES = {
  1: { name: 'Readaptación', rir: '3-4', rirMin: 3, setsRule: 'two', goal: 'Volver a moverte con técnica limpia y terminar con energía de sobra.',
       tips: ['Dos series efectivas por ejercicio.', 'Deja 3-4 repeticiones en reserva.', 'Prioriza técnica y movilidad.', 'No entrenes al fallo.'] },
  2: { name: 'Recuperación', rir: '3', rirMin: 3, setsRule: 'twoThree', goal: 'Recuperar capacidad de trabajo: sube cargas solo si la técnica es sólida.',
       tips: ['Dos o tres series por ejercicio, sin superar las programadas.', 'Deja 3 repeticiones en reserva.', 'Incrementa cargas solo cuando sea conveniente.'] },
  3: { name: 'Hipertrofia · progresión', rir: '2-3', rirMin: 2, setsRule: 'full', goal: 'Sumar estímulo con sobrecarga progresiva: más repeticiones o más carga.',
       tips: ['Completa las series establecidas.', 'Deja 2-3 repeticiones en reserva.', 'Aplica sobrecarga progresiva.'] },
  4: { name: 'Consolidación', rir: '1-2', rirMin: 1, setsRule: 'full', goal: 'Consolidar lo ganado: mejora cargas o repeticiones sin buscar máximos.',
       tips: ['Completa las series establecidas.', 'Deja 1-2 repeticiones en reserva.', 'Mejora cargas o repeticiones.', 'No hagas pruebas de peso máximo.'] },
  5: { name: 'Fuerza', rir: '2', rirMin: 2, setsRule: 'full', strength: true, goal: 'Fuerza: en los ejercicios básicos, menos repeticiones con más carga y descansos largos.',
       tips: ['Básicos: 5-8 repeticiones (6-8 por lado en unilaterales), descanso de 150-180 s.', 'Aislamientos: mismo rango de siempre.', 'Deja 2 repeticiones en reserva; sin pruebas de máximo.', 'La técnica manda: si se rompe, baja la carga.'] },
  6: { name: 'Descarga', rir: '4', rirMin: 4, setsRule: 'deload', goal: 'Recuperar: la mitad de las series y cargas más ligeras para llegar fresco al siguiente ciclo.',
       tips: ['La mitad de las series programadas (redondeado hacia arriba).', 'Cargas aprox. 10-20% más ligeras que la semana anterior.', 'Deja unas 4 repeticiones en reserva.', 'No busques récords: sal mejor de lo que entraste.'] }
};
P70.PHASE_ORDER = [1, 2, 3, 4, 5, 6];
P70.RETURN_PLAN = [1, 2, 3, 4];
P70.STD_PLAN = [3, 4, 5, 6];

P70.CARDIO = {
  costal: { label: 'Costal de boxeo', desc: '5 rounds de 2 min · 1 min de recuperación activa · intensidad moderada.',
    phases: (function () { var p = []; for (var i = 1; i <= 5; i++) { p.push({ label: 'Round ' + i, secs: 120, kind: 'work', round: i }); p.push({ label: 'Recuperación activa', secs: 60, kind: 'rest', round: i }); } return p; })() },
  airbike: { label: 'Air Bike', desc: '3 min suaves · 10 min moderados · 2 min suaves.',
    phases: [{ label: 'Suave', secs: 180, kind: 'rest' }, { label: 'Moderado', secs: 600, kind: 'work' }, { label: 'Suave', secs: 120, kind: 'rest' }] }
};

P70.DEFAULT_HABITS = [
  { id: 'creatina', label: 'Creatina', time: '7:00 am', cat: 'supp' },
  { id: 'desayuno', label: 'Desayuno', time: '7:30 am', cat: 'meal' },
  { id: 'colacion_am', label: 'Colación matutina', time: '10:30 am', cat: 'meal' },
  { id: 'comida', label: 'Comida', time: '1:00 pm', cat: 'meal' },
  { id: 'colacion_pre', label: 'Colación preentrenamiento', time: '5:30 pm', cat: 'meal', naOnRest: true },
  { id: 'entreno', label: 'Entrenamiento programado', time: '7:00 pm', cat: 'training', trainingOnly: true },
  { id: 'batido', label: 'Batido de proteína', time: 'Al terminar', cat: 'meal', naOnRest: true },
  { id: 'cena', label: 'Cena', time: '9:30 pm', cat: 'meal' },
  { id: 'agua', label: 'Agua (2-3 litros)', time: 'Todo el día', cat: 'other' },
  { id: 'dormir', label: 'Dormir', time: '11:00 pm', cat: 'sleep' }
];

P70.DEFAULT_SETTINGS = {
  defaultUnit: 'kg', barWeight: 20, barConfirmed: false, restDefault: 90, autoRest: true, sound: true,
  targetWeight: null, streakThreshold: 80, cyclePlan: [3, 4, 5, 6], startDate: null, tone: 'guerrero', userName: ''
};

/* ---------------- Rutinas de ejemplo ---------------- */
function d(dow, name, groups, cardio, mobility, exs) { return { dow: dow, name: name, groups: groups, cardio: cardio, mobility: mobility, exercises: exs }; }
var MOB_UP = '5-8 min: círculos de hombro, rotación torácica, aperturas sin peso, muñecas y escápulas.';
var MOB_LO = '5-8 min: tobillos, cadera, sentadilla profunda asistida y femorales.';
P70.PRESETS = {
  torso_pierna: { name: 'Torso / Pierna · 4 días', desc: 'Lunes, martes, jueves y viernes.', days: [
    d(1, 'Torso A', ['pecho', 'espalda', 'hombro', 'biceps', 'triceps'], false, MOB_UP, [['press_plano', 3, '6-10', 150], ['remo_barra', 3, '8-10', 120], ['press_hombro_mancuernas', 3, '8-12', 90], ['jalon_pecho', 3, '10-12', 90], ['curl_mancuernas', 2, '10-12', 60], ['extension_triceps_polea', 2, '10-12', 60]]),
    d(2, 'Pierna A', ['cuadriceps', 'femoral', 'pantorrilla', 'core'], false, MOB_LO, [['sentadilla', 3, '6-10', 150], ['peso_muerto_rumano', 3, '8-10', 120], ['prensa_45', 3, '10-12', 120], ['curl_femoral_acostado', 3, '10-12', 75], ['gemelos', 3, '12-15', 60], ['plancha', 3, '30-45', 60]]),
    d(4, 'Torso B', ['pecho', 'espalda', 'hombro', 'biceps', 'triceps'], true, MOB_UP, [['press_inclinado_mancuernas', 3, '8-12', 120], ['remo_polea_baja', 3, '10-12', 90], ['elevaciones_laterales', 3, '12-15', 60], ['dominadas_asistidas', 3, '8-12', 90], ['curl_martillo', 2, '10-12', 60], ['press_frances', 2, '10-12', 60]]),
    d(5, 'Pierna B', ['cuadriceps', 'gluteo', 'femoral', 'core'], true, MOB_LO, [['hack_squat', 3, '8-12', 120], ['hip_thrust', 3, '8-12', 120], ['sentadilla_bulgara', 3, '8-10', 90], ['curl_femoral_sentado', 3, '10-12', 75], ['gemelos_sentado', 3, '12-15', 60], ['elevacion_piernas', 3, '10-15', 60]])] },
  ppl: { name: 'Empuje / Jalón / Pierna · 3 días', desc: 'Lunes, miércoles y viernes.', days: [
    d(1, 'Empuje', ['pecho', 'hombro', 'triceps'], false, MOB_UP, [['press_plano', 3, '6-10', 150], ['press_inclinado_mancuernas', 3, '8-12', 120], ['press_hombro_mancuernas', 3, '8-12', 90], ['elevaciones_laterales', 3, '12-15', 60], ['aperturas_polea', 2, '12-15', 60], ['extension_cuerda', 3, '10-12', 60]]),
    d(3, 'Jalón', ['espalda', 'biceps', 'hombro'], false, MOB_UP, [['jalon_pecho', 3, '8-12', 120], ['remo_barra', 3, '8-10', 120], ['remo_unilateral', 3, '10', 90], ['face_pull', 3, '12-15', 60], ['curl_barra_z', 3, '10-12', 60], ['curl_martillo', 2, '10-12', 60]]),
    d(5, 'Pierna', ['cuadriceps', 'femoral', 'gluteo', 'pantorrilla', 'core'], true, MOB_LO, [['sentadilla', 3, '6-10', 150], ['peso_muerto_rumano', 3, '8-10', 120], ['prensa_45', 3, '10-12', 120], ['curl_femoral_acostado', 3, '10-12', 75], ['gemelos', 3, '12-15', 60], ['crunch_polea', 3, '12-15', 60]])] },
  full_body: { name: 'Cuerpo completo · 3 días', desc: 'Lunes, miércoles y viernes. Ideal para empezar.', days: [
    d(1, 'Cuerpo completo A', ['cuadriceps', 'pecho', 'espalda', 'hombro', 'core'], false, MOB_LO, [['sentadilla_goblet', 3, '8-12', 120], ['press_plano_mancuernas', 3, '8-12', 120], ['jalon_pecho', 3, '10-12', 90], ['elevaciones_laterales', 2, '12-15', 60], ['plancha', 3, '30-45', 60]]),
    d(3, 'Cuerpo completo B', ['femoral', 'pecho', 'espalda', 'biceps', 'triceps'], false, MOB_UP, [['rumano_mancuernas', 3, '8-12', 120], ['press_maquina_pecho', 3, '10-12', 90], ['remo_polea_baja', 3, '10-12', 90], ['curl_mancuernas', 2, '10-12', 60], ['extension_triceps_polea', 2, '10-12', 60]]),
    d(5, 'Cuerpo completo C', ['cuadriceps', 'gluteo', 'hombro', 'espalda', 'core'], true, MOB_LO, [['prensa_45', 3, '10-12', 120], ['hip_thrust', 3, '8-12', 120], ['press_hombro_maquina', 3, '10-12', 90], ['remo_maquina', 3, '10-12', 90], ['elevacion_piernas', 3, '10-15', 60]])] },
  project75: { name: 'Rutina PROJECT 75 · 4 días', desc: 'Miércoles, jueves, sábado y domingo.', days: [
    d(3, 'Pierna anterior y abdomen', ['cuadriceps', 'aductor', 'pantorrilla', 'core'], false, '5-8 min: tobillos, cadera y sentadilla profunda asistida.', [['hack_squat', 3, '8-12', 120], ['prensa_45', 3, '10-12', 120], ['sentadilla_bulgara', 3, '8-10', 120], ['extension_cuadriceps', 3, '12-15', 60], ['aductores', 2, '12-15', 60], ['gemelos', 3, '12-15', 60], ['plancha', 3, '30-45', 60]]),
    d(4, 'Pecho, hombro y tríceps', ['pecho', 'hombro', 'triceps'], true, MOB_UP, [['press_inclinado', 3, '8-10', 120], ['press_plano', 3, '8-10', 120], ['pec_deck', 3, '12-15', 60], ['fondos', 2, '8-12', 90], ['press_hombro_mancuernas', 2, '10-12', 90], ['elevaciones_laterales', 3, '12-15', 60], ['extension_triceps_polea', 2, '10-15', 60]]),
    d(6, 'Espalda, hombro y bíceps', ['espalda', 'hombro', 'biceps'], true, '5-8 min: círculos de hombro, rotación torácica, retracciones escapulares y cadera.', [['jalon_neutro', 3, '8-12', 120], ['remo_pecho_apoyado', 3, '10-12', 120], ['remo_unilateral', 3, '10', 90], ['reverse_pec_deck', 2, '12-15', 60], ['elevaciones_laterales', 3, '12-15', 60], ['curl_inclinado', 3, '10-12', 60], ['curl_martillo', 2, '10-12', 60]]),
    d(0, 'Pierna posterior y abdomen', ['femoral', 'gluteo', 'pantorrilla', 'core'], false, '5-8 min: cadera, femorales y rotación torácica.', [['peso_muerto_rumano', 3, '8-10', 120], ['curl_femoral_sentado', 3, '10-12', 90], ['desplante_largo', 3, '10', 120], ['curl_femoral_acostado', 2, '12-15', 60], ['gemelos', 3, '12-15', 60], ['pallof', 2, '12', 60], ['elevacion_piernas', 3, '10-15', 60]])] }
};
P70.WARM_BY_GROUP = function (groups) {
  var lower = ['cuadriceps', 'femoral', 'gluteo', 'aductor', 'pantorrilla'];
  var hasLo = groups.some(function (g) { return lower.indexOf(g) >= 0; });
  var hasUp = groups.some(function (g) { return lower.indexOf(g) < 0 && g !== 'core'; });
  if (hasLo && hasUp) return '5-8 min: tobillos, cadera, rotación torácica y círculos de hombro.';
  return hasLo ? MOB_LO : MOB_UP;
};

/* ---------------- Preguntas y respuestas ---------------- */
P70.DEFAULT_FAQ = [
  { id: 'f1', cat: 'Programa', q: '¿Qué significa RIR?', a: 'Repeticiones en reserva: las que aún podrías hacer con buena técnica al terminar la serie. RIR 3 = te quedaban 3 repeticiones limpias. Es opcional anotarlo, pero mejora las sugerencias de carga.' },
  { id: 'f2', cat: 'Programa', q: '¿Cómo funcionan los ciclos?', a: 'Cada ciclo dura 4 semanas y cada semana tiene un tipo. Si vienes de una pausa, el primer ciclo es de retorno: Readaptación → Recuperación → Hipertrofia → Consolidación. Después, por defecto: Hipertrofia → Consolidación → Fuerza → Descarga. Se cambia en Ajustes → Ciclos.' },
  { id: 'f3', cat: 'Programa', q: '¿Cuándo subo de peso?', a: 'Cuando completas todas las series en el tope del rango de repeticiones, con buena técnica y el RIR de la semana. La app lo sugiere, pero nunca cambia tus pesos sola.' },
  { id: 'f4', cat: 'Programa', q: '¿Qué cambia en una semana de fuerza?', a: 'En los ejercicios básicos el rango baja a 5-8 repeticiones (6-8 por lado en unilaterales), con más carga y descansos de 150-180 s. Los aislamientos mantienen su rango.' },
  { id: 'f5', cat: 'Programa', q: '¿Qué es una semana de descarga?', a: 'Una semana de recuperación: la mitad de las series, cargas 10-20% más ligeras y RIR de 4.' },
  { id: 'f6', cat: 'Rutina', q: '¿Puedo cambiar mi rutina después?', a: 'Sí. Ajustes → Editar rutina para cambios puntuales, o Ajustes → Volver a configurar para rehacerla con el asistente. Tu historial no cambia.' },
  { id: 'f7', cat: 'Rutina', q: '¿Cómo importo mi rutina desde un PDF?', a: 'En el asistente elige "Importar PDF o texto". Funciona con PDFs que tengan texto seleccionable (exportados de Word, Excel o apps). Las fotos o escaneos no se pueden leer: en ese caso copia el texto y pégalo. Siempre revisa lo detectado antes de guardar.' },
  { id: 'f8', cat: 'Registro', q: '¿Cómo anoto el peso con barra?', a: 'Con "Peso por lado" anota solo los discos de un lado; la app suma 2 × lado + barra. Confirma el peso de tu barra en Ajustes.' },
  { id: 'f9', cat: 'Registro', q: '¿Y si la máquina está ocupada?', a: 'Toca "Sustituir" y escribe el ejercicio que hiciste. El registro conserva el programado.' },
  { id: 'f10', cat: 'Hábitos', q: '¿Qué significa N/A?', a: 'No aplica: el elemento sale del porcentaje de ese día.' },
  { id: 'f11', cat: 'App', q: '¿Puedo cambiar el tono de las frases?', a: 'Sí, en Ajustes → Tono de las frases. Afecta la frase del día y la tarjeta para redes.' },
  { id: 'f12', cat: 'App', q: '¿Mis datos se pueden perder?', a: 'Se guardan solo en este dispositivo. Se pierden si borras el ícono de la pantalla de inicio. Exporta un respaldo cada semana.' }
];

/* ---------------- Manual de usuario ---------------- */
P70.MANUAL = [
  { t: 'Primeros pasos', b: ['La primera vez, el asistente te guía para crear tu rutina: días, ejercicios por grupo muscular, series, repeticiones y descansos.', 'Puedes empezar con una rutina de ejemplo, importarla desde un PDF o texto, o armarla desde cero.', 'Abre la app siempre desde el ícono de la pantalla de inicio.', 'Exporta un respaldo cada semana (menú ☰ → Exportar respaldo).'] },
  { t: 'Importar PDF o texto', b: ['Funciona con PDFs con texto seleccionable. Las fotos o escaneos no se pueden leer sin internet: copia el texto y pégalo.', 'Escribe tu rutina con un día por bloque y un ejercicio por línea, por ejemplo: "Lunes - Pecho", "Press banca 4x8-10", "Aperturas 3x12 60s".', 'La app reconoce días, ejercicios conocidos, series × repeticiones y descansos. Lo que no reconoce lo agrega como ejercicio personalizado.', 'Siempre podrás revisar y corregir antes de guardar.'] },
  { t: 'Entrenar', b: ['Toca "Iniciar entrenamiento" al empezar el calentamiento.', 'Arriba verás el objetivo de la sesión.', 'En cada serie escribe peso y repeticiones y toca ✓; arranca el descanso.', '"Copiar cargas" llena los pesos de la sesión anterior.', '"Sustituir" guarda el ejercicio que hiciste conservando el programado.', 'Al terminar verás el resumen y la tarjeta para redes.'] },
  { t: 'Entrenar en casa', b: ['Si no puedes ir al gimnasio, toca "Entrenar en casa": se crea una versión con peso corporal para los grupos musculares del día.', 'La exigencia viene del tempo, las pausas, el trabajo unilateral y las isométricas.'] },
  { t: 'Tipos de semana y ciclos', b: ['Readaptación, Recuperación, Hipertrofia, Consolidación, Fuerza y Descarga.', 'El plan se cambia en Ajustes → Ciclos.', 'Si no te sientes recuperado, cambia el tipo de semana dentro del entrenamiento.'] },
  { t: 'Calendario', b: ['Dorado = programado, verde = completado, naranja = parcial, rojo = no realizado, gris = descanso.', 'Toca un día para ver o editar su registro.'] },
  { t: 'Hábitos y comidas', b: ['Marca cada hábito con ✓; N/A lo saca del porcentaje.', 'Con ✎ anota qué comiste (opcional, sin calorías).'] },
  { t: 'Frases y tono', b: ['Elige el tono en Ajustes: Motivador, Guerrero, Callejero, Revancha, Estoico o Mezclar.', 'Callejero y Revancha usan groserías.'] },
  { t: 'Progreso', b: ['Resumen automático, metas, gráficas, historial por ejercicio y récords.'] },
  { t: 'Ajustes y respaldos', b: ['Editar rutina crea una versión nueva desde la fecha que elijas; el historial no cambia.', 'Volver a configurar abre de nuevo el asistente.', 'Exportar respaldo guarda todo; Restaurar lo reemplaza.'] },
  { t: 'Limitaciones', b: ['Los datos viven solo en este dispositivo; no se sincronizan solos.', 'Los PDFs escaneados o fotos no se pueden leer sin internet.', 'En iPhone no hay notificaciones ni vibración en apps web; el sonido suena solo con la app abierta.'] }
];
