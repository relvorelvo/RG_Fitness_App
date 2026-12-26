# RG Fitness App 3.7.4 · Mobiliteit en gewrichtskaart

## Bijwerken vanaf 3.7.3

1. Rond open trainingen af, synchroniseer beide apparaten en bewaar via Meer → Gegevensbeheer → Exporteer back-up een aparte JSON-kopie. Laat de sitegegevens en de bestaande Dropbox-koppeling staan.
2. Sluit de app en oude tabbladen op beide apparaten. Pak de ZIP uit en zet de bestanden in de bestaande publicatiemap van relvorelvo/RG_Fitness_App, op hetzelfde niveau als de huidige index.html. Vervang de vorige bestanden en neem ook themes.css en themes.js mee. INSTALLATIE.md hoeft niet online.
3. Publiceer alle appbestanden samen in één commit. Behoud .nojekyll, beide pictogrammen en de bestaande Pages-instellingen. Wijzig de regeleinden niet. De offlinecache vergelijkt de bestanden met een controlegetal per bestand.
4. Houd de Dropbox-redirect op https://relvorelvo.github.io/RG_Fitness_App/ inclusief de afsluitende slash. Je hoeft geen nieuwe Dropbox-app te maken of een back-up te importeren.
5. Open de URL na publicatie eerst online op beide apparaten. Gebruik de updateknop als die verschijnt of sluit de app helemaal en open opnieuw. Controleer via Meer → Over de app of beide apparaten versie 3.7.4 tonen.
6. Klap de synchronisatiestatus bovenaan uit en wacht op de melding ‘Offline beschikbaar op dit apparaat.’ Controleer je laatste training. Als de installatie onvolledig blijft, controleer of alle bestanden samen gepubliceerd zijn en het oorspronkelijke formaat hebben. Wis geen sitegegevens om een oude versie te vervangen.

## Gewrichtskaart in 3.7.4

Open Progressie → Mobiliteit en tik op een punt of een regionaam. Op de telefoon staan de details onder de kaart. Op een breed scherm staan ze ernaast. Je kunt tussen voor- en achterkant wisselen. Periode en locatie bovenaan begrenzen de weergegeven historie.

| Weergave | Betekenis |
| --- | --- |
| Verloop | Eerste en laatste geldige testresultaat van dezelfde meting in de gekozen periode. ↑ is hoger, ↓ lager, = gelijk en ↕ een tegengestelde verandering per kant. 1 betekent één meting en – betekent geen meting. |
| Links en rechts | De laatste geldige meting van beide kanten. ≠ betekent verschil en = gelijk. Bij afstanden zie je ook het verschil in centimeter. Posities worden met hun eigen omschrijving weergegeven. |
| Oefendagen | Elke datum met een uitgevoerde oefening voor die regio telt één keer. Een deep squat hold telt mee bij heupen én enkels. Een losse meting telt hier niet mee. |

De kaart gebruikt de actieve oefeningen uit jouw bibliotheek. Een specifieke test gaat voor een gedeelde test als beide gegevens hebben. Bij Enkels staat daarom de Knee-to-wall meting vooraan. Selecteer een andere test om de eigen resultaten en grafiek te bekijken. De pijlen op de kaart blijven gebaseerd op de voorkeursmeting per regio. Bij meerdere sets geldt de beste geldige waarde per kant. Een uitroepteken markeert een pijnmelding bij de laatste test. Sets met pijn tellen niet mee bij het bepalen van het meetresultaat. De kaart beschrijft je registraties en geeft geen oordeel over de gezondheid van een gewricht.

### Vanuit de kaart aan de slag

- Selecteer een regio en kies onder Metingen of Oefeningen wat je wilt doen. Gebruik Bekijk grafiek om direct naar de interactieve grafiek te springen. Een oefenduur in seconden en een meting van het bereik hebben elk hun eigen verloop.
- Controleer de startlocatie. Een actief locatiefilter bepaalt ook waar je start. De app controleert of de oefening daar beschikbaar is. Bij een open training blijft de invoer bewaard en start er geen nieuwe sessie.
- Start meting opent een losse test met lege invoervelden. Start oefening gebruikt je bestaande mobiliteitstraining. Je kunt onderdelen toevoegen en sluit af met Training afronden. De kaart is ook bereikbaar via Trainen → Mobiliteit → Kies op de gewrichtskaart.
- Kies Doel instellen om een persoonlijk doel te maken. Voor metingen met twee kanten kies je links, rechts of beide. Bij Shoulder circles registreer je de draairichtingen voorwaarts en achterwaarts. Doelen volgen de volledige historie. Via Progressie → Doelen → + Nieuw doel → Mobiliteit kun je eveneens op de kaart kiezen.
- Open Gerelateerde skills om de bijbehorende stap op de skillkaart te bekijken. Kies op de skillkaart een zichtbare mobiliteitsoefening en tik op Naar gewrichtskaart om terug te springen.

