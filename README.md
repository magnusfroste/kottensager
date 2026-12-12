# Kotten säger – engelska ord

Kotten säger ett engelskt ord och barnet trycker på rätt bild. Färger, mat och tal i tre nivåer, 15 uppgifter, inläst röst och bilder ritade i appen.

![Kotten säger – engelska ord](public/kort.png)

**Spela:** https://kottensager.skolappar.org · **På Skolappar:** [skolappar.org/app/kottensager](https://www.skolappar.org/app/kottensager) · öppen källkod (MIT)

## Om appen

Kotten säger tränar hörförståelse på engelska för åk 1–3 (EN.1-3.2.1). Kotten säger ett engelskt ord — red, apple, seven — och ordet står också skrivet i bubblan. Under bubblan ligger tre bildkort och barnet trycker på det som ordet betyder. Ett tryck är svaret.

Nivå 1 är färger (red, blue, green, yellow, black) som färgfläckar. Nivå 2 är mat (apple, banana, egg, bread, milk) ritad i koden. Nivå 3 är tal (two, three, five, seven, nine) där bilden visar prickar att räkna. 15 uppgifter, 5 per nivå, cirka fem minuter.

Rätt svar ger en stjärna och Kotten säger meningen "Ja! apple betyder äpple." Ett fel kostar ingen stjärna: första felet säger "Inte den. Lyssna igen." och ordet spelas om, efter två fel pulserar rätt kort och Kotten säger vad ordet betyder. Högtalarknappen spelar ordet hur många gånger som helst, så appen fungerar också med ljudet avstängt som läsövning — varje mening som sägs står också skriven.

Allt ritas i appen: inga foton, inga figurer från andra. Rösten är inläst i förväg (OmniVoice, CC BY-NC, attribution i appen) och det finns ingen webbläsartalsyntes i koden. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn.

## Läroplanen

Kotten säger följer Lgr22 och tränar det här centrala innehållet:

- **Engelska, åk 1–3 – Kommunikationens innehåll:** Ämnesområden som är välbekanta för eleverna. (EN.1-3.1.1)
- **Engelska, åk 1–3 – Lyssna och läsa – reception:** Tydligt talad engelska och enkla texter som är instruerande, beskrivande och kontaktskapande, från olika medier, även i kombination med illustrationer. (EN.1-3.2.1)

## Om Skolappar

Kotten säger är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Kotten säger körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
