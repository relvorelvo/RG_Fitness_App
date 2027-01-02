# RG Fitness App 3.12.5-r4 · Testresultaten

Build 3.12.5-r4-3edeea73be85658d is gebaseerd op 3.12.5-r3-c77912e1911e6729.

## Oefenvoorbeelden

- Alle 153 unieke voorbeelden zijn behouden. De revisie wijzigt 50 videobestanden en twee WebP-bestanden voor de twee aanzichten van de side plank. De overige 256 bestanden in guides zijn byte voor byte gelijk aan r3.
- De geometriecontrole gebruikte 1.987 houdingen inclusief de keerpunten, controleerde de lengtes van arm- en beensegmenten en vergeleek de voetposities met vloer en box. Bij volledige cycli is de eindhouding gelijk aan de beginhouding. Bij symmetrische bewegingen wordt de terugweg uit dezelfde poses opgebouwd.
- Aanvullende metingen betroffen onder meer de elleboog en steunvoet bij de side plank, de knieën en hielen bij de tibialis raise, het contact met de fitnessbal, de vaste grepen en de ruimte onder de schoenen bij de dips.
- Beide box jumps duren acht seconden. Beide kleurstanden zijn over drie herhalingen gedecodeerd. De speler is gecontroleerd op navigatie, de positie van de faseknoppen, de tijdlijn en behoud van appgegevens.
- De montage bevat 26 hoofdstukken en 3.280 frames bij 25 beelden per seconde. Per frame zijn de linker- en rechterhelft in verkleinde grijswaarden vergeleken met de bijbehorende appbeelden. De vergelijking laat compressieverschillen toe. Daarnaast zijn representatieve houdingen visueel bekeken.

## App en installatie

- De 25 regressiesuites en de aanvullende 60 controles uit r1, 54 uit r2 en 44 uit r3 slaagden. Ook de schermstructuur, oefengids en skillkaart zijn gecontroleerd.
- Alle JavaScript-bestanden zijn op syntaxis gecontroleerd. De offlinecache bevat 328 gecontroleerde bestanden. De ZIP bevat daarnaast de serviceworker, .nojekyll en twee Markdown-bestanden.
- De tests van de serviceworker simuleren onder meer de overgang vanaf r3, herstel bij een onvolledige download en offlinegebruik. De scripts voor Dropbox, de trainingsplanner en de registratie van trainingen zijn ongewijzigd.

## Grenzen van de controle

De appcontroles gebruiken Node.js met gesimuleerde browserfuncties, opslag en netwerk. Er is geen praktijktest uitgevoerd op Android, Windows, GitHub Pages of een gekoppeld Dropbox-account. De metingen en beeldcontroles kunnen kleine visuele afwijkingen of doorsnijdingen tussen oppervlakken niet volledig uitsluiten. In INSTALLATIE.md staan de stappen voor de praktijkcontrole.