### Eigen metingen en oudere gegevens

Vul bij een eigen mobiliteitsoefening in Oefeningenbeheer het lichaamsgebied in. Bij Doel kun je ‘meting’ invullen om een test te maken. De kaart kent standaard schouders, bovenrug, rug, polsen, heupen, heupflexoren, hamstrings en enkels. Nek, ellebogen en knieën verschijnen zodra er bijbehorende actieve oefeningen zijn. Afwijkende namen blijven via Regio kiezen vindbaar.

Nieuwe registraties bewaren de meetvorm, zijden en eventuele positieopties. Een gewijzigde meetvorm kan daardoor apart blijven van eerdere registraties. Historie van vóór 3.7.4 bevat die informatie niet altijd. De app gebruikt in dat geval de huidige oefeningsinstellingen. Maak bij verandering van eenheid of positieschaal bij voorkeur een nieuwe oefening. Een back-up van je oude gegevens blijft verstandig.

## Persoonlijk dashboard uit 3.7.3

Veeg op een smal scherm horizontaal door de tabbladen bovenaan. Tik op de periode om de datums, locatie of vergelijking te veranderen. De vorige periode is direct voorafgaand en even lang. Bij de laatste vijf metingen per oefening kunnen de datums per variant verschillen.

- **Overzicht** telt een gecombineerde training één keer. De cirkel toont trainingen per locatie. Tik op een locatie om te filteren en tik opnieuw om het filter op te heffen. De gemeten tijd is de som van opgeslagen sessietijden. Rust tussen sets telt mee zolang de oefening open blijft. Expliciete pauzes, tijd op de achtergrond en het trainingsoverzicht tellen bij slimme trainingen niet mee. De timer voor de warming-up moet gestart zijn om die tijd te registreren. Trainingen zonder tijdmeting verhogen alleen de aantallen. Het aantal records telt verbeterde meetwaarden, ook als je tijdens dezelfde training meerdere records behaalt. Je eerste meting is een uitgangswaarde.
- **Oefeningen** opent een grafiek per variant. Kies een meetwaarde en tik op een punt om de datum en werksets te zien. Onder Sets vergelijken kies je een eerdere of latere uitvoering. Krachttrend gebruikt de geschatte 1RM bij maximaal twaalf herhalingen. Setbehoud vergelijkt het gemiddelde van de vervolgsets met de eerste set bij gelijk gewicht. Bij 10, 9 en 7 herhalingen is dat 80%. De tweede lijn kan een andere waarde of oefening laten zien. Bij relatieve verandering begint elke lijn bij 0%. De meetpunten tonen de oorspronkelijke waarden, ook bij een trendlijn. De datumknop opent de historie.
- **Cardio** houdt apparaten en programma’s apart. De conditietrend vergelijkt de eerste en laatste beschikbare prestatie bij dezelfde duur, weerstand en helling als de laatste registratie. RPE is de ervaren inspanning. Onder Instellingen kun je de selectie verfijnen. Bij een handmatige vergelijking met een ander profiel gelden de extra filters voor de eerste lijn.
- **Mobiliteit** groepeert per regio. Bij bilaterale metingen zie je links en rechts op één schaal en het absolute verschil. Bij een gekoppelde, zichtbare skill kun je naar de kaart springen.
- **Statistieken** toont de gekozen periode en een kalender met eigen maand- en jaarbediening. De kalender volgt het locatiefilter. Tik op een dag voor de trainingen en records. De jaarweergave begint bovenaan met maandag en is horizontaal schuifbaar. De kleur geeft per dag de gekozen maat weer. Zware werksets en ervaren cardio-inspanning hebben elk een eigen schaal. Dagen zonder registratie zijn geen bewijs dat je rust hebt genomen. Een geoefende skill is niet automatisch behaald.
- **Coach** koppelt observaties aan concrete prestaties. Bekijk de meetpunten of maak waar beschikbaar een voorstel met extra aandacht voor de spiergroep. De coach past je planning nooit vanzelf aan.
- **Doelen** toont open en behaalde doelen. De ring en balk volgen het beste geldige resultaat over de volledige historie. Ook de skillstatus blijft over alle perioden zichtbaar.
- **Inrichting** biedt Basis, Compact, Analyse en Skills. Gebruik de greep of de pijlen voor de volgorde. Toon of verberg kaarten en kies Breed of Half voor de pc. Op de telefoon staan alle kaarten onder elkaar. Het voorbeeld volgt direct je wijzigingen. De kaartindeling, favorieten en standaardperiode vallen onder je profiel en gaan mee via de bestaande Dropbox-synchronisatie. Als je tegelijk op twee apparaten een indeling wijzigt, geldt de laatst opgeslagen indeling. Het kleurthema blijft lokaal.

