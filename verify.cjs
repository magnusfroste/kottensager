/* verify.cjs – kontrollerar data mot facit och röstfiler. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
global.window = {};
require('./public/data.js');
const F = window.ENG;

let fel = 0, n = 0;
function ok(villkor, text) { n++; if (!villkor) { fel++; console.log('FEL:', text); } }

const ANTAL = { two: 2, three: 3, five: 5, seven: 7, nine: 9 };
const FARG = ['red', 'blue', 'green', 'yellow', 'black'];
const MAT = ['apple', 'banana', 'egg', 'bread', 'milk'];
const TAL = ['two', 'three', 'five', 'seven', 'nine'];

ok(F.NIVA.length === 3, 'tre nivåer');
let antalUppgifter = 0;
F.NIVA.forEach((niva, i) => {
  ok(niva.length === 5, 'nivå ' + (i + 1) + ' har fem uppgifter');
  niva.forEach((u, j) => {
    antalUppgifter++;
    ok(u.alt.length === 3, 'tre kort i ' + u.svar);
    ok(new Set(u.alt).size === 3, 'tre unika kort i ' + u.svar);
    ok(u.alt.includes(u.svar), 'rätt svar finns bland korten: ' + u.svar);
    ok(typeof F.ORD[u.svar] === 'string', 'svensk betydelse finns: ' + u.svar);
    u.alt.forEach(a => ok(typeof F.ORD[a] === 'string', 'betydelse för lockbete ' + a));
    if (i === 0) ok(u.alt.every(a => FARG.includes(a)), 'nivå 1 bara färger');
    if (i === 1) ok(u.alt.every(a => MAT.includes(a)), 'nivå 2 bara mat');
    if (i === 2) {
      ok(u.alt.every(a => TAL.includes(a)), 'nivå 3 bara tal');
      ok(ANTAL[u.svar] > 0, 'talet har ett antal: ' + u.svar);
    }
  });
  const svar = niva.map(u => u.svar);
  ok(new Set(svar).size === 5, 'nivå ' + (i + 1) + ' använder fem olika ord');
});
ok(antalUppgifter === 15, '15 uppgifter totalt');
ok(Object.keys(F.ORD).length === 15, '15 ord i ordlistan');
['red','blue','green','yellow','black','apple','banana','egg','bread','milk','two','three','five','seven','nine']
  .forEach(w => ok(F.ORD[w], 'ordet ' + w + ' har svensk betydelse'));

/* röst: varje mening appen kan säga ska ha en fil */
global.window = {};
require('./public/ljud/lines.js');
const ROST = window.__ROST;
const meningar = new Set();
F.INTRO.forEach(m => meningar.add(m));
F.NIVAKLAR.forEach(m => meningar.add(m));
meningar.add(F.SLUT); meningar.add(F.FEL1);
F.NIVA.forEach(niva => niva.forEach(u => {
  meningar.add(u.svar);
  meningar.add(F.mening(u));
}));
meningar.forEach(m => {
  ok(ROST[m], 'röstfil saknas: ' + m);
  if (ROST[m]) {
    const p = path.join(__dirname, 'public/ljud', ROST[m] + '.mp3');
    ok(fs.existsSync(p) && fs.statSync(p).size > 4000, 'mp3 finns och är stor nog: ' + m);
  }
});
Object.keys(ROST).forEach(m => ok(meningar.has(m), 'röstnyckel används inte: ' + m));

/* ingen talsyntes, kodsnutten med, ordagramma Lgr22-citat */
const app = fs.readFileSync(path.join(__dirname, 'public/app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const allt = app + html + fs.readFileSync(path.join(__dirname, 'public/data.js'), 'utf8');
ok(!/speechSynthesis/.test(allt), 'ingen speechSynthesis i koden');
ok(/skolappar\.org\/kotten\.js/.test(html), 'kodsnutten är med');
ok(/Tydligt talad engelska och enkla texter som är instruerande, beskrivande och kontaktskapande, från olika medier, även i kombination med illustrationer\./.test(html), 'ordagrant Lgr22-citat EN.1-3.2.1');
ok(/Ämnesområden som är välbekanta för eleverna\./.test(html), 'ordagrant Lgr22-citat EN.1-3.1.1');

/* rita-funktionen: varje ord ger en bild */
const appJs = app;
['apple','banana','egg','bread','milk'].forEach(id => {
  ok(new RegExp("'" + id + "'").test(appJs), 'bild finns för ' + id);
});
['red','blue','green','yellow','black'].forEach(id => {
  ok(new RegExp('\\b' + id + ": '#").test(appJs), 'färg finns för ' + id);
});
ok(/ANTAL\[id\]/.test(appJs), 'talkorten räknar prickar ur ANTAL');

console.log(n + ' kontroller, ' + fel + ' fel');
process.exit(fel ? 1 : 0);
