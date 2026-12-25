# RG Fitness App 3.7.1

## Bijwerken vanaf 3.7.0

1. Rond open trainingen af en synchroniseer je apparaten. Bewaar via Meer → Gegevensbeheer → Exporteer back-up een aparte JSON-kopie. Laat de sitegegevens en de bestaande Dropbox-koppeling staan.
2. Sluit de app en oude tabbladen op beide apparaten. Pak het archief uit en vervang in de bestaande publicatiemap van relvorelvo/RG_Fitness_App de bestanden op hetzelfde niveau als index.html. Zet index.html, alle zeven JavaScript-bestanden inclusief skills.js en sw.js, de manifest.webmanifest en beide pictogrammen in één commit. Behoud .nojekyll. Dit document hoeft niet online. Bewaar de bestanden ongewijzigd, inclusief regeleinden, vanwege de integriteitscontrole van de offlinecache.
3. Behoud de Pages-instellingen en de exacte Dropbox-redirect https://relvorelvo.github.io/RG_Fitness_App/ inclusief de afsluitende slash.
4. Wacht tot de publicatie gereed is. Open de URL online op beide apparaten. Gebruik de updateknop als die verschijnt of sluit de app helemaal en open opnieuw. Controleer via Meer → Over de app of beide apparaten 3.7.1 gebruiken voordat je nieuwe instellingen wijzigt.
5. Controleer je meest recente training en de laatste synchronisatie. Een bestaande koppeling uit 3.7.0 werkt verder met de bestaande lokale gegevens. Je hoeft geen back-up te importeren.

## Nieuw in 3.7.1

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
- De volledige kalender met weekschema is voor v3.9 gepland. De nieuwe visuele stijlen zijn voor v3.7.2 gepland.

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

De wijzigingen gaan met de gewone Dropbox-synchronisatie mee naar andere apparaten op hetzelfde profiel. Gebruik overal versie 3.7.1. Oudere versies herkennen de nieuwe gegevens niet.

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

1. Controleer je laatste training en de versie op beide apparaten.
2. Probeer via Meer de tijdelijke demonstratie Normale maand. Maak een doel voor de crosstrainer of de bench press en controleer de waarden onder Registraties. De demo synchroniseert niet en wordt bij herladen opnieuw gevuld.
3. Maak een gymroutine, plan die voor vandaag en kijk op Home. Probeer Slim aanpassen en ga terug naar de routine. Controleer of de oorspronkelijke selectie gelijk is.
4. Controleer in je eigen profiel na synchronisatie of een gekozen wijziging ook op je tweede apparaat verschijnt. Wacht op de melding voor offline gebruik en heropen de app zonder netwerk.

## Uitgevoerde controles

257 technische en regressiecontroles in Node, inclusief de twee referentiemaanden, bestaande planner, skillkaart, profielbeheer, offlinecache en gesimuleerde synchronisatie. Daarnaast 120 browsercontroles in Chromium met voorbeeldgegevens op breedtes van 360, 412 en 1200 pixels. De ontwikkeltests maken geen deel uit van de app. De live Dropbox-koppeling, online publicatie en fysieke Android- en Windows-apparaten zijn niet getest.