## Weergave en trainingen uit 3.7.2

Onder Meer → Weergave kies je een visueel thema. De miniaturen tonen de kleuren en het beeld op Home. Het vinkje geeft je huidige keuze aan. De stijl wijzigt meteen.

| Thema | Startscherm | Skillkaart |
| --- | --- | --- |
| Mint | Donkerblauw en zachte mintgroene lijnen | Lichtgevende cirkels |
| Daglicht | Warme achtergrond met een zon en heuvels | Pastelkleurige cirkels |
| Tempo | Antraciet met oranje diagonalen | Zeshoeken met veel contrast |
| Bries | Waterfoto, wit en zeegroen met limoengroene actiekleur | Afgeronde vierkanten |

Mint is de standaard. De keuze wordt lokaal per profiel en browser bewaard. Je kunt verschillende stijlen op je telefoon en pc gebruiken. Het thema wordt niet in je JSON-back-up of in Dropbox opgeslagen. De demo bewaart je keuze alleen tijdelijk. De opstartafbeelding en het apppictogram van het besturingssysteem blijven hetzelfde.

De achtergrondbeelden, pictogrammen en lettertypen staan in de appbestanden. Het ontwerp heeft geen externe fotodienst, webfonts of abonnement nodig. De licentieteksten van de gebundelde lettertypen staan in themes.css. Bries gebruikt één vaste waterfoto.

Op Home vind je de thuistraining, Smart Training, je doelen, progressie en historie. Bestaande ingeplande routines en de optie om een training te hervatten blijven beschikbaar. De begroeting volgt het tijdstip op je apparaat.

Tijdens krachttraining en calisthenics staat één set centraal. Tik op een set om die te bewerken of kies Alle voor het volledige overzicht. Na het afronden komt de volgende open set in beeld. Met + Werkset of + Warming-up voeg je een set toe. Onder Uitvoering en advies vind je uitleg en belastingadvies. De bestaande opties voor inspanning, links en rechts en het type registratie zijn behouden.

## Eerdere functies uit 3.7.1

### Persoonlijke doelen

Open Progressie → Doelen → + Nieuw doel. De volledige historie telt mee. De periode en het locatiefilter op de andere tabbladen veranderen je doelen niet. Bij een streefdatum blijft het doel ook na die datum zichtbaar. Een behaald doel telt niet langer mee als open doel voor de planner.

