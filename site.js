/* Programma: vul hier de colleges in. Voorbeeld:
   {datum:'2027-01-19', plaats:'Hoevelaken', thema:'…', docenten:'…', opbrengst:'…', prijs:95}
   Laat prijs weg als die nog niet bekend is: er staat dan "op aanvraag".
   Optioneel: tijd, locatie, subtitel, intro, leerdoelen[], programma[], inbegrepen, meenemen.
   Meerdere data, elk met een eigen inschrijflink in het DFO-portaal (AFAS):
     data:[{d:'2027-01-19', url:INSCHRIJVEN+1234}, {d:'2027-02-16', url:INSCHRIJVEN+1235}]
   Het nummer is de "source" in de link van de agendaregel op dfo-opleidingen.nl. Verstreken data verdwijnen vanzelf.
   url: één inschrijflink voor een college met één datum. Zonder url verwijst de knop naar het opleidingsportaal.
   Is de datum nog niet bekend, zet dan datum:'Datum volgt'. */
const INSCHRIJVEN = 'https://www.dfo-opleidingen.nl/aanmaken-formulier-prs/eenmalige-inschrijving-voor-opleiding?source=';
const COLLEGES_ALLE = [
  {data:[{d:'2026-12-29', url:INSCHRIJVEN+1291}, {d:'2027-01-12', url:INSCHRIJVEN+1293}, {d:'2027-01-28', url:INSCHRIJVEN+1292}],
   tijd:'18.45 – 21.15', plaats:'Hoevelaken', locatie:'DFO Zalencentrum, Hoevelaken',
   docenten:'Jeroen Oversteegen',
   thema:'Training Acception',
   subtitel:'Van 37 geldverstrekkers alle details op 39 gebieden direct paraat',
   intro:'Welke geldverstrekker financiert een volledig houten woning? Welke accepteert een zzp\'er met pas twee jaar ondernemersverleden, of werkt samen met serviceprovider DAK of VCN? Met Acception, het vergelijkings- en Q&A-programma van Blinqx Verzekering & Hypotheek, heb je het antwoord binnen enkele seconden. Het programma volgt 39 aspecten van het acceptatiebeleid van 37 geldverstrekkers en wordt twee keer per dag bijgewerkt. Je mag het gratis gebruiken, maar dan zonder helpdesk. Op deze avond leer je de mogelijkheden in één keer goed kennen.',
   opbrengst:'Antwoorden over acceptatiebeleid binnen seconden paraat',
   leerdoelen:['snel zoeken en vergelijken in het acceptatiebeleid van 37 geldverstrekkers;','de keuzehulp en het klantprofiel inzetten in je advies;','rentes, marktcijfers en informatie over ORV en AOV raadplegen;','voor een concrete klantsituatie zelf de opties in kaart brengen.'],
   programma:['Opening: doel van de avond en wat Acception is','Hoe Acception werkt: bronnen en actualiteit','Demo 1: zoeken, vergelijken, keuzehulp en klantprofiel','Pauze','Demo 2: rentes, geldverstrekkers, onderwerpen, ORV/AOV en marktcijfers','Praktijkcasussen in kleine groepjes','Verantwoordelijkheid, vragen en afsluiting'],
   inbegrepen:'Software en sheets', meenemen:'Je laptop, voor de praktijkcasus',
   prijs:122.5}
];
const VANDAAG = new Date().toISOString().slice(0,10);
const COLLEGES = COLLEGES_ALLE
  .map(c => c.data ? {...c, data:c.data.filter(x => x.d >= VANDAAG)} : c)
  .filter(c => c.data ? c.data.length : !(/^\d{4}-\d{2}-\d{2}$/.test(c.datum) && c.datum < VANDAAG));
