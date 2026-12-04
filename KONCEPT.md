# KONCEPT – Kotten säger (engelska åk 1–3)

## 1. Mål (en sak)
Hörförståelse på engelska: barnet hör ett engelskt ord och kopplar det till rätt bild, utan att läsa.

## 2. Målgrupp
Åk 1–3 (7–9 år), engelska. Fungerar även för den som inte kan läsa alls: ordet sägs och står skrivet.

## 3. Kärnmekanik (touch först)
Kotten säger ett ord (inläst mp3), ordet står i en bubbla med en högtalarknapp. Tre bildkort under.
Ett tryck = svaret. Rätt kort blir grönt, stjärna, Kotten säger "Ja! apple betyder äpple." Fel kostar
ingen stjärna: första felet säger "Inte den. Lyssna igen." och ordet spelas om; efter två fel pulserar
rätt kort och Kotten säger vad ordet betyder.

## 4. Nivåer
- Nivå 1: färger – red, blue, green, yellow, black (färgfläckar).
- Nivå 2: mat – apple, banana, egg, bread, milk (ritade i kod).
- Nivå 3: tal – two, three, five, seven, nine (prickar att räkna).

## 5. Session
15 uppgifter, 5 per nivå, cirka fem minuter. Slutruta med stjärnsumma och "Spela igen".

## 6. Belöning barnet kan berätta om
"Jag kan tio engelska ord" + stjärnorna (0–15). Kotten firar varje rätt svar.

## 7. Vad barnet lär
Engelska ord för färger, mat och tal, kopplade till bild – reception enligt EN.1-3.2.1, inom
ämnesområden som är välbekanta för eleven (EN.1-3.1.1). Nivå 3 tränar dessutom att räkna.

## 8. Lgr22
- EN.1-3.2.1 "Tydligt talad engelska och enkla texter som är instruerande, beskrivande och
  kontaktskapande, från olika medier, även i kombination med illustrationer."
- EN.1-3.1.1 "Ämnesområden som är välbekanta för eleverna."

## 9. Varför det funkar på iPad
Tre stora kort (323×323 px på 1024×768), ett tryck per svar, ingen text att läsa, ljudet kan spelas om
obegränsat via högtalarknappen, allt ryms utan scroll i liggande och stående.

## 10. Kotten
Egen SVG i tre uttryck (glad, tänker, firar), samma färger som Kotten-familjen. Aldrig dömande:
fel svar = ny chans.

## 11. Röst
Alla repliker är förinspelade mp3 med rösten omni (CC BY-NC, attribution i appens vuxenruta).
Ingen talsyntes i koden.

## 12. Testplan (mätbara krav)
- Spelbart med bara fingrar: ett tryck per svar, minsta tryckyta ≥ 44 px.
- Allt ryms: scrollHeight − innerHeight = 0 och scrollWidth − innerWidth = 0 i 1024×768, 768×1024,
  390×844, 1440×900.
- Svensk text i barnets nivå; ordet som lärs är engelskt och skrivs också.
- Återkoppling + nytt försök utan stjärnförlust.
- Ingen inloggning, ingen reklam, inga länkar ut.
- Korrekt fakta: varje ords svenska betydelse kontrolleras i verify.cjs; talkortens prickar räknas
  ur ANTAL.
- Varje mening appen säger har en mp3-fil (verify.cjs).

## 13. Validering
Andra agents delegate_task finns inte i den här körningens miljö (inga delegationsverktyg), så
konceptet är granskat mot katalogens guide och mot kunskapskraven i stället: en tom ämnescell
(engelska åk 1–3 hade 0 rader i katalogen), ett verkligt examined moment (reception, EN.1-3.2.1) och
låg teknisk risk (tre kort, en bild per ord, röst som filer).

## 14. Avgränsning
Ingen produktionsdel (barnet säger inget själv) – appen tränar reception, inte uttal. Uttal hade krävt
mikrofon och bedömning, vilket är både tekniskt osäkert och integritetskänsligt.