- Kies bij kracht een spier op de voor- of achterkant van de spierkaart of via de keuzelijst. Kies daarna de oefening, de maat, het aantal sets en eventuele aanvullende voorwaarden. Voor een bench press van 3 × 12 met 60 kg vul je 60 kg, 3 sets en minimaal 12 herhalingen in. De drie werksets moeten in dezelfde training zijn uitgevoerd. Opwarmsets tellen niet mee. De balk volgt je beste geldige resultaat. De laatste registratie staat er apart bij.
- Kies bij calisthenics een stap op de skillkaart en tik op Kies als prestatiedoel. Je mag ook een latere stap volgen. De gekozen stap blijft gekoppeld wanneer je verder komt. Een prestatiedoel ontgrendelt geen niveau. Een ster op de kaart blijft een afzonderlijke voorkeur.
- Kies bij cardio bijvoorbeeld Crosstrainer, Heuvels, km en doelwaarde 6. Met niveau 7 en duur 30 vergelijk je alleen die combinatie. Vul een apparaatprofiel in om verder te filteren. Lege filters laten alle bijbehorende varianten toe. Gebruik voor profielen en programma’s dezelfde spelling als bij de registratie.
- Kies bij mobiliteit een lichaamsregio en een oefening of meting. Bij een tweezijdige meting kies je links, rechts of beide. Bij beide kanten bepaalt de laagste meting of je het doel hebt gehaald.
- Je kunt de plannerprioriteit aanpassen. Met Alleen volgen krijgt het doel zelf geen extra gewicht in Smart Training. Voor numerieke doelen kun je tussenstappen invullen, bijvoorbeeld 50; 55 op weg naar 60 kg. Onder Registraties staan de eerdere prestaties.
- Spiergroepen met voorrang en Lichaamsgewicht staan onderaan in uitklapbare secties.

### Mijn gymroutines

Ga naar Trainen → Mijn gymroutines of Meer → Oefeningen en routines. Gebruik + Nieuwe routine, vink de oefeningen aan en bewaar de selectie. Onder Routine beheren kun je de selectie bijwerken, een favoriet instellen, hernoemen, dupliceren en verwijderen. Een kopie begint zonder afspraken. Verwijderen vraagt bevestiging en laat trainingshistorie staan.

- Open Oefeningen en inzetbaarheid voor de inschatting per oefening. Een ontbrekende geschiedenis wordt als zodanig aangegeven. De inschatting is gebaseerd op geregistreerde belasting.
- Start nu gebruikt de gewone gymtraining. Een eventueel vooraf ingeplande skill op dezelfde route blijft volgens de bestaande regels voorrang krijgen. Je ziet deze keuze bovenaan.
- Slim aanpassen maakt een eenmalig voorstel. De app zoekt een inzetbaar alternatief, vermindert zo nodig het aantal sets of laat een oefening weg. Ook de uitsluitingen van de planner en Automatisch opnemen in trainingen tellen mee. Controleer het voorstel en de uitleg. Je kunt oefeningen en sets wijzigen voordat je begint. De opgeslagen selectie blijft gelijk.
- Met Inplannen kun je een of meer afzonderlijke dagen kiezen. Op Home verschijnt de eerstvolgende afspraak. Via Bekijk planning kun je een afspraak starten, aanpassen voor die training of wissen. Een gekoppelde afspraak verdwijnt uit de open planning na opslaan met ten minste één uitgevoerde oefening. Bij het verwijderen van de bijbehorende registratie kan de afspraak weer zichtbaar worden. Start nu koppelt automatisch aan een afspraak van dezelfde routine voor vandaag.
- De volledige kalender met weekschema is voor v3.9 gepland.

## Skillkaart

Ga naar Progressie → Skills. Gebruik de vijf categorieën of zoek op naam, route of spier. Met Overzicht zie je alle zichtbare stappen. Met de knop in het midden van de zoomknoppen keer je terug naar het lichaam. Selecteer een oefening om de betrokken spieren en je prestaties te bekijken. De figuren zijn symbolen voor het bewegingstype. De kaart bevat 157 stappen voor kracht en calisthenics en 15 ondersteunende mobiliteitsoefeningen. Eigen reeksen blijven in de afzonderlijke editor beschikbaar.

- De gouden lijn volgt een sterdoel. De blauwe stippellijn hoort bij de geselecteerde oefening. Een ster verhoogt de voorkeur voor een passende beschikbare stap. Tijd, herstel en trainingsinstellingen blijven meetellen.
- Kies een oefening of proef en plan deze voor thuis of de gym. Per route en locatie vervangt een nieuwe keuze de vorige. Bekijk en wijzig keuzes via Training op de kaart. De volgende handmatige krachttraining op die locatie neemt de keuze mee. Een nieuw slim voorstel zet deze vast als de trainingsvorm, beschikbaarheid en uitsluitingen passen. Je kunt het voorstel zelf aanpassen. Controleer de totale tijd en de herstelwaarschuwingen. Bij overslaan blijft je keuze staan. Een losse mobiliteitskeuze komt in een mobiliteitstraining of een passend slim voorstel.
- Bij een proef tellen twee afgeronde werksets op minimaal het instapniveau, met inspanning makkelijk of uitdagend. Twee geslaagde trainingen laten je doorgaan als automatische progressie en eventuele voorwaarden dit toestaan. De gewone voortgang op de acht standaardreeksen werkt daarnaast nog steeds. Op de kaart kun je een niveau ook handmatig kiezen.
- Paars gemarkeerde mobiliteit is ondersteunend. De eventuele afzonderlijke mobiliteitsmetingen bij de standaardreeksen blijven gelden. Door Mobiliteit uit te zetten blijven de posities van de andere oefeningen gelijk.