const OPLEIDINGEN = [{"n": "4-daagse opleiding Schade Zakelijk", "t": "Meerdaagse training", "w": "Schadeverzekeringen zakelijk", "p": 1047.5, "u": "schade-zakelijk"}, {"n": "7-daagse Schadebehandelaar financieel advieskantoor", "t": "Meerdaagse training", "w": "Schadeverzekeringen zakelijk", "p": 2095.0, "u": "schadebehandelaar-financieel-advieskantoor"}, {"n": "Actualiteitentraining Lijfrenten : wat speelt er momenteel allemaal?", "t": "Eendaagse training", "w": "Inkomen", "p": 235.0, "u": "basis-training-lijfrenten"}, {"n": "Basistraining AI voor hypotheekadviseurs: Praktisch en interactief met ChatGPT & CoPilot in 2026 (1 dagdeel, basis)", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 235.0, "u": "masterclass-ai-voor-hypotheekadviseurs-chatgpt-copilot"}, {"n": "Basistraining AI voor Medewerkers Schade Advieskantoren: Praktisch en Interactief met ChatGPT & Copilot in 2026 (1 dagdeel, basis)", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 235.0, "u": "basistraining-ai-schade-advieskantoren"}, {"n": "Cyberrisico", "t": "Eendaagse training", "w": "Schadeverzekeringen zakelijk", "p": 235.0, "u": "cyberrisico"}, {"n": "Cyberrisico - online", "t": "Webinar", "w": "Schadeverzekeringen zakelijk", "p": 99.75, "u": "cyberrisico-online"}, {"n": "De autoverzekering centraal", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier", "p": 195.0, "u": "de-autoverzekering-centraal"}, {"n": "De meest relevante clausules in polisvoorwaarden zakelijk", "t": "Eendaagse training", "w": "Schadeverzekeringen zakelijk", "p": 235.0, "u": "de-meest-relevante-clausules-in-polisvoorwaarden-zakelijk"}, {"n": "DFO Compliance: Het hele AFM vergunningentraject doorgenomen in een dagdeel", "t": "Eendaagse training", "w": "Compliance", "p": 282.5, "u": "dfo-compliance-het-hele-afm-vergunningentraject-doorgenomen-in-een-dagdeel"}, {"n": "Eendaagse: Verdiep je in beleggen & lijfrenteadvies (Incl. SEH en FFP PE-punten)", "t": "Eendaagse training", "w": "Leven & Pensioen", "p": 100.0, "u": "eendaagse-verdiep-je-in-beleggen-lijfrenteadvies-incl-seh-en-ffp-pe-punten"}, {"n": "Informatiebijeenkomst: invullen AFM Marktmonitor 2026", "t": "Eendaagse training", "w": "Compliance", "p": 125.0, "u": "informatiebijeenkomst-invullen-afm-marktmonitor-2025"}, {"n": "Jaarrekening lezen voor de financieel adviseur", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 235.0, "u": "jaarrekening-lezen-voor-de-financieel-adviseur"}, {"n": "Kwaliteit hypotheekadvies en dossiervorming workshop", "t": "Eendaagse training", "w": "Hypotheken", "p": 235.0, "u": "kwaliteit-hypotheekadvies-en-dossiervorming-workshop"}, {"n": "Leergang Hypothecair Planner", "t": "Meerdaagse training", "w": "Hypotheken", "p": 2400.0, "u": "leergang-hypothecair-planner"}, {"n": "Masterclass AI in de Adviespraktijk : Gespreksverslagen Hypotheken in 2026 (1 dagdeel, verdieping)", "t": "Eendaagse training", "w": "Hypotheken", "p": 235.0, "u": "masterclass-ai-in-de-adviespraktijk-verdieping-gespreksverslagen"}, {"n": "Masterclass AI in de Adviespraktijk: Basis AI & Gespreksverslagen Hypotheken in 2026 (hele dag, basis en verdieping)", "t": "Eendaagse training", "w": "Hypotheken", "p": 315.0, "u": "masterclass-ai-in-de-adviespraktijk-basis-ai-gespreksverslagen-hypotheken"}, {"n": "Masterclass AI voor Hypotheekadviseurs: Ga de Verdieping in met AI, Creëer en Automatiseer in 2026 (1 dagdeel, verdieping)", "t": "Eendaagse training", "w": "Hypotheken", "p": 235.0, "u": "masterclass-ga-de-verdieping-in-met-toepassingen-ai-creeer-en-automatiseer"}, {"n": "Masterclass AI voor Schade Advieskantoren: Ga de Verdieping in met AI, Creëer en Automatiseer in 2026 (1 dagdeel, verdieping)", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier", "p": 235.0, "u": "schade-ai-verdieping"}, {"n": "Masterclass: AI nazorg en onderhoud Hypotheken in 2026 | 1 (dagdeel, verdieping)", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 235.0, "u": "masterclass-ai-nazorg-en-onderhoud"}, {"n": "Module 1 Inleiding Zakelijk Financieren", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 275.0, "u": "module-1-inleiding-zakelijk-financieren"}, {"n": "Module 2 Opstellen van een Zakelijk Financieringsvoorstel met toelichting", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 275.0, "u": "module-2-opstellen-van-een-zakelijk-financieringsvoorstel-met-toelichting"}, {"n": "Module 3 Opstellen van een prognose en liquiditeitsbegroting", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 275.0, "u": "module-3-opstellen-van-een-prognose-en-liquiditeitsbegroting"}, {"n": "Opleiding particulier schade", "t": "Meerdaagse training", "w": "Schadeverzekeringen particulier", "p": 1147.5, "u": "opleiding-particulier-schade"}, {"n": "Opleiding Wwft & Sanctiewet", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 235.0, "u": "opleiding-wwft-sanctiewet"}, {"n": "ORV | Praktische training Impact van overlijden: Hoe kan jij als adviseur van waarde zijn met gerichte oplossingen", "t": "Eendaagse training", "w": "Leven & Pensioen", "p": 235.0, "u": "training-orv-maak-het-verschil-voor-je-klant"}, {"n": "Schade Boost dag", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier en zakelijk", "p": 310.0, "u": "schade-boost-dag"}, {"n": "training Digitale Weerbaarheid", "t": "Eendaagse training", "w": "Compliance", "p": 200.0, "u": "training-digitale-weerbaarheid"}, {"n": "Training ORV", "t": "Eendaagse training", "w": "Hypotheken", "p": 235.0, "u": "training-orv"}, {"n": "Training Wwft: wij helpen jou om moeilijke dingen makkelijker te maken", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 165.0, "u": "training-wwft-wij-helpen-jou-om-moeilijke-dingen-makkelijker-te-maken"}, {"n": "Training: AI voor schadebehandelaars Maak kennis met LegalMike", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier en zakelijk", "p": 125.0, "u": "training-ai-voor-schadebehandelaars-maak-kennis-met-legalmike"}, {"n": "Training: Bereken het toetsinkomen van een ondernemer voor zijn woning hypotheek", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 235.0, "u": "financiering-privewoning-van-de-ondernemer"}, {"n": "Training: Eigenwoningverleden correct toepassen met het Fiscaal Paspoort", "t": "Eendaagse training", "w": "Hypotheken", "p": 350.0, "u": "workshop-fiscaal-paspoort"}, {"n": "Tweedaagse training: Vergroot je advieskracht voor “senioren” met overwaarde", "t": "Meerdaagse training", "w": "Hypotheken", "p": 630.0, "u": "tweedaagse-training-vergroot-je-advieskracht-voor-senioren-met-overwaarde"}, {"n": "Van verplichting naar vakmanschap: AOV-advies in de praktijk", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier en zakelijk", "p": 205.0, "u": "training-aov-adviseren-over-het-grootste-financiele-risico-voor-ondernemers"}, {"n": "Verdiepingscursus Fiscaal Paspoort: van kunnen naar beheersen", "t": "Eendaagse training", "w": "Hypotheken", "p": 350.0, "u": "verdiepingscursus-fiscaal-paspoort-van-kunnen-naar-beheersen"}, {"n": "Verdiepingsworkshop Aansprakelijkheid in het verkeer", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier", "p": 235.0, "u": "art-185-wvw-aansprakelijkheid-in-het-verkeer"}, {"n": "Verdiepingsworkshop: bedrijfsregeling Directe schadeafhandeling (DSA)", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier en zakelijk", "p": 245.0, "u": "verdiepingsworkshop-bedrijfsregeling-directe-schadeafhandeling-dsa"}, {"n": "Webinar Aansprakelijkheid schade door (huis)dieren", "t": "Webinar", "w": "Schadeverzekeringen particulier en zakelijk", "p": 99.75, "u": "webinar-aansprakelijkheid-voor-huis-dieren"}, {"n": "Webinar Aansprakelijkheid voor schade veroorzaakt door kinderen", "t": "Webinar", "w": "Schadeverzekeringen particulier", "p": 99.75, "u": "webinar-aansprakelijkheid-voor-schade-veroorzaakt-door-kinderen"}, {"n": "Webinar Actualiteiten lijfrenten", "t": "Webinar", "w": "Leven & Pensioen", "p": 99.75, "u": "webinar-lijfrenten"}, {"n": "Webinar Actualiteiten Schade Particulier", "t": "Webinar", "w": "Schadeverzekeringen particulier en zakelijk", "p": 99.75, "u": "webinar-actualiteiten-schade-particulier"}, {"n": "Webinar Actualiteiten Schade Zakelijk", "t": "Webinar", "w": "Schadeverzekeringen zakelijk", "p": 99.75, "u": "webinar-actualiteiten-schade-zakelijk"}, {"n": "Webinar Actualiteiten voor financieel adviseurs", "t": "Webinar", "w": "Bedrijfsvoering", "p": 105.0, "u": "webinar-actualiteiten-en-visie-financieel-adviseur"}, {"n": "Webinar Art.185 WVW/Aansprakelijkheid in het verkeer", "t": "Webinar", "w": "Schadeverzekeringen particulier", "p": 99.75, "u": "webinar-art-185-wvw-aansprakelijkheid-in-het-verkeer"}, {"n": "Webinar Bedrijfsschade: Ken jij de ins en outs van de bedrijfsschadeverzekering?", "t": "Webinar", "w": "Schadeverzekeringen zakelijk", "p": 99.75, "u": "webinar-bedrijfsschade-ken-jij-de-ins-en-outs-van-de-bedrijfsschadeverzekering"}, {"n": "Webinar bestuurdersaansprakelijkheid", "t": "Webinar", "w": "Schadeverzekeringen zakelijk", "p": 99.75, "u": "webinar-bestuursdersaansprakelijkheid"}, {"n": "Webinar Buiten gerechtelijke kosten: BGK", "t": "Webinar", "w": "Schadeverzekeringen particulier en zakelijk", "p": 99.75, "u": "webinar-buiten-gerechtelijke-kosten-bgk"}, {"n": "Webinar Clausules zakelijke brandverzekering", "t": "Eendaagse training", "w": "Schadeverzekeringen zakelijk", "p": 195.0, "u": "training-clausules-zakelijke-brandverzekering"}, {"n": "Webinar Contra-expertise", "t": "Webinar", "w": "Schadeverzekeringen particulier en zakelijk", "p": 99.75, "u": "webinar-contra-expertise"}, {"n": "Webinar DSA: uitleg bedrijfsregeling Directe schadeafhandeling", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier en zakelijk", "p": 125.0, "u": "webinar-dsa-uitleg-bedrijfsregeling-directe-schadeafhandeling"}, {"n": "Webinar Elektrische steps", "t": "Webinar", "w": "Schadeverzekeringen particulier", "p": 99.75, "u": "step"}, {"n": "Webinar Fatbike", "t": "Webinar", "w": "Schadeverzekeringen particulier", "p": 99.75, "u": "webinar-fatbike"}, {"n": "Webinar samenloop en oneigenlijke samenloop", "t": "Webinar", "w": "Schadeverzekeringen particulier", "p": 99.75, "u": "webinar-samenloop-en-oneigenlijke-samenloop"}, {"n": "Webinar Aandachtspunten koop en verkoop portefeuilles en de waardering van Assurantieportefeuilles 2026", "t": "Webinar", "w": "Bedrijfsvoering", "p": 165.0, "u": "waardering-assurantieportefeuilles-online"}, {"n": "Workshop aansprakelijk zijn en/of voelen", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier en zakelijk", "p": 235.0, "u": "workshop-aansprakelijk-zijn-en-of-voelen"}, {"n": "Workshop Actualiteiten Aansprakelijkheid en Verkeer", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier en zakelijk", "p": 310.0, "u": "workshop-actualiteiten-aansprakelijkheid-en-verkeer"}, {"n": "Workshop AFM Leidraad hypotheekadvisering: stap voor stap uitgelegd", "t": "Eendaagse training", "w": "Compliance", "p": 205.0, "u": "workshop-afm-leidraad-stap-voor-stap-uitgelegd"}, {"n": "Workshop bedrijfsaansprakelijkheid/bedrijfsaansprakelijkheidsverzekering", "t": "Eendaagse training", "w": "Schadeverzekeringen zakelijk", "p": 310.0, "u": "workshop-bedrijfsaansprakelijkheid-bedrijfsaansprakelijkheidsverzekering"}, {"n": "Workshop bedrijfsvoering op orde", "t": "Eendaagse training", "w": "Compliance", "p": 225.0, "u": "workshop-bedrijfsvoering-op-orde"}, {"n": "Workshop Bestuurdersaansprakelijkheid", "t": "Eendaagse training", "w": "Bedrijfsvoering", "p": 235.0, "u": "bestuurdersaansprakelijkheid"}, {"n": "Workshop Complexe aansprakelijkheidsrisico’s Zakelijk Schade", "t": "Eendaagse training", "w": "Schadeverzekeringen zakelijk", "p": 245.0, "u": "complexe-aansprakelijkheidsrisicos"}, {"n": "Workshop Elektrische voertuigen regelgeving, schade en verzekeren", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier", "p": 245.0, "u": "workshop-elektrische-voertuigen-regelgeving-schade-en-verzekeren"}, {"n": "Workshop Generationele Vermogensoverdracht (eendaagse)", "t": "Eendaagse training", "w": "Hypotheken", "p": 310.0, "u": "workshop-generationele-vermogensoverdracht-eendaagse"}, {"n": "Workshop particuliere aansprakelijkheid/aansprakelijkheidsverzekering", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier", "p": 310.0, "u": "workshop-particuliere-aansprakelijkheid-aansprakelijkheidsverzekering"}, {"n": "Workshop Risicogericht adviseren van MKB bedrijven", "t": "Eendaagse training", "w": "Schadeverzekeringen zakelijk", "p": 310.0, "u": "workshop-risicogericht-adviseren-van-mkb-bedrijven"}, {"n": "Workshop schaderegeling verkeer: OVS", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier", "p": 245.0, "u": "workshop-schaderegeling-verkeer-ovs"}, {"n": "Workshop Verkeersrecht (basis)", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier", "p": 310.0, "u": "workshop-verkeersrecht-basis"}, {"n": "Workshop: leer valkuilen bij de aankoop van een woning snel herkennen", "t": "Eendaagse training", "w": "Hypotheken", "p": 235.0, "u": "workshop-leer-valkuilen-bij-de-aankoop-van-een-woning-snel-herkennen"}, {"n": "Workshop: Praktische uitleg over Artikel 185 WVW", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier", "p": 245.0, "u": "workshop-praktische-toepassingen-van-artikel-185-wvw"}, {"n": "Workshop: Risicogericht adviseren voor particulieren", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier", "p": 310.0, "u": "workshop-risicogericht-adviseren-voor-particulieren"}, {"n": "Workshop: Verplichte AOV in de adviespraktijk", "t": "Eendaagse training", "w": "Schadeverzekeringen particulier en zakelijk", "p": 175.0, "u": "workshop-verplichte-aov-in-de-adviespraktijk"}, {"n": "Workshop: zichtbaarheid en marketing speciaal voor hypotheekkantoren", "t": "Eendaagse training", "w": "Hypotheken", "p": 245.0, "u": "workshop-zichtbaarheid-en-marketing-speciaal-voor-hypotheekkantoren"}, {"n": "Zakelijk financieren voor het financieel advieskantoor", "t": "Meerdaagse training", "w": "Bedrijfsvoering", "p": 1075.0, "u": "zakelijk-financieren-voor-het-financieel-advieskantoor"}, {"n": "Zakelijk Financieren: kansen voor de financieel adviseur", "t": "Meerdaagse training", "w": "Bedrijfsvoering", "p": 800.0, "u": "zakelijk-financieren-kansen-voor-de-financieel-adviseur"}];
const DFO = 'https://www.dfo-opleidingen.nl/cursus/';
const MAIL = 'opleidingen@dfobv.nl';
const REGIOS = ['Groningen','Friesland','Drenthe','Overijssel','Flevoland','Gelderland','Utrecht','Noord-Holland','Zuid-Holland','Zeeland','Noord-Brabant','Limburg'];
const GROEPEN = [
  {id:'hyp', naam:'Hypotheken', test:w=>w==='Hypotheken'},
  {id:'schade', naam:'Schadeverzekeringen', test:w=>w.startsWith('Schade')},
  {id:'inkomen', naam:'Inkomen, Leven & Pensioen', test:w=>w==='Inkomen'||w==='Leven & Pensioen'},
  {id:'bedrijf', naam:'Bedrijfsvoering & Compliance', test:w=>w==='Bedrijfsvoering'||w==='Compliance'}
];
const TYPEN = ['Eendaagse training','Meerdaagse training','Webinar'];
const euro = n => '€ ' + n.toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2});
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $ = id => document.getElementById(id);
const datum = d => { const x = new Date(d+'T12:00:00'); return isNaN(x) ? d : x.toLocaleDateString('nl-NL',{weekday:'long',day:'numeric',month:'long',year:'numeric'}); };
const opsomming = a => a.length > 1 ? a.slice(0,-1).join(', ') + ' of ' + a[a.length-1] : (a[0]||'');
const wanneer = c => c.data ? opsomming(c.data.map(x=>datum(x.d))) : datum(c.datum);
const kort = d => { const x = new Date(d+'T12:00:00'); return isNaN(x) ? d : x.toLocaleDateString('nl-NL',{weekday:'short',day:'numeric',month:'long'}); };
const knoppen = (c,i) => c.data && c.data.some(x=>x.url)
  ? '<div class="inschrijven">' + c.data.map(x=>`<a class="btn groen" href="${esc(x.url)}" target="_blank" rel="noopener">Inschrijven ${esc(kort(x.d))}</a>`).join('') + '</div>'
  : c.url
    ? `<a class="btn groen" href="${esc(c.url)}" target="_blank" rel="noopener">Inschrijven</a>`
    : `<a class="btn" href="https://www.dfo-opleidingen.nl/" target="_blank" rel="noopener">Bekijk het opleidingsportaal</a>`;
