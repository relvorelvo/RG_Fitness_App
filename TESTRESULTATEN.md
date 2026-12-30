# RG Fitness App 3.12.2

Offlineversie **3.12.2-caacb5a6f31ada0a**. De controles gebruikten geïsoleerde gegevens. Er is niets op GitHub gepubliceerd of naar een persoonlijk Dropbox-account geschreven.

## Gezamenlijke controlelijst voor 3.12.1 en 3.12.2

1. **Update** — Kijk bij Meer → Over de app of 3.12.2 wordt getoond. Controleer je laatste training en enkele eigen instellingen. Wacht tot de synchronisatiestatus meldt dat de app offline beschikbaar is.
2. **Oefeningengids** — Kies bij Trainen → Oefeningengids het filter Met animatie. Kies Pike en handstand en zoek op ‘pike’. Open Pike hold, wissel van aanzicht en blader met Vorige van resultaat 1 naar 4. Ga met Volgende terug naar 1. Keer via de pijl terug naar de lijst en controleer je filter. Wissel snel naar een andere oefening en controleer of naam en beweging overeenkomen.
3. **Beeld** — Probeer bij Y-T-W raises de drie fasen en halve snelheid. Pauzeer en controleer of de spieraccenten en de legenda zichtbaar blijven. De schakelaar is verwijderd. Bekijk een Full L-sit en een Reverse lunge in beide kleurstanden. Vergelijk ook de push-up en knee-to-wall met de eerdere versie.
4. **Voorstel** — Kies in Slimme training de locatie, tijd, energie en trainingsvormen. Sluit een spiergroep uit, zet een oefening vast en voeg cardio op de eerste plek toe. Verplaats een oefening en controleer of die in beeld blijft. Start en kijk of de eerste oefening meteen opent.
5. **Werksets** — Voeg één warming-up toe voor de eerste krachtset. Wijzig op Android het gewicht met het schermtoetsenbord en tik meerdere keren op plus of min bij herhalingen. Controleer de scrollpositie, de inspanningsknoppen en de kleur van de oefening na een gedeeltelijke en volledige afronding.
6. **Tijd** — Controleer of de rusttimer bovenaan blijft tijdens het scrollen. Noteer de resterende rust en vergrendel de telefoon langer dan die tijd. Controleer bij terugkomst de trainingstijd en de afgelopen rust. Controleer daarna of handmatig pauzeren beide timers stilzet.
7. **Offline en synchronisatie** — Open offline een nieuwe animatie. Registreer een set, vul eventueel de context in en rond de sessie na bevestiging af. Ga weer online en controleer of de sessie één keer in de historie op de pc verschijnt en open onderdelen als overgeslagen zijn gemarkeerd.

## Controle van de schouders in revisie 4

Bekijk de calf raise, slow calf raise en de eenbenige varianten van achteren. Controleer bij de pull-up de overgang van rug naar arm in de hang, halverwege en bovenaan. Wissel van licht naar donker. De beelden zijn vergeleken met revisie 3 en de gewijzigde mediabestanden zijn gecontroleerd op basis van hun inhoud.

## Extra controles voor revisie 3

1. Controleer de greepaanduiding onder de chin-up en pull-up. Bekijk ook beide L-sit-varianten.
2. Bekijk bij halve snelheid de polsen bij crunch, sit-up en reverse lunge. Bekijk de schouders bij de calf raises en de pull-up.
3. Vergelijk de twee bankjes bij decline row en decline push-up. Controleer de schoenen bij de tuck handstand, beide tuck front levers en de tuck front lever row.
4. Zoek in de gids naar Single-leg hamstring slide. Controleer het contact van de hiel met de glijschijf en de materiaalinstelling voor thuis.
5. De rugreeks eindigt bij Prone lat pulldown. Controleer na synchronisatie of deze wijziging op beide apparaten zichtbaar blijft.

## Beoordeling van de beelden

