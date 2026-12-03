/* Recordatorios: genera un calendario (.ics) con alarmas para el Calendario del iPhone (notificaciones nativas,
   sin servidor y sin internet) y muestra avisos dentro de la app mientras está abierta. */
'use strict';
window.P70 = window.P70 || {};

P70.Notify = (function () {
  var DEF = { trainTime: null, pre: [180, 60, 15], habits: true, quote: true, quoteTime: '08:00', rest: true, days: 56 };

  function cfg(S) { var c = Object.assign({}, DEF, S.settings.reminders || {}); if (!c.trainTime) c.trainTime = trainFromHabits(S) || '19:00'; return c; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  /* "7:00 am", "1:00 pm", "9:30-10:00 pm", "19:00" → minutos desde medianoche */
  function parseTime(str) {
    var s = String(str || '').toLowerCase().replace(/\s+/g, '');
    var m = s.match(/(\d{1,2})(?::(\d{2}))?(?:-(?:\d{1,2})(?::\d{2})?)?(am|pm|a\.m\.|p\.m\.)?/);
    if (!m) return null;
    var h = +m[1], mi = +(m[2] || 0), ap = m[3] ? m[3].charAt(0) : null;
    if (!ap) { var tail = s.match(/(am|pm)/); ap = tail ? tail[1].charAt(0) : null; }
    if (ap === 'p' && h < 12) h += 12; if (ap === 'a' && h === 12) h = 0;
    if (h > 23 || mi > 59) return null;
    return h * 60 + mi;
  }
  function trainFromHabits(S) { var e = (S.habits || []).filter(function (h) { return h.id === 'entreno'; })[0]; var t = e ? parseTime(e.time) : null; return t === null ? null : pad(Math.floor(t / 60)) + ':' + pad(t % 60); }
  function hm(str) { var p = String(str).split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
  function fmt12(min) { var h = Math.floor(min / 60), m = min % 60, ap = h >= 12 ? 'pm' : 'am', hh = h % 12 || 12; return hh + ':' + pad(m) + ' ' + ap; }
  function offLabel(min) { return min >= 60 ? (min % 60 ? (min / 60).toFixed(1).replace('.0', '') : min / 60) + ' h' : min + ' min'; }

  /* lista de avisos para una fecha: textos en el tono elegido y una frase distinta en cada aviso */
  function forDate(ctx, date) {
    var S = ctx.S, L = ctx.L, c = cfg(S), out = [], tone = S.settings.tone || (P70.TONE_ORDER && P70.TONE_ORDER[0]);
    var tpl = L.templateFor(date); var tt = hm(c.trainTime), k = 0;
    var T = function (key, vars) { return P70.toneNotif ? P70.toneNotif(tone, date, key, vars || {}, k) : ''; };
    var Q = function () { k++; var q = P70.toneQuote ? P70.toneQuote(tone, date, k) : ctx.quoteFor(date); return q.t + (q.a ? ' — ' + q.a : ''); };
    if (c.quote) { var q = ctx.quoteFor(date); out.push({ id: 'q', min: hm(c.quoteTime), title: '💬 ' + q.t, body: q.a ? '— ' + q.a : ctx.appName }); }
    if (tpl) {
      var v = { s: tpl.name, h: fmt12(tt) };
      c.pre.slice().sort(function (a, b) { return b - a; }).forEach(function (o) {
        v.m = offLabel(o);
        var key = o >= 120 ? 'far' : o >= 45 ? 'mid' : 'near';
        out.push({ id: 'pre' + o, min: tt - o, title: T(key, v), body: Q() });
      });
      out.push({ id: 'go', min: tt, title: T('go', v), body: Q() });
    } else if (c.rest) {
      out.push({ id: 'rest', min: hm(c.quoteTime) + 1, title: T('rest'), body: Q() });
    }
    if (c.habits) (S.habits || []).forEach(function (h) {
      if (h.id === 'entreno' || h.trainingOnly) return;
      if (h.naOnRest && !tpl) return;
      var t = parseTime(h.time); if (t === null) { if (/terminar/i.test(h.time) && tpl) t = tt + 80; else return; }
      out.push({ id: 'h_' + h.id, min: t, title: T('habit', { x: h.label }), body: Q() });
    });
    return out.filter(function (x) { return x.min >= 0 && x.min < 1440; }).sort(function (a, b) { return a.min - b.min; });
  }

  /* ---------- .ics ---------- */
  function escI(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(line) { var out = [], cur = line; while (cur.length > 70) { out.push(cur.slice(0, 70)); cur = ' ' + cur.slice(70); } out.push(cur); return out.join('\r\n'); }
  function dt(date, min) { return date.replace(/-/g, '') + 'T' + pad(Math.floor(min / 60)) + pad(min % 60) + '00'; }
  function buildICS(ctx) {
    var L = ctx.L, c = cfg(ctx.S), t = L.today(), slug = ctx.slug, now = new Date();
    var stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + 'T' + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + '00Z';
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + ctx.appName + '//Recordatorios//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + escI(ctx.appName), 'X-APPLE-CALENDAR-COLOR:#D4AF37'];
    var n = 0;
    for (var i = 0; i < c.days; i++) {
      var d = L.addDays(t, i);
      forDate(ctx, d).forEach(function (r) {
        var dur = r.id === 'go' ? 75 : 5;
        lines.push('BEGIN:VEVENT', 'UID:' + slug + '-' + d + '-' + r.id + '@' + slug, 'DTSTAMP:' + stamp,
          'DTSTART:' + dt(d, r.min), 'DTEND:' + dt(d, Math.min(r.min + dur, 1439)), 'SUMMARY:' + escI(r.title), 'DESCRIPTION:' + escI(r.body),
          'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + escI(r.title), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
        n++;
      });
    }
    lines.push('END:VCALENDAR');
    return { text: lines.map(fold).join('\r\n') + '\r\n', count: n, until: L.addDays(t, c.days - 1) };
  }

  /* ---------- avisos con la app abierta ---------- */
  var KEY = 'rem-fired';
  function fired() { try { return JSON.parse(localStorage.getItem(ctxKey() + KEY) || '{}'); } catch (e) { return {}; } }
  function ctxKey() { return (P70.APP_NAME || 'p75') + ':'; }
  function check(ctx) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    var t = ctx.L.today(), d = new Date(), nowMin = d.getHours() * 60 + d.getMinutes();
    var f = fired(); var changed = false;
    Object.keys(f).forEach(function (k) { if (k.slice(0, 10) !== t) { delete f[k]; changed = true; } });
    forDate(ctx, t).forEach(function (r) {
      var k = t + ':' + r.id;
      if (f[k] || nowMin < r.min || nowMin > r.min + 5) return;
      f[k] = 1; changed = true;
      navigator.serviceWorker && navigator.serviceWorker.ready.then(function (reg) { reg.showNotification(r.title, { body: r.body, icon: 'icon-192.png', badge: 'icon-192.png', tag: k }); })
        .catch(function () { try { new Notification(r.title, { body: r.body }); } catch (e) { } });
    });
    if (changed) try { localStorage.setItem(ctxKey() + KEY, JSON.stringify(f)); } catch (e) { }
  }

  return { DEF: DEF, cfg: cfg, parseTime: parseTime, forDate: forDate, buildICS: buildICS, check: check, fmt12: fmt12, offLabel: offLabel, hm: hm };
})();
