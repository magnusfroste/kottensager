/* Kotten säger – engelska ord. Lgr22 EN.1-3.2.1 + EN.1-3.1.1.
 * Allt ritas i kod. Röst: färdiga mp3 via ljud/rosten.js – ingen talsyntes.
 */
(function () {
  'use strict';
  var F = window.ENG;
  var P = { kotte: '#A9703F', kotteMörk: '#7E4B27', accent: '#1F5F8B' };

  var S = { niva: 1, idx: 0, stjarnor: [0, 0, 0], ljud: true, last: false, forsok: 0, nivaKlar: false, hoppaFraga: false };

  var el = {
    start: document.getElementById('startskarm'),
    spelKnapp: document.getElementById('spela'),
    hud: document.getElementById('hud'),
    spel: document.getElementById('spel'),
    nivaKnapp: document.getElementById('nivaKnapp'),
    stjarnText: document.getElementById('stjarnText'),
    prickar: document.getElementById('prickar'),
    ljud: document.getElementById('ljud'),
    ordet: document.getElementById('ordet'),
    hor: document.getElementById('hor'),
    kortRad: document.getElementById('kortRad'),
    svarText: document.getElementById('svarText'),
    ruta: document.getElementById('ruta'),
    rutaText: document.getElementById('rutaText'),
    rutaSiffra: document.getElementById('rutaSiffra'),
    rutaKnapp: document.getElementById('rutaKnapp')
  };

  /* ---------------- röst ---------------- */
  function tala(text) {
    if (!S.ljud || !text) return false;
    try { if (window.__rost) return window.__rost(text); } catch (e) {}
    return false;
  }
  function skriv(text, klass) {
    el.svarText.textContent = text || '';
    el.svarText.className = klass || '';
  }

  /* ---------------- Kotten ---------------- */
  function kottenSVG(mood) {
    var ögaV, ögaH, mun, armar;
    if (mood === 'firar') {
      ögaV = '<path d="M45 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      ögaH = '<path d="M63 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M52 62 q9 12 18 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M30 82 q-14 -14 -10 -26" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M90 82 q14 -14 10 -26" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'tanker') {
      ögaV = '<circle cx="52" cy="52" r="7" fill="#fff"/><circle cx="55" cy="50" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7" fill="#fff"/><circle cx="73" cy="50" r="3.4" fill="#2E2A26"/>';
      mun = '<path d="M55 65 h11" stroke="#2E2A26" stroke-width="3" stroke-linecap="round"/>';
      armar = '<path d="M34 92 q-8 6 -6 14" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 -2 12 -10" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="69" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M55 64 q6 6 12 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M33 92 q-9 4 -10 11" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M87 92 q9 4 10 11" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="104" rx="31" ry="33" fill="' + P.kotte + '"/>' +
      '<path d="M33 96 q27 12 54 0 M31 108 q29 13 58 0 M35 120 q25 11 50 0" stroke="' + P.kotteMörk + '" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>' +
      armar +
      '<circle cx="60" cy="52" r="26" fill="' + P.kotte + '"/>' +
      '<path d="M40 34 q20 -12 40 0" stroke="' + P.kotteMörk + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
      ögaV + ögaH + mun +
      '<path d="M52 78 q8 6 16 0" stroke="' + P.kotteMörk + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</svg>';
  }
  document.getElementById('startkotte').innerHTML = kottenSVG('glad');
  document.getElementById('spelkotte').innerHTML = kottenSVG('glad');
  document.getElementById('rutaKotte').innerHTML = kottenSVG('firar');
  function kotteMood(m) { document.getElementById('spelkotte').innerHTML = kottenSVG(m); }

  /* ---------------- bilder ---------------- */
  var FARG = { red: '#D6453C', blue: '#2F6FD0', green: '#3E8E5A', yellow: '#F2C230', black: '#2E2A26' };

  function svgInre(id) {
    if (FARG[id]) {
      return '<circle cx="50" cy="52" r="33" fill="' + FARG[id] + '"/>' +
        '<circle cx="38" cy="38" r="9" fill="#fff" opacity=".22"/>';
    }
    if (id === 'apple') {
      return '<path d="M50 26 q-2 -12 6 -16" stroke="#7E4B27" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M52 22 q14 -10 22 2 q-14 6 -22 -2 Z" fill="#3E8E5A"/>' +
        '<circle cx="50" cy="58" r="27" fill="#D6453C"/>' +
        '<circle cx="40" cy="48" r="7" fill="#fff" opacity=".25"/>';
    }
    if (id === 'banana') {
      return '<path d="M22 26 C 18 62 46 84 82 70 C 62 76 36 60 34 26 Z" fill="#F2C230" stroke="#C99A16" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M30 28 q-2 -8 4 -10" stroke="#7E4B27" stroke-width="4" fill="none" stroke-linecap="round"/>';
    }
    if (id === 'egg') {
      return '<path d="M18 56 q-2 -26 22 -28 q26 -2 32 20 q6 26 -18 30 q-30 4 -36 -22 Z" fill="#fff" stroke="#DCD2BE" stroke-width="2"/>' +
        '<circle cx="50" cy="54" r="14" fill="#F2B01E"/>' +
        '<circle cx="45" cy="49" r="4" fill="#fff" opacity=".35"/>';
    }
    if (id === 'bread') {
      return '<rect x="18" y="34" width="64" height="44" rx="12" fill="#C98B4B"/>' +
        '<rect x="18" y="34" width="64" height="16" rx="10" fill="#E0A863"/>' +
        '<path d="M32 58 l10 -8 M46 62 l10 -8 M60 66 l10 -8" stroke="#9A6630" stroke-width="3" stroke-linecap="round"/>';
    }
    if (id === 'milk') {
      return '<path d="M50 14 L72 30 L72 40 L28 40 L28 30 Z" fill="#E8E3D6" stroke="#B9AE98" stroke-width="2" stroke-linejoin="round"/>' +
        '<rect x="28" y="40" width="44" height="46" rx="4" fill="#fff" stroke="#B9AE98" stroke-width="2"/>' +
        '<rect x="28" y="56" width="44" height="10" fill="#2F6FD0"/>';
    }
    var n = F.ANTAL[id];
    if (n) {
      var s = '', r, c, i = 0;
      var rader = Math.ceil(n / 3);
      for (r = 0; r < rader; r++) {
        var kvar = Math.min(3, n - r * 3);
        for (c = 0; c < kvar; c++) {
          var x = 50 + (c - (kvar - 1) / 2) * 24;
          var y = 50 + (r - (rader - 1) / 2) * 24;
          s += '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#1F5F8B"/>';
        }
        i++;
      }
      return s;
    }
    return '';
  }

  function bild(id) {
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + svgInre(id) + '</svg>';
  }

  /* ---------------- HUD ---------------- */
  function ritaHud() {
    el.nivaKnapp.textContent = 'Nivå ' + S.niva;
    el.stjarnText.textContent = S.stjarnor[S.niva - 1];
    var html = '', n = F.NIVA[S.niva - 1].length;
    for (var i = 0; i < n; i++) html += '<i class="' + (i < S.idx ? 'klar' : (i === S.idx && !S.nivaKlar ? 'nu' : '')) + '"></i>';
    el.prickar.innerHTML = html;
  }

  /* ---------------- spel ---------------- */
  function uppgift() { return F.NIVA[S.niva - 1][S.idx]; }

  function blanda(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }

  function ritaUppgift() {
    var u = uppgift();
    S.forsok = 0; S.last = false;
    ritaHud();
    el.ordet.textContent = u.svar;
    el.kortRad.innerHTML = '';
    blanda(u.alt).forEach(function (id) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'kort';
      b.setAttribute('data-id', id);
      b.setAttribute('aria-label', 'Bild: ' + F.ORD[id]);
      b.innerHTML = bild(id);
      b.addEventListener('click', function () { svara(id, b); });
      el.kortRad.appendChild(b);
    });
    skriv('');
    kotteMood('glad');
    if (S.hoppaFraga) { S.hoppaFraga = false; }
    else setTimeout(function () { if (!S.last) tala(u.svar); }, 420);
  }

  function svara(id, knapp) {
    if (S.last || S.nivaKlar) return;
    var u = uppgift();
    if (id === u.svar) {
      S.last = true;
      knapp.classList.add('ratt');
      if (S.forsok === 0) S.stjarnor[S.niva - 1]++;
      ritaHud();
      kotteMood('firar');
      var rad = F.mening(u);
      skriv(rad, 'ok');
      tala(rad);
      try { window.skolappar && window.skolappar.event('round_done', Math.round(100 * (S.idx + 1) / F.NIVA[S.niva - 1].length)); } catch (e) {}
      vantaOchNasta();
    } else {
      S.forsok++;
      knapp.classList.add('fel');
      kotteMood('tanker');
      if (S.forsok >= 2) {
        skriv('Ordet ' + u.svar + ' betyder ' + F.ORD[u.svar] + '.', 'tips');
        var rätt = el.kortRad.querySelector('[data-id="' + u.svar + '"]');
        if (rätt) rätt.classList.add('hint');
        tala(u.svar);
        try { window.skolappar && window.skolappar.event('hint'); } catch (e) {}
      } else {
        skriv('Inte den. Lyssna igen.', 'fel');
        tala(F.FEL1);
        setTimeout(function () { if (!S.last) tala(u.svar); }, 1100);
      }
      setTimeout(function () { if (!S.last) knapp.classList.remove('fel'); }, 1500);
    }
  }

  function vantaOchNasta() {
    var start = Date.now();
    (function kolla() {
      var spelar = false;
      try { spelar = window.__rostSpelar && window.__rostSpelar(); } catch (e) {}
      var tid = Date.now() - start;
      if ((spelar && tid < 6000) || tid < 1600) { setTimeout(kolla, 120); return; }
      nasta();
    })();
  }

  function nasta() {
    if (S.idx + 1 < F.NIVA[S.niva - 1].length) {
      S.idx++;
      ritaUppgift();
    } else {
      nivaKlar();
    }
  }

  function nivaKlar() {
    S.nivaKlar = true;
    ritaHud();
    var st = S.stjarnor[S.niva - 1];
    el.ruta.hidden = false;
    if (S.niva < 3) {
      el.rutaText.textContent = 'Nivå ' + S.niva + ' är klar!';
      el.rutaSiffra.textContent = '★ ' + st + ' av 5';
      el.rutaKnapp.setAttribute('aria-label', 'Spela nästa nivå');
      tala(F.NIVAKLAR[S.niva - 1]);
    } else {
      var tot = S.stjarnor[0] + S.stjarnor[1] + S.stjarnor[2];
      el.rutaText.textContent = 'Alla nivåer är klara!';
      el.rutaSiffra.textContent = '★ ' + tot + ' av 15';
      el.rutaKnapp.setAttribute('aria-label', 'Spela igen från nivå ett');
      tala(F.SLUT);
    }
    try { window.skolappar && window.skolappar.event('level', S.niva); } catch (e) {}
  }

  function startaNiva(n) {
    S.niva = n; S.idx = 0; S.nivaKlar = false;
    S.stjarnor[n - 1] = 0;
    el.ruta.hidden = true;
    el.start.hidden = true;
    el.hud.hidden = false;
    el.spel.hidden = false;
    S.hoppaFraga = true;   /* nivåintrot säger vad som gäller – låt det tala färdigt */
    ritaUppgift();
    try { window.skolappar && window.skolappar.event('round_start'); } catch (e) {}
    setTimeout(function () { tala(F.INTRO[n - 1]); }, 120);
    setTimeout(function () { if (!S.last) tala(uppgift().svar); }, 4200);
  }

  /* ---------------- knappar ---------------- */
  el.spelKnapp.addEventListener('click', function () { startaNiva(1); });
  el.nivaKnapp.addEventListener('click', function () { startaNiva(S.niva); });
  el.hor.addEventListener('click', function () { tala(uppgift().svar); });
  el.ljud.addEventListener('click', function () {
    S.ljud = !S.ljud;
    el.ljud.textContent = S.ljud ? '🔊' : '🔇';
    el.ljud.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    el.ljud.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { try { window.__rostStopp && window.__rostStopp(); } catch (e) {} try { window.skolappar && window.skolappar.event('sound_off'); } catch (e) {} }
  });
  el.rutaKnapp.addEventListener('click', function () {
    if (S.niva < 3) startaNiva(S.niva + 1);
    else { S.stjarnor = [0, 0, 0]; startaNiva(1); }
  });

  /* dev/test-handtag */
  window.__eng = {
    S: S, startaNiva: startaNiva, ritaUppgift: ritaUppgift, svara: svara,
    uppgift: uppgift, nasta: nasta, bild: bild
  };
})();