## Je kaart opruimen

Ga naar Meer → Oefeningen en routines → Skillkaart beheren. Zoek op naam of open een reeks. Via Beheren op de kaart kun je ook direct een stap selecteren en bewerken.

1. Van kaart verbergen haalt één stap uit de kaart. De oefening blijft in de bibliotheek en in geschikte trainingen. Selecteer Alleen van de kaart verborgen en kies Op kaart tonen om dit terug te draaien.
2. Deactiveren in de editor haalt de oefening ook uit de trainingskeuze. Via de bibliotheek kun je haar weer activeren.
3. Uit app verwijderen vraagt bevestiging en verwijdert de oefening voor je profiel uit de bibliotheek, kaart en volgende trainingen. Eerdere registraties blijven onderdeel van je historie. Sluit open trainingen eerst af. Bij verwijdering van je huidige standaardniveau kiest de app waar mogelijk de eerdere stap. Bij een onderbroken reeks kun je het juiste niveau zelf instellen. Voor terugzetten van een verwijderde oefening heb je een eerdere back-up nodig. Controleer bij import welke verwijderingen je wilt terugdraaien.

De wijzigingen gaan met de gewone Dropbox-synchronisatie mee naar andere apparaten op hetzelfde profiel. Gebruik overal versie 3.7.4. Oudere versies herkennen de nieuwe gegevens niet.

## Een eigen profiel per browser

Deel alleen de gewone Pages-link. In een lege browser kun je lokaal beginnen, een eigen Dropbox koppelen, een back-up importeren of de demo verkennen. De demo bewaart wijzigingen tijdelijk en synchroniseert niet. Een eventueel bestaande Dropbox-aanmelding in de browser kan de accountkeuze beïnvloeden. Controleer bij Dropbox welk account je toestemming geeft.

