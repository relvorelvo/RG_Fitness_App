# RG Fitness App 3.12.2

Offlineversie **3.12.2-a80ee46cc2e59f63**. De controles gebruikten geïsoleerde gegevens. Er is niets op GitHub gepubliceerd of naar een persoonlijk Dropbox-account geschreven.

## Gezamenlijke controlelijst voor 3.12.1 en 3.12.2

1. **Update** — Kijk bij Meer → Over de app of 3.12.2 wordt getoond. Controleer je laatste training en enkele eigen instellingen. Wacht tot de synchronisatiestatus meldt dat de app offline beschikbaar is.
2. **Oefeningengids** — Kies bij Trainen → Oefeningengids het filter Met animatie. Kies Pike en handstand en zoek op ‘pike’. Bekijk een oefening, ga terug en controleer of je selectie bewaard blijft. Wissel snel naar een andere oefening en controleer of naam en beweging overeenkomen.
3. **Beeld** — Probeer bij Y-T-W raises de drie fasen en halve snelheid. Pauzeer en schakel de accenten uit. Bekijk een Full L-sit en een Reverse lunge in beide kleurstanden. Vergelijk ook de push-up en knee-to-wall met de eerdere versie.
4. **Voorstel** — Kies in Slimme training de locatie, tijd, energie en trainingsvormen. Sluit een spiergroep uit, zet een oefening vast en voeg cardio op de eerste plek toe. Verplaats een oefening en controleer of die in beeld blijft. Start en kijk of de eerste oefening meteen opent.
5. **Werksets** — Voeg één warming-up toe voor de eerste krachtset. Wijzig op Android het gewicht met het schermtoetsenbord en tik meerdere keren op plus of min bij herhalingen. Controleer de scrollpositie, de inspanningsknoppen en de kleur van de oefening na een gedeeltelijke en volledige afronding.
6. **Tijd** — Controleer of de rusttimer bovenaan blijft tijdens het scrollen. Noteer de resterende rust en vergrendel de telefoon langer dan die tijd. Controleer bij terugkomst de trainingstijd en de afgelopen rust. Controleer daarna of handmatig pauzeren beide timers stilzet.
7. **Offline en synchronisatie** — Open offline een nieuwe animatie. Registreer een set, vul eventueel de context in en rond de sessie na bevestiging af. Ga weer online en controleer of de sessie één keer in de historie op de pc verschijnt en open onderdelen als overgeslagen zijn gemarkeerd.

## Uitgevoerde technische controles

- De 20 bestaande testscripts zijn geslaagd. Daarvan rapporteerden er 19 samen 433 geslaagde controles, inclusief de acht specifieke tests van 3.12.1. Het andere script opende de progressieschermen zonder historie en met de twee referentiedatasets van elk 29 sessies.
- Zeven aanvullende controles voor 3.12.2 verifieerden de 78 unieke koppelingen, de 47 basisniveaus, de volledige bestandslijst, de instructies en alle 232 detailweergaven op drie verschillende voortgangsstanden. Het opbouwen van de detailweergaven liet de opgeslagen trainingsstatus ongewijzigd.
- Chrome laadde de 78 animaties in donkere stand en de lichte voorbeelden van Full planche en Knee-to-wall. De test omvatte zoeken binnen een reeks, teruggaan, fasen, snelheid, herhalen, tijdlijn, pauze, het extra aanzicht van de squat en wisselen van spieraccenten. Na correctie van een vertraagde dialoogsluiting slaagde ook de snelle wissel naar Full planche.
- In Chrome zijn bij 360 pixels breedte de voorkeuren, spierkaart, skillkaart, invoegpositie, invoerfocus, rusttimer, overzicht, context en navigatie getest. Bij 1366 pixels zijn overzicht, vroeg afronden, voorkeuren en de lichte planche getest. Bij 390 pixels zijn de voorkeuren in alle acht combinaties van thema en kleurmodus gecontroleerd.
- Alle 316 H.264-bestanden zijn volledig gedecodeerd met FFmpeg. De 284 nieuwe video's bevatten elk 120 beelden in 4,8 seconden. De 32 bestanden uit 3.12.1 zijn byte voor byte behouden. De 316 bestanden bestaan uit vier varianten voor elk van 78 oefeningen en vier extra varianten voor het tweede aanzicht van de squat.
- De offlinecontrole omvatte 336 bestanden. De 11 tests van de service worker, 27 synchronisatietests met een gesimuleerde Dropbox en zes updatetests vallen binnen de regressietests. Alle video's zijn in de offline-simulatie zonder netwerk uitgelezen en vergeleken met de bronbestanden. Een extra onderbreking in de laatste downloadgroep liet de vorige cache intact.

## Grenzen van de controles

Chrome draaide met tijdelijke testgegevens. De service worker is apart met gesimuleerde browserfuncties getest. De echte GitHub Pages-update, Dropbox-koppeling, Android-schermvergrendeling, trillingen, geluid en het fysieke schermtoetsenbord zijn niet op je apparaten getest. Android kan het rustsignaal vertragen of onderdrukken. De animaties zijn illustraties en zijn niet door een onafhankelijke trainer beoordeeld.
