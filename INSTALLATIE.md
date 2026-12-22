# RG Fitness App 3.5 – Smart Training

## Bijwerken vanaf 3.4.5.1

1. Rond open trainingen af en wacht op een geslaagde Dropbox-synchronisatie. Maak via Meer ook een lokale back-up. Bewaar die buiten GitHub.
2. Pak de ZIP uit. Plaats de tien appbestanden en het lege bestand .nojekyll samen in de bestaande publicatiemap van RG_Fitness_App, op hetzelfde niveau als de huidige index.html. Vervang de gelijknamige bestanden in één commit. De handleiding mag lokaal blijven. Bij gebruik van de uploadpagina van GitHub kun je .nojekyll zo nodig apart aanmaken. Laat de bestaande Pages-instellingen staan.
3. Open na de publicatie op beide apparaten online https://relvorelvo.github.io/RG_Fitness_App/ en sluit daarna alle open vensters en geïnstalleerde instanties van de app. Open de app opnieuw. Als een update klaarstaat, gebruik dan de updateknop nadat alle trainingen zijn opgeslagen. Wis geen sitegegevens.
4. Controleer bovenaan het label RG FITNESS / 3.5 · SMART TRAINING, je historie en je eigen oefeningen. Onder de synchronisatiestatus hoort na het laden ‘Offline beschikbaar op dit apparaat’ te staan. Open de app één keer online op ieder apparaat voordat je offline gaat trainen.
5. De Dropbox App Key, de bestandsnaam /coach-v3.json en de lokale gegevenssleutels zijn behouden. De bestaande koppeling kan blijven staan. Gebruik bij een nieuwe koppeling exact de Pages-URL hierboven met de afsluitende schuine streep als redirect-URI. Deel nooit tokens of back-ups via GitHub.

## Eerste controle

- Kies op Home of Trainen voor Slimme training samenstellen. Stel locatie, minuten en energie in. Maak desgewenst meerdere trainingsvormen verplicht.
- Zet een oefening vast en genereer opnieuw. De vastgezette oefening blijft staan. Handmatig trainen blijft mogelijk.
- Een slimme training kun je lokaal hervatten. De tijdmeting pauzeert in het overzicht en bij verbergen van de pagina. Controleer bij terugkeer of je de tijdmeting moet hervatten.
- De historie groepeert de opgeslagen onderdelen. Bewerken en verwijderen werkt per onderdeel. Afgeronde prestaties en opgeslagen voorkeuren gaan mee via Dropbox. Lopende trainingen blijven op het apparaat waarop je ze begon. Losse handmatige cardio- en mobiliteitsformulieren gaan bij herladen verloren.
- Controleer bij Meer wat de planner heeft geleerd. Voorkeuren en tijdschattingen zijn afzonderlijk te wissen. Energie begint bij een nieuw voorstel weer op normaal.

## Technische controle

De installatie bevat index.html, manifest.webmanifest, twee iconen, learning.js, planner.js, smart-ui.js, smart-workout.js, sync.js en sw.js. Bewerk of formatteer de bestanden niet tijdens het uploaden. De serviceworker controleert de exacte inhoud. Bij een onvolledige installatie controleer je eerst of alle bestanden samen gepubliceerd zijn.

De release is met 130 technische tests en 88 controles in Chrome 156 gecontroleerd. De browserproef gebruikte een testkopie met een aangepaste HTML-controlewaarde voor de toevoeging door de testhost. De originele cachewaarden zijn afzonderlijk gecontroleerd. De Dropbox-proeven gebruikten gesimuleerde antwoorden. De feitelijke Pages-publicatie, live synchronisatie, schermvergrendeling en een offline herstart op Android en Windows vragen nog een praktijkcontrole.