Bij een Dropbox-app in ontwikkelstatus kan de eigenaar extra gebruikers toelaten in de [Dropbox App Console](https://www.dropbox.com/developers/apps) via Settings → App configuration → Development users → Enable additional users. Zie de [Dropbox-ontwikkelaarsgids](https://www.dropbox.com/developers/reference/developer-guide). Dit pakket verandert de instellingen van Dropbox of GitHub niet.

Onder Meer → Account en synchronisatie zie je de status en kun je synchroniseren, wisselen of ontkoppelen. Nieuwe koppelingen krijgen een herkenbaar deel van het accountnummer. Geef het profiel eventueel een eigen naam op dit apparaat. De app vraagt geen e-mailadres op. De koppeling van een eerdere versie is herkenbaar aan het label Bestaande Dropbox-koppeling.

- Rond open trainingen af en synchroniseer vóór een wissel. Elk nieuw gekoppeld account heeft een eigen lokale kopie. Na opnieuw koppelen aan hetzelfde account komt deze weer beschikbaar. Ontkoppelen wist de lokale kopie en de cloudgegevens niet.
- Het oude profiel uit 3.6.1 blijft na ontkoppelen of wisselen beschikbaar als lokaal profiel. Dit geldt ook als er nog wijzigingen wachtten. Controleer je back-up en synchroniseer daarom eerst.
- Een nieuw account neemt de inhoud van het lokale profiel niet vanzelf over. Wil je jouw eigen lokale gegevens meenemen, synchroniseer het doelaccount en kies daarna Lokale gegevens overnemen. Controleer het doel en de aantallen voordat je bevestigt. De actie voegt ontbrekende registraties, bibliotheekitems, routines en voorkeuren toe. Bestaande items met dezelfde sleutel blijven behouden. Een back-up terugzetten is een afzonderlijke actie die de actieve gegevens kan vervangen.
- Een accountwisseling geldt voor alle tabbladen van dezelfde browser. Herlaad oude tabbladen. Gebruik op een gedeeld apparaat afzonderlijke browserprofielen. Lokale opslag is geen afgeschermde gebruikerskluis en kan door iemand met toegang tot hetzelfde browserprofiel worden ingezien.

## Mijn thuismateriaal

Ga naar Meer → Mijn trainingsomgeving → Mijn thuismateriaal. Vloer en lichaamsgewicht zijn altijd beschikbaar. Muur, trainingsmat en parallettes staan standaard aan. De lijst volgt de actieve oefeningen die je thuis toestaat. Klap een materiaal open om te zien wat beschikbaar komt en welke combinatie nog ontbreekt. De keuze wordt per materiaal met hetzelfde Dropbox-account gesynchroniseerd.

- Vink een pull-up bar aan en kies Thuistraining samenstellen. Pull-up wordt beschikbaar. Voor Band-assisted pull-up heb je ook weerstandsbanden nodig, voor Weighted pull-up ook een gewichtsvest.
- Vink Springtouw aan voor Touwtjespringen onder Cardio → Thuis. De gym en de buitenlocatie houden hun eigen beschikbaarheid.
- Stel in Oefeningenbeheer per oefening de locatie en Benodigd thuismateriaal in. Binnen een combinatie zijn alle geselecteerde materialen nodig. Een tweede combinatie geeft een alternatief. Voor Inverted row volstaan bijvoorbeeld ringen óf een suspension trainer. Een lege selectie betekent geen extra materiaal.
- Het basisprogramma thuis blijft compact. Kies zelf oefeningen via Thuistraining samenstellen of laat Smart Training rekening houden met je materiaal en de optie Automatisch opnemen in trainingen. De negen toegevoegde varianten voor kracht en mobiliteit staan standaard op handmatige selectie. Bestaande trainingshistorie blijft zichtbaar als je materiaal uitzet.
- Controleer de wijziging na synchronisatie op je tweede apparaat. Probeer na de eerste succesvolle online installatie ook een herstart zonder netwerk.

## Controle na installatie

1. Controleer het versienummer via Meer → Over de app. Controleer je laatste eigen training en synchronisatiestatus. Laat de app eerst online bijwerken.
2. Open Meer → Demonstratiemodus → Normale maand. Deze voorbeeldgegevens staan los van je eigen profiel.
3. Kies Progressie → Mobiliteit → Enkels → Knee-to-wall meting. Bij 30 dagen en alle locaties zie je links 4 → 8 cm en rechts 3 → 7 cm. Het verschil blijft 1 cm. Onder Oefendagen zie je 6 dagen voor de enkels.
4. Kies Links en rechts → Heupflexoren. Vergelijk beide posities. Probeer ook de achterkant van de kaart en de koppeling met de skillkaart.
5. Voeg in de demo een enkelmeting toe en controleer de grafiek. De demo wordt bij herladen opnieuw gestart. Ga terug naar je eigen gegevens en controleer offline openen na de melding dat de app beschikbaar is.

## Uitgevoerde controles

- 381 technische controles in Node, inclusief 35 nieuwe voor mobiliteit. Gecontroleerd zijn onder meer een leeg profiel, nulwaarden, pijnmeldingen, oude en nieuwe meetvormen, locatiebeperkingen, eigen tests, bescherming van lopende trainingen en synchronisatieformaat.
- 1.032 controles in Chromium met demonstratiegegevens. Op 320, 390 en 1280 pixels zijn in vier thema’s 216 controles voor de gewrichtskaart, 408 dashboardcontroles en 288 controles van thema’s en bestaande schermen uitgevoerd. Nog 120 controles voor doelen, routines en skills draaiden op 360, 412 en 1200 pixels.
- De synchronisatie en offlinefunctionaliteit zijn technisch getest met gesimuleerde Dropbox- en serviceworkeromgevingen. De twaalf bestanden in het offlinecachemanifest zijn na het uitpakken op hun controlegetallen gecontroleerd.
- Geen publicatie op GitHub Pages of tests met een live Dropbox-account of fysieke Windows- en Android-apparaten uitgevoerd.