const tijdPlaats = c => `${esc(c.tijd||'19.15 – 21.15')} uur${(c.locatie||c.plaats)?' · '+esc(c.locatie||c.plaats):''}`;
const PORTAAL_KNOP = '<a class="btn groen" href="https://www.dfo-opleidingen.nl/" target="_blank" rel="noopener">Naar het opleidingsportaal</a>';
let groep = '';

/* Oude links van de one-pager (bijv. /#programma) doorsturen naar de nieuwe pagina */
const pagina = document.body.dataset.pagina;
const OUD = {'#programma':'programma.html','#aanmelden':'programma.html','#locaties':'locaties.html','#opleidingen':'opleidingen.html'};
if (pagina === 'home' && OUD[location.hash]) location.replace(OUD[location.hash]);

/* Menu: markeer de huidige pagina */
document.querySelectorAll('nav a[data-pagina]').forEach(a => { if (a.dataset.pagina === pagina) { a.classList.add('actief'); a.setAttribute('aria-current','page'); } });

/* Home: korte kaart van het eerstvolgende college */
if ($('eerstvolgende')) $('eerstvolgende').innerHTML = COLLEGES.length
  ? COLLEGES.slice(0,2).map((c,i)=>`
    <article class="college kort">
      <div class="wanneer">${esc(wanneer(c))} · ${tijdPlaats(c)}</div>
      <h3>${esc(c.thema)}</h3>
      ${c.subtitel?`<p class="subtitel">${esc(c.subtitel)}</p>`:''}
      <div class="inschrijven"><a class="btn" href="programma.html">Meer over dit college</a>${knoppen(c,i).replace(/^<div class="inschrijven">|<\/div>$/g,'')}</div>
    </article>`).join('')
  : `<div class="volgt"><h3>Het programma volgt binnenkort</h3><p>De eerstvolgende avondcolleges worden binnenkort bekendgemaakt.</p>${PORTAAL_KNOP}</div>`;

