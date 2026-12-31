# Technische controle van RG Fitness App 3.12.3-r1

De installatie is gebaseerd op versie 3.12.3. De offlineversie is **3.12.3-r1-1fee90849ea47020**. Het gegevensformaat en de synchronisatiecode zijn ongewijzigd.

## Resultaten

- De syntaxis van de JavaScript-bestanden en de koppelingen tussen de gids, instructies en mediabestanden zijn gecontroleerd. De 20 bestaande regressiesuites zijn geslaagd. Verwachte aantallen en versieverwijzingen in de controles zijn bijgewerkt.
- De weergave van 232 standaarditems is gecontroleerd bij de startniveaus en de laagste en hoogste niveaus. Alle 46 basisniveaus van de skillreeksen zijn nog gekoppeld. De 105 voorbeelden hebben elk een eigen identificatie en tekstuitleg.
- De gesimuleerde bediening controleert beide kleurstanden, de 27 vrije gewichten, de kabelvariant, zoeken en filteren, gripteksten, de videobediening en behoud van gebruikersgegevens bij bladeren.
- De thuismateriaaltest omvat alle vier combinaties van bank en dumbbells. De kabelvariant blijft standaard in de gym. Een proef met een oude dumbbellsessie van 12 kg en een kabelsessie van 25 kg gaf afzonderlijke gewichtssuggesties. De oude oefeningsnaam in de historie bleef intact.
- De oriëntatie van de vingers, duim en hand is per bewegingsstap aan beide zijden doorgerekend. Bij de vier curls is de grootste draaiing tussen twee opeenvolgende beelden ongeveer 3 graden. De persbewegingen en squat zijn gecontroleerd op richting van de greep.
- FFmpeg heeft de 56 opnieuw gemaakte bestanden volledig gedecodeerd. Ieder bestand bevat 120 beelden van 704 × 528 pixels in 4,8 seconden, H.264, 25 beelden per seconde en geen geluidsspoor. De 156 overige mediabestanden komen byte voor byte overeen met de vorige versie. Voor de visuele beoordeling zijn meerdere momenten in de bewegingen bekeken.
- De serviceworker is getest met 232 bestanden. Onder meer alle 212 offline mediabestanden, een onderbroken installatie, het detecteren van onjuiste inhoud, herstel van ontbrekende bestanden en het opruimen van de vorige appcache zijn gecontroleerd.

## Grenzen van de controle

De interface, opslag, serviceworker en Dropbox zijn met nagebootste browserfuncties en testgegevens gecontroleerd. Er is geen test op een fysieke Android-telefoon of Windows-pc uitgevoerd. Er is geen live GitHub-publicatie of verbinding met een persoonlijk Dropbox-account gemaakt. De visuele controle is een steekproef en geen biomechanische validatie.

## Korte gebruikerscontrole na publicatie

1. Controleer in Meer → Over de app op beide apparaten de versie 3.12.3-r1.
2. Bekijk bij halve snelheid de barbell curl rond de horizontale stand van de onderarmen. Vergelijk de greep met die van de shoulder press.
3. Bekijk de steunpunten bij de dumbbell row en het vest bij de weighted chin-up en pull-up.
4. Zoek in alle reeksen op “overhead triceps” en vergelijk de filmpjes en registratie van beide varianten.
5. Wacht tot de app offline beschikbaar is. Open vervolgens zonder verbinding een nieuwe animatie en een bestaande vaste houding. Maak daarna opnieuw verbinding.
