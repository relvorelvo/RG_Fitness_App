# RG Fitness App 3.7.0

## Bijwerken vanaf 3.6.2

1. Rond open trainingen af en synchroniseer je apparaten. Bewaar via Meer → Gegevensbeheer → Exporteer back-up een aparte JSON-kopie. Laat de sitegegevens en de bestaande Dropbox-koppeling staan.
2. Sluit de app en oude tabbladen op beide apparaten. Pak het archief uit en vervang in de bestaande publicatiemap van relvorelvo/RG_Fitness_App de bestanden op hetzelfde niveau als index.html. Zet index.html, alle zeven JavaScript-bestanden inclusief de nieuwe skills.js en de bijgewerkte sw.js, de manifest.webmanifest en beide pictogrammen in één commit. Behoud .nojekyll. Dit document hoeft niet online. Bewaar de bestanden ongewijzigd, inclusief regeleinden, vanwege de integriteitscontrole van de offlinecache.
3. Behoud de Pages-instellingen en de exacte Dropbox-redirect https://relvorelvo.github.io/RG_Fitness_App/ inclusief de afsluitende slash.
4. Wacht tot de publicatie gereed is. Open de URL online op beide apparaten. Gebruik de updateknop als die verschijnt of sluit de app helemaal en open opnieuw. Controleer via Meer → Over de app of beide apparaten 3.7.0 gebruiken voordat je nieuwe instellingen wijzigt.
5. Controleer je meest recente training en de laatste synchronisatie. Een bestaande koppeling uit 3.6.2 werkt verder met de bestaande lokale gegevens. Je hoeft geen back-up te importeren.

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

De wijzigingen gaan met de gewone Dropbox-synchronisatie mee naar andere apparaten op hetzelfde profiel. Gebruik overal versie 3.7.0. Oudere versies herkennen de nieuwe gegevens niet.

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

1. Controleer de versie en je laatste echte training. Open eventueel via Meer de tijdelijke demonstratie Skills om zonder eigen data te testen.
2. Probeer op de kaart een ster, een proef en het verbergen en terugzetten van een oefening. Test definitieve verwijdering bij voorkeur in de demonstratie.
3. Controleer na synchronisatie of een wijziging in je eigen profiel ook op het tweede apparaat verschijnt. Wacht op de melding voor offline gebruik en heropen de app zonder netwerk.

## Controles voor deze release

De geautomatiseerde tests omvatten de bestaande planner, historie, accounts, instellingen, materiaal en offlinecache en de nieuwe skillfuncties. Beide referentiemaanden zijn gebruikt. De browsertest in Chromium omvat 57 controles op 360, 412 en 1200 pixels breed. Dropbox en accountreacties zijn gesimuleerd. Publicatie op GitHub Pages, live Dropbox en fysieke Android- en Windows-apparaten vallen buiten deze tests.
