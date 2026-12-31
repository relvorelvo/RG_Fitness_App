# RG Fitness App 3.12.3-r2

De controle vergelijkt deze installatie met 3.12.3-r1. De nieuwe offlineversie is **3.12.3-r2-3fd2f77a1b55555a**.

## Resultaten

- De mediavergelijking bevestigt dat alleen guides/30301.mp4 en guides/30311.mp4 gewijzigd zijn. De overige 210 mediabestanden zijn byte voor byte identiek.
- Beide vernieuwde H.264-video’s zijn gedecodeerd. Per bestand zijn 120 beelden van 704 × 528 pixels en een duur van 4,8 seconden vastgesteld.
- De handpositie is vanuit de voor- en achterzijde in detail bekeken. De afzonderlijke vergelijkingsvideo toont de oude en de nieuwe greep en daarna de beelden zoals ze in de app staan.
- De appwijzigingen buiten de video’s betreffen index.html, guidance.js en sw.js. De oefeningengids is gecontroleerd in de lichte en donkere stand, met 232 standaarditems en 105 voorbeelden. De navigatie, bediening, registratie van de kabelvariant en de materiaalfilters zijn getest.
- De 11 serviceworkertests zijn geslaagd, inclusief ophalen van alle 212 offline mediabestanden, afkeuren van een gemengde installatie, opruimen van de voorgaande appcache en herstellen van ontbrekende bestanden. Ook het uitstellen van updates tijdens een actieve training is gecontroleerd.

De tests van de interface en offlinecache gebruikten gesimuleerde browserfuncties. Er is geen live publicatie, Dropbox-test of test op een fysieke Android-telefoon of Windows-pc uitgevoerd.

## Controle na de update

Kijk onder Meer → Over de app of 3.12.3-r2 actief is. Open Barbell squat in de oefeningengids en bekijk de hand die het dichtst bij de camera zit. Controleer na het downloaden van de offlineversie ook in de andere kleurstand of de animatie opent zonder verbinding.