/* Programma */
if ($('colleges')) $('colleges').innerHTML = COLLEGES.length
  ? '<div class="colleges">' + COLLEGES.map((c,i)=>`
    <article class="college">
      <div class="wanneer">${esc(wanneer(c))} · ${tijdPlaats(c)}</div>
      <h3>${esc(c.thema)}</h3>
      ${c.subtitel?`<p class="subtitel">${esc(c.subtitel)}</p>`:''}
      ${c.intro?`<p>${esc(c.intro)}</p>`:''}
      ${c.leerdoelen?`<h4>Na dit avondcollege kun je:</h4><ul>${c.leerdoelen.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`:''}
      <dl>
        <dt>${c.docenten && !/,| en /.test(c.docenten) ? 'Docent' : 'Docenten'}</dt><dd>${esc(c.docenten||'worden nog bekendgemaakt')}</dd>
        <dt>Dit houd je eraan over</dt><dd>${esc(c.opbrengst||'-')}</dd>
        ${c.inbegrepen?`<dt>Inbegrepen</dt><dd>${esc(c.inbegrepen)}</dd>`:''}
        ${c.meenemen?`<dt>Meenemen</dt><dd>${esc(c.meenemen)}</dd>`:''}
        <dt>Prijs</dt><dd>${c.prijs!=null?euro(c.prijs):'op aanvraag'}</dd>
      </dl>
      ${c.programma?`<details><summary>Programma van de avond</summary><ol>${c.programma.map(p=>`<li>${esc(p)}</li>`).join('')}</ol></details>`:''}
      ${knoppen(c,i)}
    </article>`).join('') + '</div>'
  : `<div class="volgt"><h3>Het programma volgt binnenkort</h3><p>De thema's, docenten en data van de eerstvolgende avondcolleges worden hier gepubliceerd. Inschrijven gaat via het DFO-opleidingsportaal.</p>${PORTAAL_KNOP}</div>`;

/* Locaties */
if ($('regios')) $('regios').innerHTML = REGIOS.map(r=>`<span>${r}</span>`).join('');

/* DFO-opleidingen */
if ($('lijst')) {
$('aantal').textContent = OPLEIDINGEN.length;
$('fWerk').innerHTML = '<option value="">Alle werkgebieden</option>' + [...new Set(OPLEIDINGEN.map(o=>o.w))].sort().map(w=>`<option>${esc(w)}</option>`).join('');
$('fType').innerHTML = '<option value="">Alle typen</option>' + TYPEN.map(t=>`<option>${t}</option>`).join('');
$('tegels').innerHTML = GROEPEN.map(g=>`<button type="button" class="tegel" data-g="${g.id}"><b>${esc(g.naam)}</b><small>${OPLEIDINGEN.filter(o=>g.test(o.w)).length} opleidingen</small><span>Bekijk aanbod</span></button>`).join('');

function toon(){
  const q = $('zoek').value.trim().toLowerCase(), w = $('fWerk').value, t = $('fType').value;
  const g = GROEPEN.find(x=>x.id===groep);
  const res = OPLEIDINGEN.filter(o =>
    (!q || (o.n+' '+o.w).toLowerCase().includes(q)) && (!w || o.w===w) && (!t || o.t===t) && (!g || g.test(o.w)));
  $('teller').textContent = res.length + ' van ' + OPLEIDINGEN.length + ' opleidingen';
  $('lijst').innerHTML = res.length ? res.map(o=>`
    <div class="rij">
      <div><h3><a href="${DFO+o.u}" target="_blank" rel="noopener">${esc(o.n)}</a></h3>
        <div class="meta"><span class="tag">${esc(o.w)}</span>${o.t}</div></div>
      <div class="prijs">${o.p!=null?euro(o.p)+'*':'op aanvraag'}<small>DFO-tarief</small></div>
      <a class="btn klein" href="${DFO+o.u}" target="_blank" rel="noopener">Bekijk bij DFO</a>
    </div>`).join('') : '<div class="leeg">Geen opleidingen gevonden. Pas je zoekopdracht of filters aan.</div>';
  document.querySelectorAll('.tegel').forEach(b=>b.classList.toggle('actief', b.dataset.g===groep));
}
['zoek','fWerk','fType'].forEach(id=>$(id).addEventListener('input',toon));
$('tegels').addEventListener('click',e=>{const b=e.target.closest('.tegel'); if(!b) return; groep = groep===b.dataset.g ? '' : b.dataset.g; $('fWerk').value=''; toon();});
toon();
}
