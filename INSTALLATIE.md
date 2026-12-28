# RG Fitness App 3.12.0 · Oefeningengids

## Bijwerken vanaf 3.11.0

1. Rond open trainingen af, synchroniseer beide apparaten en bewaar via Meer → Gegevensbeheer → Exporteer back-up een aparte JSON-kopie. Laat de sitegegevens en de bestaande Dropbox-koppeling staan.
2. Sluit de app en oude tabbladen op beide apparaten. Pak de ZIP uit en zet de bestanden in de bestaande publicatiemap van relvorelvo/RG_Fitness_App, op hetzelfde niveau als de huidige index.html. Vervang de vorige bestanden en neem alle modules, de nieuwe bestanden guidance.js en instructions.js en de volledige map guides/ met 32 MP4-bestanden mee. Bewaar de mapstructuur uit de ZIP. INSTALLATIE.md hoeft niet online.
3. Publiceer alle appbestanden samen in één commit. Behoud .nojekyll, beide pictogrammen en de bestaande Pages-instellingen. Wijzig de regeleinden niet. De offlinecache vergelijkt de bestanden met een controlegetal per bestand.
4. Houd de Dropbox-redirect op https://relvorelvo.github.io/RG_Fitness_App/ inclusief de afsluitende slash. Je hoeft geen nieuwe Dropbox-app te maken of een back-up te importeren.
5. Open de URL na publicatie eerst online op beide apparaten. Gebruik de updateknop als die verschijnt of sluit de app helemaal en open opnieuw. Controleer via Meer → Over de app of beide apparaten versie 3.12.0 tonen.
6. Klap de synchronisatiestatus bovenaan uit en wacht op de melding ‘Offline beschikbaar op dit apparaat.’ Controleer je laatste training. Als de installatie onvolledig blijft, controleer of alle bestanden samen gepubliceerd zijn en het oorspronkelijke formaat hebben. Wis geen sitegegevens om een oude versie te vervangen.

## Nieuw in 3.12.0

### De oefeningengids openen

Kies Trainen → Oefeningengids of Meer → Oefeningen en routines → Oefeningengids. Zoek op een oefening, spiergroep of lichaamsgebied. Kies Met animatie om de eerste zeven bewegingsvoorbeelden te bekijken. Je kunt ook een latere skill alvast bekijken. Dit verandert je niveau of de beschikbaarheid in de planner niet.

Bij een oefening opent het boekje of de knop Uitleg dezelfde gids. Je vindt die tijdens het samenstellen, in Smart Training en tijdens het uitvoeren van een training. Ook op de skillkaart, in oefeningenbeheer, bij persoonlijke doelen en bij oefeningen op de spier- en gewrichtskaart kun je uitleg openen. Sluiten brengt je terug bij je invoer. De gids pauzeert de trainingstijd en rusttimer niet. Gebruik voor een langere onderbreking de bestaande pauzeknop.

De 232 standaardoefeningen hebben een startpositie, beweging, afronding en aandachtspunt. De gids gebruikt de actuele spierindeling en waar van toepassing de materiaalregels. Varianten en ondersteuning toont gekoppelde oefeningen als die er zijn. Voor eigen oefeningen kun je een instructie toevoegen in Oefeningenbeheer. Een eigen tekst bij een standaardoefening staat onder Instructie uit oefeningenbeheer.

### Bewegingsvoorbeelden

- Wall push-up, incline parallette push-up, push-up, pull-up, bodyweight squat, calf raise en knee-to-wall. De aparte enkelmeting heeft eigen meetinstructies.
- Tik op het beeld om te pauzeren of af te spelen. Gebruik de schuifbalk voor een specifiek moment. Tik op een bewegingsfase voor een stilstaand voorbeeld. De snelheidsknop wisselt tussen normaal en half tempo. Met de pijlen in een lus wissel je tussen herhalen en eenmalig afspelen.
- Tik bij de squat op Zijaanzicht of Vooraanzicht om te wisselen. Het tijdstip, de snelheid en de pauzestand blijven behouden.
- Roze toont het hoofdaccent en oranje het zichtbare ondersteunende accent. Bij de enkelbeweging licht de bewegingsregio op. De legenda volgt het gekozen beeld. De lijst eronder volgt je eigen spierindeling. De kleuren in de video zijn vaste illustraties en veranderen niet als je de spierindeling bewerkt.
- De animatie volgt de lichte of donkere modus van de app. Bij een systeemvoorkeur voor minder beweging start de video gepauzeerd.
- De video's gebruiken samen circa 14 MB. De app bewaart ze met de overige offlinebestanden op elk apparaat. De gids schrijft geen afspeelgegevens naar Dropbox. Een browser zonder geschikte videodecoder kan de tekststappen gebruiken.

