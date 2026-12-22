# RG Fitness App 3.6 · Persoonlijk dashboard

## Bijwerken vanaf 3.5

1. Rond open trainingen af. Synchroniseer en bewaar een eigen JSON-export als reservekopie. Wis geen sitegegevens.
2. Pak het archief uit. Plaats de inhoud in de bestaande publicatiemap van relvorelvo/RG_Fitness_App, op hetzelfde niveau als de huidige index.html. Vervang index.html, alle zes JavaScript-bestanden inclusief sw.js, de manifest.webmanifest en beide pictogrammen in één commit. Behoud .nojekyll. Dit document hoeft niet online.
3. Behoud de bestaande Pages-instellingen en Dropbox-redirect https://relvorelvo.github.io/RG_Fitness_App/ . Pas de inhoud van de bestanden niet aan zonder de integriteitswaarden van de offlinecache opnieuw te genereren.
4. Wacht tot GitHub Pages klaar is. Open de gebruikelijke URL online op beide apparaten. Sluit oude tabbladen en de geïnstalleerde app helemaal en open opnieuw. Controleer op beide apparaten de aanduiding 3.6 voordat je nieuwe voorkeuren opslaat. Gebruik geen oude versie meer om te synchroniseren.
5. Controleer je laatste training, bibliotheek en Dropbox-status. Je hoeft geen testbestand te importeren.

## Verkennen

- Ga naar Meer → Demonstratiemodus → Normale maand. Open Progressie. De tien tabbladen zijn horizontaal bereikbaar. De demo draait in tijdelijk geheugen met Dropbox uit. Herladen wist wijzigingen in de demo. Kies Terug naar eigen gegevens om af te sluiten.
- De normale maand bevat 29 sessies. Vermoeidheid wijzigt de context. Beginner, Skills en Stagnatie zijn selecties uit de maand. Jaar herhaalt dezelfde maand twaalf keer en is bedoeld als belastingtest. Datums verschuiven mee met de dag van openen.
- Bij Oefeningen kun je een variant, meetwaarde en vergelijking kiezen. Tik op een punt om de waarde te zien en op de datum voor de historie. Een gouden ring markeert een verbeterde score. Een eerste waarneming is een uitgangswaarde.
- Setbehoud vergelijkt het gemiddelde van de vervolgsets met de eerste set bij gelijk gewicht. Bij 10, 9 en 7 herhalingen is dat 80%. De 1RM is een schatting. Schattingen, spierbelasting, herstel en balans zijn indicaties uit je logboek. Het aantal sets voor duwen en trekken is benaderd op basis van spierbelasting.
- Bekijk Spieren en tik op een spier. Herstel kijkt naar de actuele trainingshistorie. Volume en trends volgen de gekozen periode. Open ook de spierkaart vanuit een slim trainingsvoorstel.
- Gebruik Skills voor eigen vertakkingen en voorwaarden. Eigen stappen volgen je geregistreerde prestaties. Voor bestaande niveaus blijven de normale progressieregels van kracht. Een extra voorwaarde kan progressie tegenhouden. Een aangepaste stap vervangt de bestaande trainingsladder niet.
- Gebruik Doelen voor oefeningen, extra spierprioriteiten en optioneel lichaamsgewicht. Gebruik Inrichting voor de volgorde en zichtbaarheid van overzichtskaarten. Coach toont onder meer de aangeleerde voorkeuren. Ontbrekende oorspronkelijke voorstellen of tijdmetingen worden niet achteraf ingevuld. Planvergelijkingen vereisen een nieuwe slimme training in versie 3.6.

## Controle op eigen apparaten

Kies buiten de demo een favoriet en synchroniseer achtereenvolgens op beide apparaten. Controleer de favoriet en de historie. Bij gelijktijdige wijzigingen aan dezelfde lijst, bijvoorbeeld de doelenlijst, geldt de nieuwste opgeslagen lijst. De laatst geopende tab is lokaal. Controleer na online laden ook of Progressie zonder netwerk opnieuw opent.

## Uitgevoerde controles

- 130 technische en regressiecontroles met Node, waaronder trainingsmodellen, opslag, gesimuleerde Dropbox en offlinecache.
- Chrome op een afgeschermde testlocatie, 142 controles inclusief nieuwe dashboardnavigatie, grafiekbediening, demo-isolatie en breedtes 320, 360 en 1366 pixels. De testhost voegde code toe aan HTML. Alleen in de browserproef was de cachecontrole op die gewijzigde HTML afgestemd. De productieversie controleert de ongewijzigde bestanden.
- Alle tien onderdelen met lege historie en met de twee maandbestanden. Vergelijking van planneruitvoer met en zonder tijdelijke cache voor drie locaties per bestand. Samenvoegen van dashboardvoorkeuren in beide richtingen.
- Geen live Dropbox-account, GitHub-publicatie of fysieke Windows- en Android-apparaten gebruikt.
