/* FORJA — lector de rutinas desde PDF (pdf.js local) o texto pegado. Sin internet, sin IA: reglas y coincidencias. */
'use strict';
window.P70 = window.P70 || {};

P70.Import = (function () {
  var DOWS = { domingo: 0, lunes: 1, martes: 2, miercoles: 3, jueves: 4, viernes: 5, sabado: 6 };
  var GROUP_WORDS = ['pecho', 'espalda', 'pierna', 'piernas', 'hombro', 'hombros', 'brazo', 'brazos', 'torso', 'empuje', 'jalon', 'push', 'pull', 'legs',
    'full body', 'cuerpo completo', 'gluteo', 'gluteos', 'femoral', 'femorales', 'cuadriceps', 'biceps', 'triceps', 'abdomen', 'core', 'pantorrilla', 'upper', 'lower'];

  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[×✕]/g, 'x').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim(); }
  function words(s) { return norm(s).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(function (w) { return w.length > 1; }); }

  /* índice de nombres y alias */
  var INDEX = null;
  function index() {
    if (INDEX) return INDEX;
    INDEX = [];
    P70.LIBRARY.forEach(function (e) {
      [e.name].concat(e.alias || []).forEach(function (n) { INDEX.push({ id: e.id, key: norm(n).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim() }); });
    });
    INDEX.sort(function (a, b) { return b.key.length - a.key.length; });
    return INDEX;
  }
  /* mejor coincidencia de la biblioteca para un nombre */
  function matchExercise(name) {
    var n = ' ' + norm(name).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    if (n.trim().length < 3) return null;
    var idx = index();
    for (var i = 0; i < idx.length; i++) if (n.indexOf(' ' + idx[i].key + ' ') >= 0) return idx[i].id; // frase completa
    // coincidencia por palabras (≥ 2 palabras significativas en común y ≥ 60 %)
    var w = words(name).filter(function (x) { return ['con', 'de', 'en', 'la', 'el', 'al', 'por', 'y'].indexOf(x) < 0; });
    var best = null, bs = 0;
    P70.LIBRARY.forEach(function (e) {
      var ew = words(e.name).filter(function (x) { return ['con', 'de', 'en', 'la', 'el', 'al', 'por', 'y'].indexOf(x) < 0; });
      var common = ew.filter(function (x) { return w.indexOf(x) >= 0; }).length;
      var sc = common / Math.max(ew.length, 1);
      if (common >= 2 && sc >= 0.6 && sc > bs) { bs = sc; best = e.id; }
    });
    return best;
  }

  var RX_SETS = [
    /(\d{1,2})\s*(?:x|\*)\s*(\d{1,3}(?:\s*(?:-|a)\s*\d{1,3})?)\s*(s|seg|segundos|")?/,                 // 4x8-10, 3 x 12, 3x30s
    /(\d{1,2})\s*(?:series|sets|serie)\s*(?:de|x|:)?\s*(\d{1,3}(?:\s*(?:-|a)\s*\d{1,3})?)\s*(?:reps|repeticiones|rep)?/ // 3 series de 10-12
  ];
  var RX_TABLE = /(?:^|\s)(\d{1,2})\s+(\d{1,3}(?:\s*-\s*\d{1,3})?)(?:\s*(?:reps|repeticiones))?(?:\s+(\d{2,3})(?:\s*-\s*\d{2,3})?\s*(?:s|seg|segundos|")?)?\s*$/; // tabla: 3 8-12 120 s
  var RX_REST = /(?:descanso|desc\.?|rest|pausa)\s*:?\s*(\d{1,3}(?:[.,]\d)?)\s*(s|seg|segundos|"|min|minutos|')?/;
  var RX_SEC = /(\d{2,3})(?:\s*-\s*\d{2,3})?\s*(?:s|seg|segundos|")(?![a-z])/;
  var RX_MIN = /(\d(?:[.,]\d)?)\s*(?:min|minutos|')(?![a-z])/;

  function dayHeader(line) {
    var n = norm(line).replace(/^[\s\-•*·#\d.)]+/, '');
    if (n.length > 70) return null;
    var dowM = n.match(/\b(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b/);
    var dayN = n.match(/^(dia|day|sesion|rutina|entrenamiento)\s*(\d{1,2}|[a-e])\b/);
    var hasSets = RX_SETS.some(function (r) { return r.test(n); });
    if (hasSets) return null;
    var isGroup = GROUP_WORDS.some(function (g) { return (' ' + n.replace(/[^a-z ]/g, ' ') + ' ').indexOf(' ' + g + ' ') >= 0; });
    if (dowM || dayN || (isGroup && !matchExercise(line) && n.split(' ').length <= 8)) {
      var name = String(line).replace(/^[\s\-•*·#]+/, '').replace(/[:\-–]+\s*$/, '').trim();
      return { name: name.charAt(0).toUpperCase() + name.slice(1), dow: dowM ? DOWS[dowM[1]] : null };
    }
    return null;
  }

  function parseLine(line) {
    var n = norm(line);
    var sets = null, reps = null, rest = null, isTime = false, m, rem = n;
    for (var i = 0; i < RX_SETS.length && sets === null; i++) {
      m = n.match(RX_SETS[i]);
      if (m) { sets = +m[1]; reps = m[2].replace(/\s*a\s*/, '-').replace(/\s/g, ''); isTime = !!m[3]; rem = n.replace(m[0], ' '); }
    }
    if (sets === null) {
      m = n.match(RX_TABLE);
      if (m && +m[1] <= 10) { sets = +m[1]; reps = m[2].replace(/\s/g, ''); if (m[3] && +m[3] >= 30) rest = +m[3]; rem = n.replace(m[0], ' '); }
    }
    if (rest === null) {
      m = rem.match(RX_REST);
      if (m) { var v = parseFloat(m[1].replace(',', '.')); rest = /min|'/.test(m[2] || '') || v < 10 ? Math.round(v * 60) : Math.round(v); }
      else if ((m = rem.match(RX_SEC)) && +m[1] >= 30) rest = +m[1];
      else if ((m = rem.match(RX_MIN))) rest = Math.round(parseFloat(m[1].replace(',', '.')) * 60);
    }
    var name = String(line)
      .replace(/^[\s\-•*·]+/, '').replace(/^\d{1,2}[.)]\s+/, '')
      .replace(/(\d{1,2})\s*[x×*]\s*\d{1,3}(\s*[-–a]\s*\d{1,3})?\s*(s|seg|segundos|")?/i, ' ')
      .replace(/\d{1,2}\s*(series|sets|serie)\b.*$/i, ' ')
      .replace(/(descanso|desc\.?|rest|pausa)\b.*$/i, ' ')
      .replace(/\s\d{1,2}\s+\d{1,3}(\s*-\s*\d{1,3})?(\s+\d{2,3}(\s*-\s*\d{2,3})?)?\s*(s|seg|segundos|")?\s*$/i, ' ')
      .replace(/\b\d{2,3}\s*(s|seg|segundos|")(?![a-z])/i, ' ').replace(/\b\d(\.\d)?\s*(min|minutos)\b/i, ' ')
      .replace(/\b(reps|repeticiones|rep)\b/ig, ' ').replace(/[|:;,]+/g, ' ').replace(/\s+/g, ' ').replace(/[\s\-–]+$/, '').trim();
    var libId = matchExercise(name) || matchExercise(line);
    return { raw: String(line).trim(), name: name, libId: libId, sets: sets, reps: reps, rest: rest, isTime: isTime };
  }

  function parseText(text) {
    var lines = String(text || '').replace(/\r/g, '').split('\n').map(function (l) { return l.replace(/\t/g, ' ').trim(); }).filter(Boolean);
    var days = [], cur = null, ignored = [];
    lines.forEach(function (line) {
      var hd = dayHeader(line);
      if (hd) { cur = { name: hd.name, dow: hd.dow, exercises: [] }; days.push(cur); return; }
      var p = parseLine(line);
      var looksEx = (p.sets !== null || p.libId) && p.name.length >= 3 && /[a-záéíóúñ]/i.test(p.name);
      if (!looksEx) { ignored.push(line); return; }
      if (!cur) { cur = { name: 'Día 1', dow: null, exercises: [] }; days.push(cur); }
      var lib = p.libId ? P70.LIB[p.libId] : null;
      cur.exercises.push({
        libId: p.libId, name: lib ? lib.name : p.name.charAt(0).toUpperCase() + p.name.slice(1), raw: p.raw,
        sets: p.sets || 3, reps: p.reps || (lib && lib.loadType === 'time' ? '30-45' : '10-12'), rest: p.rest || 90,
        group: lib ? lib.group : null, loadType: lib ? lib.loadType : (p.isTime ? 'time' : 'machine'), matched: !!lib, setsFound: p.sets !== null
      });
    });
    days = days.filter(function (d) { return d.exercises.length; });
    return { days: days, ignored: ignored };
  }

  /* extracción de texto de PDF con pdf.js incluido en la app (funciona sin internet) */
  var pdfjs = null;
  function loadPdfJs() {
    if (pdfjs) return Promise.resolve(pdfjs);
    return import('./pdf.min.mjs').then(function (mod) {
      mod.GlobalWorkerOptions.workerSrc = new URL('./pdf.worker.min.mjs', location.href).href;
      pdfjs = mod; return mod;
    });
  }
  function pdfToText(file) {
    return file.arrayBuffer().then(function (buf) {
      return loadPdfJs().then(function (lib) { return lib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false }).promise; });
    }).then(function (doc) {
      var pages = []; for (var i = 1; i <= Math.min(doc.numPages, 30); i++) pages.push(i);
      return Promise.all(pages.map(function (n) {
        return doc.getPage(n).then(function (pg) { return pg.getTextContent(); }).then(function (tc) {
          var rows = {};
          tc.items.forEach(function (it) {
            if (!it.str || !it.str.trim()) return;
            var y = Math.round(it.transform[5] / 3) * 3; (rows[y] = rows[y] || []).push({ x: it.transform[4], s: it.str });
          });
          return Object.keys(rows).map(Number).sort(function (a, b) { return b - a; })
            .map(function (y) { return rows[y].sort(function (a, b) { return a.x - b.x; }).map(function (r) { return r.s.trim(); }).join(' '); }).join('\n');
        });
      })).then(function (t) { return t.join('\n'); });
    });
  }

  return { norm: norm, matchExercise: matchExercise, parseLine: parseLine, parseText: parseText, pdfToText: pdfToText };
})();