De uitleg is een korte geheugensteun. Laat complexe bewegingen zoals inversies, sprongen en eenarmige steun eerst onder begeleiding aanleren. Een proefniveau geeft geen garantie dat je een oefening al veilig beheerst.

### Voorbeelden van geraadpleegde oefenbeschrijvingen

- [ACE – Push-up](https://www.acefitness.org/resources/everyone/exercise-library/41/push-up/)
- [ACE – Bodyweight squat](https://www.acefitness.org/resources/everyone/exercise-library/135/bodyweight-squat/)
- [NHS – Knee-to-wall](https://www.opalreturntowork.nhs.uk/exercises/knee-to-wall/)
- [NHS – My keep active handbook](https://www.esht.nhs.uk/wp-content/uploads/2026/04/My-keep-active-handbook.pdf#page=15)

## Persoonlijke coaching uit 3.11.0

### Persoonlijke coach

Via **Home → Persoonlijke coach** of **Progressie → Coach** vind je drie tabbladen.

- **Evaluatie** toont je afgelopen 7, 28 of 90 dagen, de laatste tien trainingen of een zelfgekozen periode. Kies eventueel één locatie. Een sessie met kracht en cardio telt één keer in het totaal en bij beide vormen in de uitsplitsing. Alleen sessies met geregistreerd werk tellen mee. De tijd is de gemeten actieve tijd van de sessies waarvoor een meting beschikbaar is. De app vermeldt wanneer de voorgaande periode buiten het beschikbare logboek valt.
- **Vooruitblik** schat de volgende mijlpalen voor kracht, cardio en skills en vergelijkt je persoonlijke doelen met de streefdatum. Deze actuele schattingen gebruiken alle locaties. Open een onderdeel en tik op een datum om de oorspronkelijke training te bekijken.
- **Voorkeuren** regelt wanneer Home een nieuwe evaluatie aankondigt. Kies 7, 28 of 90 dagen, na tien nieuwe trainingen of uit. De standaard is 28 dagen. De app laat de melding zien bij het openen en stuurt geen pushberichten. Via deze pagina kun je uitgestelde en verborgen adviezen terugzetten.

### Van advies naar training

Er staan maximaal drie adviezen direct in beeld. Open **Meer suggesties** voor de rest. Bij **Bekijk analyse** vind je de onderbouwing. Herstel, pauzes, frequentie en doelen zijn actuele signalen. De ontwikkeling per trainingsvorm, verdeling van spierbelasting en verandering in prestaties gebruiken je selectie.

Kies je trainingslocatie en eventueel de beschikbare tijd en energie. Met **Training samenstellen** krijg je een aanpasbaar voorstel. Via **Inplannen** kies je de datum en kun je een herhaling instellen. De kalender bewaart de nadruk van het advies. Bij het starten bepaalt de planner de concrete oefeningen opnieuw. Locatie, materiaal, uitgeschakelde oefeningen, spieruitsluitingen, herstel en tijd kunnen voorrang krijgen. Als de suggestie niet past, controleer dan de melding bij het voorstel.

Onder **Later of niet relevant** kun je één advies tot morgen of zeven dagen uitstellen. Met **Niet relevant** verberg je die suggestie tot je haar terugzet. Hiermee verwijder je geen oefening of registratie. Voorkeuren en feedback gaan mee in je back-up en de bestaande Dropbox-synchronisatie. De berekeningen werken lokaal en offline.

### Hoe lees je de vooruitblik?

De app zoekt vergelijkbare registraties, bijvoorbeeld hetzelfde apparaat en programma of dezelfde spierbelasting bij een gelijk aantal werksets. In een gewichtsdoel van 3 × 9 telt het laagste gewicht van de drie beste werksets waarin je minimaal negen herhalingen haalde. Warming-upsets tellen niet mee. De richtpunten voor skills betreffen aantallen of tijd. Techniek, proeftrainingen en eventuele mobiliteitseisen blijven van toepassing.

Bij ten minste vier aparte trainingsdagen gebruikt de app maximaal acht recente waarden. De middelste van de groeisnelheden tussen meetpunten vormt de basis. De termijn wordt afgerond naar een bandbreedte van ongeveer 0,8 tot 1,25 keer de centrale schatting. Dit is een praktische indicatie en geen statistisch betrouwbaarheidsinterval. De controle van de streefdatum gebruikt het gebruikelijke aantal dagen tussen vergelijkbare uitvoeringen. Een al geplande afspraak telt nooit als een uitgevoerde training.

Bij onvoldoende gegevens, stilstand, recente terugval, een lange onderbreking of een te ver doel blijft de termijn open. Een voorspelling leidt op zichzelf niet tot een zwaardere oefening of het vrijspelen van een niveau.

## Smart Training 2.0 en Historie uit 3.10.0

### Van training naar set in twee keer tikken

1. Open **Historie**. Je ziet één kaart per training, gegroepeerd per week. Ook een slimme training die uit meerdere onderdelen bestaat heeft één kaart. Zoek op een oefening, apparaat, spiergroep of notitie. Kies een maand, locatie en trainingsvorm. De filterknop opent de filters voor spieren, routines, trainingsmethode, records, nieuwe skills en notities.
2. Tik op de training voor de opvallendste verschillen en de oefeningen per trainingsvorm. Open de details voor de tijdverdeling, spierkaart, warming-up, overgeslagen onderdelen, doelen en het verschil tussen plan en uitvoering. Alleen rubrieken waarvoor gegevens beschikbaar zijn verschijnen. Oudere trainingen krijgen geen verzonnen rusttijden of vrijgespeelde niveaus.
3. Tik op een oefening. Kies een eerdere vergelijkbare uitvoering en tik in de grafiek op een meetpunt voor datum en waarde. Verschillen zijn gemeten veranderingen. Meer kilo’s met minder herhalingen betekent bijvoorbeeld niet automatisch dat je sterker bent geworden. Bij cardio houdt de vergelijking rekening met programma, toestel, niveau en helling. Bij wisselende gewichten zie je de werksets afzonderlijk. Via **Bekijk volledige progressie** kom je bij het dashboard.

Bries in licht en donker is het uitgangspunt voor de schermen. De app behoudt je thema. De vier thema’s gebruiken dezelfde bediening en schermindeling.

### Een training opnieuw gebruiken

Open **•••** rechtsboven bij de training.

- **Exact herhalen** zet de geregistreerde oefeningen, gewichten, aantallen en apparaatinstellingen klaar in een bewerkbaar voorstel. Alle sets staan open. Inspanning, hartslag en nieuwe mobiliteitsmetingen moet je zelf invullen. Overgeslagen oefeningen komen niet terug.
- **Herhalen met actueel advies** gebruikt de oefeningen met de huidige adviezen. Apparatuur, locatie, gewijzigde registratiemethoden, pijnmeldingen en beschikbaarheid kunnen de selectie beperken. Controleer de waarschuwingen voor je begint.
- **Opnieuw inplannen** bewaart de selectie bij een kalenderafspraak. De adviezen worden op de dag van uitvoering opnieuw berekend. Een afspraak telt pas als prestatie nadat je de training uitvoert.
- **Als routine opslaan** bewaart een passende gymroutine bij Mijn gymroutines. Combinaties van trainingsvormen en andere selecties staan onder Trainen → Opgeslagen trainingen.
- Pas een geregistreerd onderdeel aan of verwijder het. Bij een gecombineerde training kun je ook de hele sessie inclusief de notitie verwijderen. Na bevestiging gaat de verwijdering mee met de synchronisatie.

### Wat beïnvloedt het advies?

- **Persoonlijke modellen** onder Meer → Smart Training bevat zeven schakelaars. Automatische progressie kun je per oefening uitschakelen in Oefeningenbeheer. De berekeningen draaien op je apparaat en werken ook offline.
- **Notitie toevoegen** is beschikbaar na het afronden en in het logboek. Bewust lichter, weinig tijd, ander apparaat en terug na pauze sluiten de sessie uit van de gewone prestatievergelijking. De werkelijke spierbelasting blijft meetellen. Weinig geslapen, weinig energie en spierpijn tellen mee voor het hersteladvies. Veel energie is een aanduiding voor je logboek. Vrije tekst wordt niet geanalyseerd. De notities gaan mee in een back-up en, bij een koppeling, naar je eigen Dropbox.
- **Kracht en calisthenics** gebruiken vergelijkbare werksets, inspanning en terugval binnen een oefening. Eenmalige terugval, herhaalde dalingen, een langere onderbreking en vier vergelijkbare trainingen zonder groei kunnen tot verschillende voorstellen leiden. Na een aanpassing evalueert de app de volgende uitvoeringen. Bij uitblijvende verbetering kan ze na drie uitvoeringen een alternatief voorstellen. Bij eenzijdige oefeningen telt de minder sterke kant. Bij ondersteuning op een apparaat betekent minder steun een zwaardere oefening. Netto gewicht en extra gewicht zijn aparte registratiemethoden.
- **Rust en herstel** gebruiken de feitelijke belasting en recente ervaringen. Bij afnemend setbehoud kan het advies 120 seconden rust worden. De werkelijke timertijd wordt alleen bijgehouden tijdens gebruik van de timer. De richttijd voor herstel begint bij 48 uur. Na voldoende vergelijkbare korte en langere tussenpozen kan dit 36 of 72 uur worden. Het is een schatting.
- **Verwante oefeningen** kunnen een kleine extra stap opleveren wanneer er voldoende gelijklopende prestaties zijn. Voor skills tellen ook favorieten, doelen en eerdere proefpogingen mee bij het voorstellen van ondersteunende oefeningen. De bestaande voorwaarden voor het vrijspelen blijven geldig.
- **Cardio** houdt toestel en programma uit elkaar. Lichtere of zwaardere sessies, duur, afstand en eventueel hartslag wegen mee. Bij een nieuw programma kan andere cardio helpen de startduur te bepalen. Kies het eerste niveau zelf.
- **Mobiliteit** gebruikt de laatst uitgevoerde tijd of herhalingen, de ervaren spanning en herhaalde verschillen tussen links en rechts. Een bereiktest blijft een aparte meting.

De voorstellen zijn aanpasbare vuistregels. Hoe minder vergelijkbare trainingen beschikbaar zijn, hoe minder er over je persoonlijke ontwikkeling te zeggen valt.

## Smart Scheduling uit 3.9.0

### Je eerste afspraak

Open Home → Mijn planning. Kies de week- of maandweergave en tik een dag aan. Vandaag heeft een streepje boven het dagnummer. De geselecteerde dag heeft een gekleurde achtergrond. Onder de kalender staat de betekenis van de stippen.

- Met **+ Inplannen** kies je een slimme training of een opgeslagen gymroutine. Met **Rustdag** reserveer je een hersteldag. Geen vast ritme nodig? Laat de resterende dagen leeg. Je kunt altijd spontaan trainen.
- Voor een slimme training kies je de locatie, minuten en focus. Onder Trainingsvormen en intensiteit bepaal je per vorm of deze mogelijk, verplicht of uitgesloten is. Je kunt spieren uitsluiten. Vanuit de bestaande slimme training kun je ook direct **Inplannen op datum** kiezen.
- **Vergelijk 7 dagen** rangschikt zeven datums vanaf je gekozen dag. Het advies weegt trainingen van die dag en de vorige dag, rustdagen, andere afspraken en verwachte overlap binnen twee dagen mee. Een routine levert daarvoor de spiergroepen van de oefeningen. Bij een slimme training gebruikt de app de focus en trainingsvormen als schatting. Kies zelf een datum en tik op Opslaan.
- **Weekschema** toont de terugkerende afspraken. Kies één of meer weekdagen en eventueel een einddatum. De eerste afspraak valt op of na de startdatum. Via Afspraak beheren kun je één keer afwijken of de hele reeks wijzigen. Een reekswijziging geldt ook voor eerdere open dagen. Opgeslagen prestaties blijven behouden.
- Via **Progressie** open je de trainingskalender vanuit het overzicht of vanaf een datum in de statistieken. Het statistiekenoverzicht blijft over uitgevoerde trainingen gaan.

### Op de dag zelf

Op Home staat de eerste open afspraak van vandaag. Bij meerdere afspraken zie je ze allemaal in Mijn planning. Bij een rustdag kun je desgewenst gewoon een training starten.

- **Maak voorstel** gebruikt de bewaarde voorkeuren. De planner kiest de oefeningen opnieuw op basis van herstel, doelen, materiaal en beschikbare tijd. Bij vergelijkbaar herstel weegt overlap met andere geplande trainingen vandaag en de komende twee dagen mee. Energie begint op Normaal. Wijzig deze via Voorkeuren wijzigen. Wil je een vaste selectie gymoefeningen behouden, plan dan een gymroutine.
- **Start routine** opent de routine. **Slim aanpassen** maakt er een eenmalig voorstel van. De routine zelf blijft bewaard.
- Start een afspraak via de kalender of de bijbehorende knop op Home om de uitvoering te koppelen. Een losse training met dezelfde spiergroep sluit een slimme afspraak niet automatisch af. De app registreert de werkelijke uitvoerdatum, ook als je een andere dag kiest.
- Alleen geregistreerde oefeningen tellen voor herstel en progressie. Een gemiste afspraak kun je verplaatsen, overslaan of wissen. Een overgeslagen afspraak kun je herstellen.
- De planning reist mee met de bestaande back-up en Dropbox-synchronisatie. Open trainingen blijven op het apparaat waarop je ze begon. Bij twee wijzigingen aan dezelfde afspraak wint de meest recente opgeslagen wijziging. Houd de apparaatklokken gelijk.

## Training en weergave uit 3.8.0

### Weergave

Via **Meer → Weergave** kies je het thema en de kleurmodus afzonderlijk. Bij de eerste start blijft de vertrouwde variant van je thema actief. Kies **Licht**, **Donker** of **Systeem volgen**. De laatste optie volgt wijzigingen van je apparaat. De zon of maan op Home schakelt naar een vaste modus. Zet de systeeminstelling via Meer weer aan.

De keuzes voor weergave, automatische rust en het signaal gelden per profiel en per browser. Ze blijven lokaal. De gemeten tijden gaan met de afgeronde training mee in de gewone synchronisatie en de JSON-back-up.

### Automatische rust

Bij handmatige krachttraining, calisthenics en de bijbehorende onderdelen van Smart Training begint de timer na een afgeronde set als er binnen dezelfde oefening nog een set openstaat. De automatische start en het signaal staan standaard aan. Je kunt beide afzonderlijk uitschakelen onder **Meer → Trainingsinstellingen**. Geluid en trillingen zijn afhankelijk van de browser, het toestel en de ingestelde geluidsmodus.

| Basisrust | Wanneer |
| --- | --- |
| 60 seconden | Warming-upsets, statische oefeningen en eenvoudige lichaamsgewichtsoefeningen |
| 90 seconden | Overige gewone sets |
| 120 seconden | Samengestelde gewichtsoefeningen, loaded carries en proefniveaus |

Bij **Makkelijk** gaat er 30 seconden af tot minimaal 60. Bij **Uitdagend** blijft de basisduur gelden. **Zeer zwaar** en **Niet gehaald** geven 120 seconden. Bij **Pijn** start geen timer. Je kunt zelf een duur kiezen met **Rust**, 15 seconden toevoegen of aftrekken en de rust met **Stop** beëindigen. De app rondt geen sets automatisch af.

### Waar blijft de tijd?

Tik tijdens een training op **Tijd** of open na afloop **Historie → Gemeten tijd**. De klok toont minuten en seconden. De gemeten tijd is de tijd waarin je met de oefening bezig bent in de app. Je telefoon meet geen beweging.

| Regel | Wat telt mee |
| --- | --- |
| Van start tot einde | De verstreken tijd, inclusief onderbrekingen. Bij handmatige cardio en mobiliteit begint dit bij het eerste geopende oefenscherm. |
| Gemeten trainingstijd | De tijd met een geopende oefening waarvoor nog werk openstaat, plus een apart gestarte slimme warming-up. |
| Oefenen en invoeren | Het deel van de gemeten tijd dat overblijft na getimede rust en een afzonderlijke warming-up. Dit omvat ook rust zonder timer. |
| Rust met timer | Alleen de werkelijk afgetelde seconden. Bij stoppen na 20 seconden telt 20 seconden mee, ook als je 90 had gekozen. |
| Losse warming-up | Alleen de gemeten warming-up van Smart Training. Normale warming-upsets vallen onder de oefening. |
| Buiten de meting | Onder meer pauzes, tijd op de achtergrond, het losse slimme overzicht en tijd na de laatste set. |

Bij **Pauzeer** of als je de app op de achtergrond zet, pauzeren de meting en de lopende rust. Tik bij terugkomst op **Hervat**. Wisselen van oefening of het verlaten van het oefenscherm beëindigt de lopende rust. Eerder gemeten seconden blijven meetellen. Bij herladen start de rusttimer niet vanzelf opnieuw. Rond handmatige cardio en mobiliteit af voordat je de pagina sluit. Losse mobiliteitstests en het bewerken van historie starten geen nieuwe klok.

De geregistreerde cardiominuten blijven bepalend voor de cardioprestatie. Een gecombineerde training telt in de statistieken één keer. Bij het bewerken van een registratie blijft de oorspronkelijke tijd behouden. Eerdere trainingen krijgen geen geschatte rustverdeling.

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
| Mint | Zachte lijnen op mintgroen of nachtblauw | Lichtgevende cirkels |
| Daglicht | Heuvels met een zon of slapend maantje | Pastelkleurige cirkels |
| Tempo | Oranje diagonalen op lichtgrijs of antraciet | Zeshoeken met veel contrast |
| Bries | Buitengym aan het water bij daglicht of lantaarnlicht | Afgeronde vierkanten |

Mint is de standaard. De keuze wordt lokaal per profiel en browser bewaard. Je kunt verschillende stijlen op je telefoon en pc gebruiken. Het thema wordt niet in je JSON-back-up of in Dropbox opgeslagen. De demo bewaart je keuze alleen tijdelijk. De opstartafbeelding en het apppictogram van het besturingssysteem blijven hetzelfde.

De achtergrondbeelden, pictogrammen en lettertypen staan in de appbestanden. Het ontwerp heeft geen externe fotodienst, webfonts of abonnement nodig. De licentieteksten van de gebundelde lettertypen staan in themes.css.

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
- Met Inplannen kies je een losse datum. Kies Wekelijks inplannen voor een reeks. Beide staan onder Mijn planning. De routinekaart toont herhalingen voor de komende vier weken.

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

De wijzigingen gaan met de gewone Dropbox-synchronisatie mee naar andere apparaten op hetzelfde profiel. Gebruik overal versie 3.11.0. Oudere versies herkennen de nieuwe gegevens niet.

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

1. Controleer op beide apparaten de versie, je laatste training en de Dropbox-koppeling.
2. Open Trainen → Oefeningengids → Met animatie. Bij een ongewijzigde bibliotheek zie je zeven oefeningen.
3. Pauzeer de push-up halverwege, verplaats de tijdlijn en schakel de spieraccenten uit en weer in. Controleer ook de licht- en donkermodus.
4. Open Bodyweight squat en kies Zakken. Wissel van kijkhoek. De positie moet gelijk blijven.
5. Open een thuistraining, verander het aantal herhalingen, bekijk Uitleg en sluit de gids. Dezelfde set en het gewijzigde aantal moeten blijven staan.
6. Wacht tot de app offline beschikbaar is. Ga offline en open de gids met een andere animatie. Zet daarna de verbinding weer aan.

## Uitgevoerde controles voor 3.12.0

- De technische tests controleren de 232 standaardinstructies, 930 verwijzingen, zeven geanimeerde oefeningen, het wisselen van skillniveaus, eigen tekst en het behoud van profielgegevens. De integratietests gebruiken een leeg profiel en twee maanddatasets met ieder 29 sessies.
- De regressiecontroles omvatten onder meer planning, trainingsvormen, progressie, historie, de skillkaart, tijdregistratie, updates en gesimuleerde Dropbox-synchronisatie. De cachetest vergelijkt ook alle 32 offlinevideobestanden byte voor byte.
- In Chrome zijn bediening, zoeken, de lichte en donkere weergave, de skillkaart en het behoud van invoer getest. De gids is ook gemeten op vensterbreedtes van 320 en 390 pixels.
- De lokale testserver voegt code toe aan index.html. Voor de browserproef is alleen in de testkopie het controlegetal daarvan aangepast. De ZIP gebruikt de originele bestanden met hun eigen 51 controlegetallen. De offlineproef zonder netwerk gebruikt een gesimuleerde serviceworkeromgeving.
- Er is geen publicatie uitgevoerd. De gepubliceerde site, een live Dropbox-account en fysieke Android- en Windows-apparaten zijn niet getest.