- Bekijk de elleboog en de bovenarm bij de push-up, dips en explosive pull-up. Let bij de archer push-up op de handen en tenen op de vloer.
- Vergelijk beide aanzichten van Advanced tuck L-sit, Tuck handstand, Tuck front lever en One-leg planche. Bekijk bij de statische houdingen het contact met het materiaal en de ruimte onder de voeten.
- Bekijk de plaatsing van de voeten bij de planche lean en de afstand tussen schoen en muur bij knee-to-wall. De weergegeven afstand is een voorbeeld.
- Controleer de greep bij de rows en de accenten bij de forearm plank, Y-T-W raises, reverse snow angels en assisted pistol squat. De accenten geven een selectie van de betrokken spieren aan. Persoonlijke wijzigingen in spierbelasting kleuren het vaste beeld niet opnieuw in.

## Uitgevoerde technische controles

- Twaalf extra controles voor revisie 3 zijn geslaagd. Ze omvatten het laden van het vervallen niveau, historiebehoud, herhaalde synchronisatie met een oud profiel, JSON-herstel, de verbindingen op de skillkaart, de nieuwe materiaalkeuze en de greepaanduidingen.
- De 20 bestaande testscripts zijn geslaagd. Daarvan rapporteerden er 19 samen 433 geslaagde controles, inclusief de acht specifieke tests van 3.12.1. Het andere script opende de progressieschermen zonder historie en met de twee referentiedatasets van elk 29 sessies.
- Acht aanvullende controles voor 3.12.2 verifieerden de 77 unieke koppelingen, de 46 basisniveaus, de bediening per type, de volledige bestandslijst, de instructies en alle 231 detailweergaven op drie verschillende voortgangsstanden. Het opbouwen van de detailweergaven liet de opgeslagen trainingsstatus ongewijzigd.
- Chrome laadde de 77 voorbeelden in beide kleurstanden. De test omvatte zoeken binnen een reeks, teruggaan, fasen, snelheid, herhalen, tijdlijn, pauze, het extra aanzicht van de squat en de vaste legenda zonder schakelaar. Wisselen tussen beide aanzichten en rondbladeren in een gefilterde lijst zijn getest. Een rechtstreeks geopende oefening bood de volledige reeks aan.
- In Chrome zijn bij 360 pixels breedte de voorkeuren, spierkaart, skillkaart, invoegpositie, invoerfocus, rusttimer, overzicht, context en navigatie getest. Bij 1366 pixels zijn overzicht, vroeg afronden, voorkeuren en de lichte planche getest. Bij 390 pixels zijn de voorkeuren in alle acht combinaties van thema en kleurmodus gecontroleerd.
- Alle 156 bestanden zijn volledig gedecodeerd met FFmpeg. Er zijn 55 bewegende oefeningen plus het extra aanzicht van de squat, elk in twee kleurstanden. Dit levert 112 video's van 120 beelden op. De 22 vaste houdingen gebruiken 44 WebP-bestanden, elk met twee aanzichten.
- De offlinecontrole omvatte 176 bestanden. De 11 tests van de service worker, 27 synchronisatietests met een gesimuleerde Dropbox en zes updatetests vallen binnen de regressietests. Alle mediabestanden zijn in de offline-simulatie zonder netwerk uitgelezen en vergeleken met de bronbestanden. Een extra onderbreking in de laatste downloadgroep liet de vorige cache intact.

## Grenzen van de controles

Chrome draaide met tijdelijke testgegevens. De service worker is apart met gesimuleerde browserfuncties getest. De echte GitHub Pages-update, Dropbox-koppeling, Android-schermvergrendeling, trillingen, geluid en het fysieke schermtoetsenbord zijn niet op je apparaten getest. Android kan het rustsignaal vertragen of onderdrukken. De animaties zijn illustraties en zijn niet door een onafhankelijke trainer beoordeeld.
