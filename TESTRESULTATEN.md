# RG Fitness App 3.12.3 · testverslag

Offlineversie **3.12.3-ec148a22e9dc7170**. Uitgangspunt is 3.12.2 revisie 4. Er is geen wijziging in het gegevensformaat.

## Uitgevoerde controles

- Alle 20 bestaande regressiesuites eindigden succesvol. De versieverwachting en de controles van de offlinebestanden zijn aangepast aan deze release. Getest zijn onder meer planner, timers, skills, historie, voortgang, thema’s, synchronisatie met een nagebootste Dropbox en het uitstellen van updates tijdens een training.
- De gids bevat 104 unieke voorbeelden bij 231 standaarditems. Bij de beginstand en de laagste en hoogste niveaus zijn de details gecontroleerd. De 46 niveaus van alle acht basisreeksen blijven bereikbaar. Alle 27 nieuwe koppelingen komen overeen met de planning.
- Alle 54 nieuwe MP4-bestanden zijn volledig gedecodeerd met FFmpeg. Elk bestand bevat 120 beelden van 704 × 528 pixels, 25 beelden per seconde, H.264 en geen geluidsspoor. De 156 bestaande mediabestanden zijn byte voor byte gelijk aan revisie 4. Voor alle nieuwe oefeningen zijn meerdere houdingen visueel bekeken.
- Bij gesimuleerde bediening van de JavaScript-interface zijn de zes nieuwe filteropties, de volgorde, beide kleurstanden, de 27 bronpaden per stand, de twee grepen, de bediening van de speler, de zoekfunctie, de twee Reverse lunges en het behoud van de trainingsgegevens gecontroleerd.
- De serviceworker is in een gesimuleerde browseromgeving getest met 230 bestanden. Alle 210 mediabestanden zijn uit de offlinecache gelezen en vergeleken met de bestanden op schijf. Onderbrekingen, onjuiste inhoud, later herstel en het opruimen van de vorige offlineversie zijn getest.

## Grenzen van de controle

De afzonderlijke testbrowser kon geen verbinding maken met de lokale testserver. Een visuele eindtest van de gebruikersinterface in Chrome op Android of Windows en een live test van de uitrol via GitHub Pages staan daarom nog open. Er is geen persoonlijk Dropbox-account gebruikt.

## Korte controle na publicatie

1. Open op beide apparaten Meer → Over de app. Controleer het versienummer, je historie en een eigen oefening.
2. Open de reeks Vrije gewichten. Bij een ongewijzigde bibliotheek zie je 27 voorbeelden. Blader door de drie deadlifts en zoek op RDL. Controleer of de twee Roemeense varianten overblijven.
3. Probeer de twee Reverse lunges, de vlakke en schuine bench press en het verschil tussen Weighted pull-up en Weighted chin-up. Test pauze, halve snelheid, de tijdlijn en het wisselen van licht naar donker.
4. Wacht tot de app offline beschikbaar is. Open vervolgens zonder verbinding een nieuw filmpje en een bestaande vaste houding. Maak daarna opnieuw verbinding.
