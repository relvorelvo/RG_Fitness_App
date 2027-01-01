# RG Fitness App 3.12.4-r2

## Uitgangspunt en bereik

De installatie is vergeleken met RG_Fitness_App_3.12.4-r1.zip. De app bevat nog steeds 119 unieke oefenvoorbeelden. Bij 26 oefeningen is het beeld in beide kleurstanden gewijzigd. Daarvan zijn 23 voorbeelden bewegend en 3 statisch. De overige 188 mediabestanden zijn identiek aan r1, inclusief de twee versies van de 90/90 hip switches en de foamroller. De uitvoerbare wijzigingen buiten de map guides blijven beperkt tot index.html, guidance.js en sw.js.

## Kijkwijzer

RG_Animaties_3.12.4-r2.mp4 bevat 26 hoofdstukken en duurt 2 minuten en 20,8 seconden. Je ziet links de lichte en rechts de donkere variant. Bij de drie statische oefeningen wisselt het aanzicht na 2,4 seconden. De tijden hieronder zijn de startpunten in de video.

| Tijd | Oefening | Controlepunt |
| --- | --- | --- |
| 00:00.0 | Cat-cow | De armen blijven vrijwel gestrekt terwijl de rug bolt en hol wordt. |
| 00:04.8 | Dead bug | Let bij het strekken van elk been op de lies en het contact van de onderrug met de vloer. |
| 00:09.6 | Wall push-up | De armen zijn gestrekt bij de start en na het wegduwen. |
| 00:14.4 | Incline pike push-up | De armen strekken boven de grepen van de parallettes. |
| 00:19.2 | Pike push-up | De armen strekken bij het terugduwen. De handen blijven op hun plek. |
| 00:24.0 | High-hip pike push-up | De heupen blijven hoog bij het strekken van de armen. |
| 00:28.8 | Inverted row | De borst komt naar de stang. De hielen blijven op de vloer. |
| 00:33.6 | Incline row | De borst nadert de hogere stang. Het hoofd blijft vrij. |
| 00:38.4 | Decline row | Let op de ruimte tussen de stang en de hals en op de steun van de hielen. |
| 00:43.2 | Toes to bar | De punten van de schoenen raken de stang. De enkels blijven eronder. |
| 00:48.0 | Full support hold | De bovenbenen hangen onder de heupen. De voeten blijven vrij van de grond. |
| 00:52.8 | Hamstring walkout | De hielen stappen om de beurt naar buiten en weer terug. |
| 01:00.8 | Tuck hollow hold | De onderrug steunt op de vloer. De knieën zijn ingetrokken. |
| 01:05.6 | Hollow hold | De onderrug houdt contact met de vloer terwijl armen en benen vrij blijven. |
| 01:10.4 | Hollow rocks | De lichaamsvorm blijft gelijk. Het contactpunt rolt mee over de rug. |
| 01:15.2 | Crunch | De schouderbladen komen los en keren terug naar de vloer. |
| 01:20.0 | Sit-up | Let op het contact met de vloer tijdens het terugzakken. |
| 01:24.8 | Slow push-up | Acht seconden per herhaling, met een korte pauze onderin. |
| 01:32.8 | Slow calf raise | De hielen komen rustig omhoog en zakken na een korte pauze terug. |
| 01:40.8 | Slow single-leg calf raise | Acht seconden per herhaling op één been. |
| 01:48.8 | Tuck front lever row | De romp beweegt verder omhoog. De knieën blijven vrij van de stang. |
| 01:53.6 | Front lever row | De romp beweegt verder naar de stang terwijl de benen horizontaal blijven. |
| 01:58.4 | Prone W-raise | Bekijk de ruimte onder de ellebogen en handen bij het optillen. |
| 02:03.2 | Dumbbell row | De dumbbell beweegt langs de buitenkant van de bank. |
| 02:08.0 | Overhead triceps extension | De kabel blijft zichtbaar tussen de katrol en het touw, ook in het donker. |
| 02:12.8 | Shoulder circles | Eerst voorwaarts en dan achterwaarts. De schouders wisselen halverwege van richting. |

## Uitgevoerde controles

- De ledematen zijn op basis van de 3D-gewrichtsposities per gerenderde houding aan beide kanten gemeten. Bij de symmetrische terugweg gebruikt de video dezelfde beelden in omgekeerde volgorde. Bij Dead bug zijn beide kanten afzonderlijk berekend. De afstanden van heup tot knie, knie tot enkel, schouder tot elleboog en elleboog tot hand of greep bleven per kant constant binnen 0,000001 cm in het model.
- De beginhoek van de ellebogen is bij wall push-up en de drie pike push-ups groter dan 175 graden. Bij Cat-cow blijft dat gedurende de volledige beweging zo. Bij de stangoefeningen zijn de vaste grepen en de afstand van romp en benen tot de stang gecontroleerd. De tenen komen bij Toes to bar tot aan de buitenkant van de stang.
- Bij Hollow rocks blijven de onderlinge afstanden tussen de gewrichten gelijk. Het contactpunt verschuift over de rug. Bij de hamstring walkout is op de heenweg zes keer afwisselend een hiel gelicht. De andere voet houdt steeds contact. Bij de dumbbell row blijft er in het model meer dan 14 cm zijdelingse ruimte tussen gewicht en bank.
- Alle 46 nieuwe H.264-filmpjes zijn gedecodeerd op 704 × 528 pixels en 25 beelden per seconde. De drie langzame varianten, Shoulder circles en de hamstring walkout duren 8 seconden. De overige filmpjes duren 4,8 seconden. Alle 6 WebP-bestanden bevatten twee aanzichten van 704 × 528 pixels.
- Er zijn steekproefsgewijs beelden bekeken in beide kleurstanden. De metingen controleren de genoemde contactpunten en afstanden. Ze kunnen niet elke mogelijke visuele overlapping tussen vingers, kleding en apparatuur uitsluiten.
- Alle 20 suites uit de bestaande regressiereeks slaagden. Ook de aanvullende controles op de oefeningengids, mobiliteitsmetingen, synchronisatie en speler slaagden. Voor alle 119 voorbeelden is in beide kleurstanden gecontroleerd of de speler de juiste offlinebestanden gebruikt. Voor de filmpjes zijn de faseknoppen, de halve snelheid en het laatste beeld van de tijdlijn getest.
- De service worker controleert 260 bestanden, waaronder alle 240 mediabestanden. De 11 servicetests omvatten onder meer offline openen, een onderbroken installatie, het herstellen van ontbrekende bestanden en het weigeren van een gemengde versie.
- De app- en synchronisatietests zijn onder Node.js uitgevoerd met gesimuleerde browser- en Dropbox-functies. Er is geen live account, GitHub Pages-publicatie, fysieke Android-telefoon of Windows-pc gebruikt.

## Geslaagde regressiereeks

- tests362.js
- validation361.js
- check372.cjs
- check.js
- tests37.cjs
- checks380.cjs
- checks390.cjs
- checks374.cjs
- checks373.cjs
- checks371.cjs
- planner-test.js
- learning-test.js
- ui-test.js
- mixed-test.js
- step4b-test.js
- step5-integration-test.js
- step6-sw-test.js
- step6-sync-test.js
- step6-update-test.js
- test121.js
