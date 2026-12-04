/* Kotten säger – engelska ord i tre nivåer. Åk 1–3, Lgr22 EN.1-3.2.1 + EN.1-3.1.1.
 * Allt ritas i kod. Röst: färdiga mp3 via ljud/rosten.js – ingen talsyntes.
 */
window.ENG = {
  FRAGA: 'Lyssna och tryck på rätt bild.',
  INTRO: [
    'Nivå ett. Färger. Lyssna på ordet och tryck på rätt färg.',
    'Nivå två. Mat. Lyssna på ordet och tryck på rätt bild.',
    'Nivå tre. Tal. Räkna prickarna och tryck på rätt bild.'
  ],
  NIVAKLAR: ['Nivå ett är klar!', 'Nivå två är klar!', 'Nivå tre är klar!'],
  SLUT: 'Alla nivåer är klara! Du kan engelska ord.',
  FEL1: 'Inte den. Lyssna igen.',
  HINT: 'Titta, den här pulserar.',

  ORD: {
    red: 'röd', blue: 'blå', green: 'grön', yellow: 'gul', black: 'svart',
    apple: 'äpple', banana: 'banan', egg: 'ägg', bread: 'bröd', milk: 'mjölk',
    two: 'två', three: 'tre', five: 'fem', seven: 'sju', nine: 'nio'
  },

  NIVA: [
    [
      { svar: 'red', alt: ['red', 'blue', 'green'] },
      { svar: 'blue', alt: ['blue', 'yellow', 'red'] },
      { svar: 'green', alt: ['green', 'black', 'blue'] },
      { svar: 'yellow', alt: ['yellow', 'green', 'red'] },
      { svar: 'black', alt: ['black', 'blue', 'yellow'] }
    ],
    [
      { svar: 'apple', alt: ['apple', 'banana', 'egg'] },
      { svar: 'banana', alt: ['banana', 'bread', 'apple'] },
      { svar: 'egg', alt: ['egg', 'milk', 'bread'] },
      { svar: 'bread', alt: ['bread', 'apple', 'milk'] },
      { svar: 'milk', alt: ['milk', 'egg', 'banana'] }
    ],
    [
      { svar: 'three', alt: ['three', 'two', 'five'] },
      { svar: 'five', alt: ['five', 'seven', 'three'] },
      { svar: 'seven', alt: ['seven', 'nine', 'five'] },
      { svar: 'two', alt: ['two', 'three', 'nine'] },
      { svar: 'nine', alt: ['nine', 'seven', 'two'] }
    ]
  ],

  ANTAL: { two: 2, three: 3, five: 5, seven: 7, nine: 9 },

  ord: function (id) { return this.ORD[id]; },
  mening: function (u) { return 'Ja! ' + u.svar + ' betyder ' + this.ORD[u.svar] + '.'; },
  felMening: function (u, val) { return val + ' betyder ' + this.ORD[val] + '. Inte den.'; }
};
