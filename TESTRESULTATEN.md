# Controles van RG Fitness App 3.12.1

Offlineversie **3.12.1-495a552751dcd8e3**. De tests gebruikten lokale, geïsoleerde gegevens. Er is niets op GitHub gepubliceerd of naar een persoonlijk Dropbox-account geschreven.

## Geslaagd

- JavaScript-syntaxis en laden van de scripts in de volgorde van index.html.
- 19 bestaande regressiescripts, bijgewerkt voor de nieuwe versie, de gewijzigde klokregels en het vervallen van de losse warming-up. Daarvan rapporteerden 18 scripts samen 425 geslaagde testgevallen. Het overige script doorliep de progressieschermen met een lege historie en de twee referentiedatasets van 29 sessies. Het hersteladvies verschilde zoals verwacht.
- Acht aanvullende tests voor de warming-up, tijd zonder tussentijdse kloksignalen, rust na een oefeningwissel en herladen, handmatige pauze, schermwissels, context en overslaan, cardio op positie één en een training van 150 minuten.
- Browserproef in Chrome met een geïsoleerde gegevensopslag. Op 360 pixels zijn voorkeuren, spierkaart, skillkaart, verplaatsen, invoegpositie, invoerfocus, rusttimer, overzicht, context en navigatie getest. Op 1366 pixels zijn overzicht, vroeg afronden en voorkeuren getest. De voorkeuren zijn bij 390 pixels gecontroleerd in de acht combinaties van thema en kleurmodus.
- Chrome laadde alle zeven geanimeerde oefeningen, het extra frontale aanzicht, een variant zonder spieraccenten en een daglichtvariant. Alle 32 videobestanden zijn volledig gedecodeerd met FFmpeg. Elk bestand bevat 144 beelden op 30 beelden per seconde. De goedgekeurde push-up en knee-to-wall zijn byte voor byte vergeleken met de referenties.
- 52 gecontroleerde offlinebestanden. De 11 tests van de service worker omvatten installatie, onderbroken installatie, herstel, beschikbaarheid van de video’s en een offline sessie. Daarnaast zijn 27 synchronisatietests met een gesimuleerde Dropbox en zes updatetests uitgevoerd. Deze aantallen zijn onderdeel van de regressietests.

## Nog op eigen toestel te controleren

1. Noteer de resterende rust, vergrendel de telefoon langer dan die tijd en controleer bij terugkomst de trainingstijd en de afgelopen rust. Test geluid en trillen ook bij je gewone batterij- en geluidsinstellingen.
2. Wijzig op Android het gewicht met het schermtoetsenbord en tik meerdere keren op plus of min bij herhalingen. De browserproef controleerde invoerfocus. Het fysieke Android-toetsenbord en schermvergrendeling zijn niet getest.
3. Wacht na publicatie op de melding dat de app offline beschikbaar is. Open offline een oefenvoorbeeld en hervat een lokale training. Rond deze af, ga weer online en controleer de historie op de pc. De echte Dropbox-koppeling en GitHub Pages-update zijn niet live getest.
