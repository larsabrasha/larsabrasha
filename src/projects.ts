import type { icons } from 'lucide-react'

export type Frame = 'browser' | 'phone' | 'tablet'

export interface Shot {
  src: string
  width: number
  height: number
  frame: Frame
  caption: string
}

/** A card with an icon, e.g. one of the fun parts under the hood. */
export interface Card {
  icon: keyof typeof icons
  title: string
  text: string
  /** Optional: one short line shown on the tile; the full text then opens in a popover. */
  short?: string
}

/** A tile in the highlights carousel: a screenshot and one short sentence. */
export interface Highlight {
  shot: Shot
  text: string
  /** CSS object-position for the crop, e.g. 'center' or '70% 50%'. */
  focus?: string
}

/** A big number with a label under it. */
export interface Stat {
  value: string
  label: string
}

/** A chapter of a product-style page: a heading, one sentence, an optional image and its cards. */
export interface Chapter {
  id: string
  title: string
  intro: string
  shot?: Shot
  cards: Card[]
}

export interface Project {
  id: string
  name: string
  /** Optional: the project's own logo, shown instead of the plain name. */
  logo?: 'hovstaspelet'
  /** The start page: a short headline and one line under it. */
  headline: string
  line: string
  /** Two or three sentences for the start page. */
  summary: string
  /** The longer text on the project's own page, one string per paragraph. */
  about: string[]
  /** The fun parts under the hood, for the project's own page. Left out when the page has chapters. */
  cool?: Card[]
  /** Optional, product-page style: a carousel of highlights, a row of numbers and chapters of tiles. */
  highlights?: Highlight[]
  stats?: Stat[]
  chapters?: Chapter[]
  tech: string[]
  live?: { href: string; label: string }
  code?: string
  /** The project's own colours: accent for buttons and lines, soft for backgrounds. */
  accent: string
  accentDark: string
  soft: string
  softDark: string
  /** Optional second colour for the big numbers; the accent when left out. */
  highlight?: string
  highlightDark?: string
  shots: Shot[]
  /** Optional: three phones side by side, e.g. two players and a spectator. */
  trio?: { title: string; text: string; shots: Shot[] }
}

/** Hovstaspelet's screenshots, shared by the cover, the highlights and the chapters. */
const HOVSTA: Shot[] = [
  { src: '/bilder/hovstaspelet/01-centrum-skymning.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Hovsta centrum i skymningen. Parkeringen kostar 99 kronor i minuten.' },
  { src: '/bilder/hovstaspelet/02-byn-ovanifran.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Byn ovanifrån, med väg 50 och skogen' },
  { src: '/bilder/hovstaspelet/03-bussen.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Buss 5 vid Hovsta centrum, enligt tidtabellen' },
  { src: '/bilder/hovstaspelet/04-prata-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Göran är ute med hunden i skymningen' },
  { src: '/bilder/hovstaspelet/05-vi-i-hovsta-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Grannarnas grupp i spelets telefon' },
  { src: '/bilder/hovstaspelet/06-kartan.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Kartan i spelmenyn' },
  { src: '/bilder/hovstaspelet/07-torget-kvall.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Torget en kväll i oktober, taget i fotoläget' },
  { src: '/bilder/hovstaspelet/08-natten.webp', width: 1080, height: 900, frame: 'browser', caption: 'Natten över kullarna, när någon flyger förbi' },
  { src: '/bilder/hovstaspelet/09-straffar-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Straff mot Hovsta IF:s målvakt på A-planen' },
  { src: '/bilder/hovstaspelet/10-hovsta-livs.webp', width: 1280, height: 800, frame: 'browser', caption: 'Hovsta Livs och anslagstavlan i centrum' },
  { src: '/bilder/hovstaspelet/11-studsmatta-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Volter på en studsmatta i en trädgård' },
  { src: '/bilder/hovstaspelet/12-a-planen.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Vinka vid lekplatsen bredvid A-planen' },
  { src: '/bilder/hovstaspelet/13-soluppgang.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Solen går upp en morgon i oktober' },
  { src: '/bilder/hovstaspelet/14-tilldals.webp', width: 2560, height: 1600, frame: 'browser', caption: 'En paus i gräset i Tilldals' },
  { src: '/bilder/hovstaspelet/15-regn-kvall.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Regn i Hovsta centrum en kväll' },
  { src: '/bilder/hovstaspelet/16-kullarna-kvall.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Kväll vid kullarna, med tända fönster' },
  { src: '/bilder/hovstaspelet/17-sno-centrum.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Snöar det i Hovsta, så snöar det i spelet' },
  { src: '/bilder/hovstaspelet/18-morgon-dimma.webp', width: 2560, height: 1600, frame: 'browser', caption: 'En grå morgon vid Hovsta-Grillen' },
  { src: '/bilder/hovstaspelet/19-torget-dag.webp', width: 2560, height: 1600, frame: 'browser', caption: 'En selfie i Hovsta centrum mitt på dagen' },
]

export const projects: Project[] = [
  {
    id: 'hovstaspelet',
    name: 'Hovstaspelet',
    logo: 'hovstaspelet',
    headline: 'Någon flög över kullarna i natt.',
    line: 'Ett gratis äventyr i 3D om Hovsta, i webbläsaren.',
    summary:
      'Ett spel om Hovsta, en by utanför Örebro, byggt av riktiga kartdata. Bussarna går efter tidtabellen, vädret kommer från Yr och solen går ner när den gör det på riktigt. Spelet släpps den 23 oktober 2026.',
    about: [
      'Någon flög över kullarna i natt, och ingen vet vem. Så börjar Hovstaspelet, ett gratis spel där man går runt i Hovsta som det ser ut på riktigt. Det släpps fredag 23 oktober 2026, precis när höstlovet börjar.',
      'Man känner igen sig överallt: sin gata, sitt hus, busskuren och Hovsta Livs. Femman går efter den riktiga tidtabellen, och den som spelar fritt har samma väder som utanför fönstret. I spelets mobil finns parodier på Facebookgrupperna Vi i Hovsta och Miljöboden Hovsta, med inlägg som de flesta Hovstabor känner igen. Vid parkeringen i centrum står en skylt för easymoneyPARK, som tar betalt även när man står still. Och en robotgräsklippare har rymt och klipper Tilldals.',
      'Den som vill kan lösa gåtan tillsammans med kompisen Holger. Äventyret är en hel berättelse, från morgon till kväll i spelet. Man letar ledtrådar i byn, från biblioteket till A-planen, och slår straffar mot Hovsta IF:s målvakt på vägen. Spelet sparar av sig självt, så man kan spela en stund i taget och fortsätta en annan dag. Den som hellre vill kan bara gå runt och titta.',
      'Spelet passar alla åldrar, och det finns inget våld och inget grovt språk. Det är gratis, utan reklam och utan inloggning, och ingen som spelar kan spåras. Man spelar direkt i webbläsaren, på mobilen eller datorn. Hovstaspelet är gjort av några Hovstabor, utan vinstintresse. Det första som byggdes var en karta i 3D, den 14 oktober.',
    ],
    highlights: [
      { shot: HOVSTA[7]!, text: 'Någon flög över kullarna i natt. Lös gåtan i ett äventyr från morgon till kväll, i din egen takt.', focus: '55% 40%' },
      { shot: HOVSTA[1]!, text: 'Hitta din egen gata och ditt eget hus.' },
      { shot: HOVSTA[9]!, text: 'Hitta QR-koder i riktiga Hovsta. Varje kod ger en överraskning i spelet.' },
      { shot: HOVSTA[8]!, text: 'Slå straffar mot Hovsta IF:s målvakt.' },
      { shot: HOVSTA[4]!, text: 'Vi i Hovsta och Miljöboden, som grupperna på Facebook. Fast på skoj.' },
      { shot: HOVSTA[10]!, text: 'Gör volter på studsmattorna i trädgårdarna.' },
      { shot: HOVSTA[2]!, text: 'Femman går efter tidtabellen. Spelar man fritt är vädret samma som ute.', focus: '62% 50%' },
    ],
    stats: [
      { value: '1 018', label: 'commits sedan den 14 oktober' },
      { value: '60', label: 'bilder per sekund i mobilen' },
      { value: '2 MB', label: 'innan man kan börja spela' },
      { value: '0', label: 'cookies för den som spelar' },
    ],
    chapters: [
      {
        id: 'byn-lever',
        title: 'Byn lever',
        intro: 'Bussar, tåg, sol och väder följer den riktiga byn, minut för minut.',
        cards: [
          { icon: 'Bus', title: 'Bussen går på riktigt', short: 'Linje 5 kör efter den riktiga tidtabellen.', text: 'Linje 5 och regionbussarna kör sina riktiga vägar och stannar vid riktiga hållplatser. Tidtabellen är Länstrafikens, från Trafiklabs öppna data. Man kan kliva på och åka med. Var bussen är räknas fram ur klockan, så två spelare ser samma buss på samma ställe.' },
          { icon: 'TrainFront', title: 'Tåg, bommar och en EPA', short: 'Omkring hundra tåg en vardag, och bommar som fälls.', text: 'Omkring hundra tåg en vardag passerar plankorsningen vid Hovsta station, efter tidtabellerna från Trafiklab. Bommarna fälls efter Trafikverkets regler, och bilarna köar. På väg 50 kör ibland en EPA-traktor med en kö bakom sig.' },
          { icon: 'CloudSun', title: 'Samma sol och väder som ute', short: 'Spelar man fritt är solen och vädret desamma som i Hovsta just nu.', text: 'I Lek fritt står solen där den står över Hovsta just nu, och när det skymmer tänds fönster och gatlampor. Vädret är Yr:s prognos. I äventyret bestämmer berättelsen tid och väder. Når spelet inte Yr tar det den senaste prognosen, och annars ett påhittat väder som passar Örebro den tiden på året.' },
          { icon: 'Flag', title: 'Flaggan blåser som ute', short: 'Vimpeln rör sig efter vinden från Yr.', text: 'Vimpeln på flaggstången i Hovsta centrum rör sig efter vinden från Yr. Den hänger slak när det är stilla och står rakt ut när det blåser. På flaggdagar hissas flaggan i stället, men bara från morgonen till solnedgången.' },
          { icon: 'Users', title: 'Grannarna skriver om dig', short: 'Grannarnas grupp får nya inlägg efter veckodag och årstid.', text: 'I gruppen Vi i Hovsta kommer inlägg och kommentarer efter hand, efter veckodag och årstid. Kyrkan bjuder in till öppen förskola på måndagar, och på höstlovet pratar grannarna om QR-koderna. Slår man ett rekord eller åker buss skriver grannarna om det, och äventyret har sina egna inlägg. De vanliga inläggen är desamma för alla som spelar.' },
          { icon: 'LibraryBig', title: 'Biblioteket har riktiga tider', short: 'Skylten vid biblioteket visar de riktiga öppettiderna.', text: 'Skylten vid Hovsta bibliotek visar de riktiga öppettiderna, som servern hämtar från samma tjänst som Örebros bibliotek använder. Går det inte visar skylten de senaste tiderna, och annars de vanliga på tisdagar.' },
        ],
      },
      {
        id: 'att-spela',
        title: 'Att spela',
        intro: 'Lös gåtan med Holger i Äventyr, eller gå vart du vill i Lek fritt.',
        cards: [
          { icon: 'Smartphone', title: 'En telefon i fickan', short: 'Figuren har en egen telefon med grupper, meddelanden och appar.', text: 'Figuren har en egen telefon. Där finns grannarnas grupper Vi i Hovsta och Miljöboden Hovsta, meddelanden från Holger och en app som visar var katten Sigge är.' },
          { icon: 'QrCode', title: 'QR-koder i den riktiga byn', short: 'En ny kod i byn varje dag i åtta dagar.', text: 'Från släppet kommer en ny QR-kod upp i Hovsta varje dag i åtta dagar. Den som skannar koden får en överraskning i spelet.' },
          { icon: 'Search', title: 'Fyrtio borttappade saker', short: 'Fyrtio saker är utplacerade för hand runt byn.', text: 'Fotbollar på tak, vantar och nycklar är utplacerade för hand runt byn. Varje sak kräver ett litet trick, till exempel att hoppa rätt, ta bussen dit eller vänta tills det blir mörkt.' },
          { icon: 'Bitcoin', title: 'Byns egen valuta', short: 'Plocka kottar och hyr en cykel för dem.', text: 'I Hovsta betalar man med KottCoin, alltså kottar. Man plockar dem vid skogsstigarna och hyr en cykel för dem i mobilen. Kursen rasar när Sigge sover hela förmiddagen, men kursen tar aldrig några kottar från en.' },
          { icon: 'Sparkles', title: 'Små saker att upptäcka', short: 'En rymd gräsklippare, skyltar i skogen och mycket mer.', text: 'En robotgräsklippare har rymt och klipper Tilldals. Skyltarna i Hässlebyskogen har riktiga fakta om naturreservatet. Folket i byn är där klockan säger, precis som bussarna. Bilderna från fotoläget sparas med plats, som riktiga foton, och berättarrösten är inspelad på riktigt, aldrig en datorröst.' },
          { icon: 'Gamepad2', title: 'Finger, mus eller handkontroll', short: 'Spela med pekskärm, mus, tangentbord eller handkontroll.', text: 'Spelet fungerar med pekskärm, mus, tangentbord och handkontroll. Utan mus flyttar man en ram mellan knapparna, som i Zelda, och spelet visar knapparna för just det man spelar med.' },
        ],
      },
      {
        id: 'hur-hovstaspelet-blev-till',
        title: 'Hur Hovstaspelet blev till',
        intro: 'Spelet är byggt tillsammans med Claude. Ingen har ritat Hovsta i ett 3D-program: webbläsaren bygger byn ur omkring 1,6 MB data.',
        shot: HOVSTA[1]!,
        cards: [
          { icon: 'MessagesSquare', title: 'Byggt tillsammans med Claude', short: 'Claude är medförfattare till de flesta ändringarna i koden.', text: 'Hovstaspelet är byggt tillsammans med Claude, en AI från Anthropic. Vi som bor i byn har stått för idéerna, designen och kunskapen om Hovsta, och Claude har skrivit koden tillsammans med oss. Claude är medförfattare till 835 av spelets 1 018 commits.' },
          { icon: 'Map', title: 'Öppna kartdata', short: 'Hus, mark och vägar kommer från öppna kartdata.', text: 'Husens former är uppmätta av Lantmäteriet, och marken följer Lantmäteriets fria höjdmodell med en meters upplösning. Vägar och stigar kommer från OpenStreetMap, och skog och åkrar från ESA:s satellitkarta.' },
          { icon: 'Plane', title: 'Läst ur flygfotot', short: 'Takens färger kommer från Lantmäteriets flygfoto.', text: 'Ett skript hittar varje tak i Lantmäteriets flygfoto och tar dess färg. Bara färgen sparas, fotot följer aldrig med spelet. Samma foto ger poolerna i trädgårdarna och bilarna på parkeringarna.' },
          { icon: 'Ruler', title: 'Raka väggar', short: 'Kanter som trappsteg blir raka väggar.', text: 'Husen i kartdata har kanter som trappsteg. En funktion rätar upp dem, så att väggarna möts i räta vinklar, och vrider garage och grannhus till samma vinkel.' },
          { icon: 'ScanEye', title: 'Jämför med verkligheten', short: 'Ett eget läge för oss som bygger spelet, ute i byn.', text: 'För oss som bygger spelet finns ett eget läge. Det syns bara när man är inloggad som admin. Ute i Hovsta ritas spelet ovanpå mobilens kamerabild, så att det syns var spelet skiljer sig från verkligheten. Med en knapp tar man en bild eller markerar "Fel här" och pratar in en kommentar. En karta visar vilka gator som är klara. Sedan går AI-agenter igenom bilderna och rättar världen.' },
          { icon: 'Images', title: 'Spelet fotograferar sig självt', short: 'Ett skript tar bilder av spelet i omkring 150 lägen.', text: 'Ett skript startar spelet i en osynlig Chrome och tar bilder i omkring 150 lägen, som bussen, kartan och vädret. En annan kontroll går igenom varje hus och letar hål, vända väggar och flimrande ytor.' },
          { icon: 'Bot', title: 'Äventyret spelar sig självt', short: 'Tester spelar hela äventyret innan varje ny version.', text: 'Ett test spelar hela äventyret utan webbläsare på några sekunder: det går, hoppar, klättrar och pratar. Ett annat spelar varje kapitel i Chrome samtidigt, på ungefär en minut. Båda körs innan en ny version släpps.' },
          { icon: 'Gauge', title: '60 bilder per sekund i mobilen', short: 'Det tunga räknas ut i förväg, så att mobilen hinner med.', text: 'Det som står still slås ihop till få 3D-objekt, och träden ritas många på en gång. Det tunga räknas ut redan när spelet byggs, så mobilen slipper. Hinner enheten ändå inte med, sänker spelet upplösningen och skuggorna.' },
          { icon: 'Download', title: 'Igång på några sekunder', short: 'Omkring 2 MB räcker. Liknande indiespel i App Store är mycket större.', text: 'Spelet hämtar omkring 2 MB innan knappen Spela! kommer fram, ungefär lika mycket som förstasidan på en nyhetssajt. Allt som hämtas första gången är omkring 6 MB. Indiespel i App Store där man utforskar en liten 3D-värld är ofta 300–450 MB. Nästa gång finns spelet redan sparat i webbläsaren, så nästan inget behöver hämtas igen. Det finns ingen app att ladda ner.' },
          { icon: 'WifiOff', title: 'Spela utan nät', short: 'Hämta hela spelet i menyn och spela utan nät.', text: 'Spelet går att lägga på hemskärmen. Vill man spela utan nät väljer man Spela utan nät under Spelet i spelmenyn. Då hämtas allt spelet behöver, en fil i taget, och en fil som inte kom fram provas igen. Menyn visar hur mycket som är sparat. Man kan avbryta, och nästa gång fortsätter det där det slutade. Det sparade går också att ta bort.' },
          { icon: 'RefreshCw', title: 'Nya versioner som inte stör', short: 'En ny version byts in i ett lugnt läge, aldrig mitt i en lek.', text: 'En ny version kan läggas ut medan folk spelar. Spelet byter bara i ett lugnt läge, till exempel på startbilden eller när man kommer tillbaka efter en lång stund, aldrig mitt i en lek. Gamla versioners filer sparas, så att en sida som redan är öppen fortsätter att fungera.' },
          { icon: 'Bug', title: 'Felrapporter med hela läget', short: 'Testpiloterna rapporterar fel direkt i spelet.', text: 'Testpiloterna kan rapportera ett fel direkt i spelet. Rapporten får med en skärmbild och hela läget: platsen, klockan, vädret och hur långt man kommit. Adminsidan visar rapporterna och hur många som spelar.' },
          { icon: 'EyeOff', title: 'Ingen kan spåras', short: 'Inga cookies, inget konto och inga spårare.', text: 'Spelet har inga cookies, inget konto och inga spårare från andra. Statistiken sparar ingen IP-adress och ingen webbläsare, bara om det är en mobil eller en dator. Varje flik får ett slumptal som glöms när den stängs. Vädret och bibliotekets tider hämtas via spelets egen server, så Yr ser aldrig vem som spelar. Hur långt man har kommit sparas i ens egen webbläsare.' },
          { icon: 'Palette', title: 'Lite gladare färger', short: 'Varje färg ritas lite klarare, så att byn känns lekfull.', text: 'Varje färg i världen görs lite klarare och ljusare när den ritas, så att byn känns lekfull. Ingen färglista behövde ändras för det.' },
        ],
      },
    ],
    tech: ['React', 'Three.js', 'React Three Fiber', 'TypeScript', 'Web Audio', 'Cloudflare Workers', 'Durable Objects', 'R2', 'PWA', 'OpenStreetMap', 'Lantmäteriet', 'Trafiklab', 'Yr'],
    live: { href: 'https://www.hovstaspelet.com', label: 'Spela Hovstaspelet' },
    // Hovsta IF's colours: green shirts with orange text. Mostly green, orange for the big numbers.
    accent: '#1d7340',
    accentDark: '#86d9a4',
    soft: '#e4f0e6',
    softDark: '#16261c',
    highlight: '#c45f08',
    highlightDark: '#f5a14a',
    shots: HOVSTA,
  },
  {
    id: 'bygg',
    name: 'Bygg',
    headline: 'Se möbeln innan du sågar.',
    line: 'Rita i 3D, få kaplistan och ställ möbeln i rummet med AR.',
    summary:
      'Jag snickrar en del och ville se möbeln innan jag sågar. I Bygg ritar jag delarna i 3D, får ut en kaplista och kan ställa möbeln i rummet med AR innan jag sågar.',
    about: [
      'Varje del börjar som en rektangel som man drar upp till en bräda. Man kan välja träslag och se möbeln med ådring och skuggor. Det är oftast då jag märker att något är för tjockt eller sitter fel.',
      'Ur modellen räknar Bygg fram kaplistan och en sågplan, alltså hur delarna kan placeras på brädorna. Modellerna sparas i webbläsaren och synkas med en server jag kör själv, så appen fungerar även utan nät.',
      'Det finns också ett kommandoradsverktyg, mest för att Claude ska kunna rita åt mig. Har jag appen öppen samtidigt ser jag ändringarna dyka upp direkt.',
    ],
    cool: [
      { icon: 'Box', title: 'Ställ möbeln i rummet', text: 'På iPhone och iPad kan man ställa möbeln i rummet i verklig storlek, med trä och tappar. Då ser man direkt om bordet får plats.' },
      { icon: 'Glasses', title: 'Gå runt den i VR', text: 'Med ett VR-headset står man bredvid möbeln i full storlek. Man går runt med styrspaken, och menyn svävar i luften.' },
      { icon: 'Terminal', title: 'Claude som snickare', text: 'Med kommandoradsverktyget kan Claude rita åt mig, till exempel "gör ett bord 120 × 80". Om appen är öppen skickar servern ändringen direkt, så att jag ser bordet växa fram på skärmen.' },
      { icon: 'Puzzle', title: 'Tappar som alltid passar', text: 'Välj en sarg och benet den ska sitta i. Bygg räknar ut tappen med snickarnas tumregel och skär ut ett hål med exakt samma form i benet.' },
      { icon: 'LayoutGrid', title: 'Sågplan för en riktig såg', text: 'Bygg lägger ut delarna på brädor och skivor som går att köpa i Sverige. Planen räknar med sågsnittet och har bara raka snitt, så den går att följa på en bordssåg.' },
      { icon: 'FileText', title: 'Ritningar att skriva ut', text: 'Bygg gör ritningar av modellen: hela möbeln, en sprängskiss och ett blad per del med alla mått. Skriv ut, så stämmer skalan.' },
      { icon: 'TreePine', title: 'Trä från riktiga foton', text: 'Träslagen bygger på riktiga foton. Ett skript tar bort ljuset från fotot och gör ådringen till en liten relief i ytan. Ändträet blir mörkare.' },
      { icon: 'GitMerge', title: 'Ingenting skrivs över', text: 'Har jag ändrat samma modell på två enheter utan nät, sparas båda versionerna. Ingen ändring försvinner.' },
    ],
    tech: ['React', 'Three.js', 'TypeScript', 'Tailwind', 'WebXR', 'WebAssembly', 'Hono', 'PWA', 'Docker'],
    live: { href: 'https://bygg.larsabrasha.com', label: 'Öppna Bygg' },
    code: 'https://github.com/larsabrasha/bygg',
    accent: '#9a6232',
    accentDark: '#d9a46a',
    soft: '#ece3d6',
    softDark: '#2b241d',
    shots: [
      { src: '/bilder/bygg/01-start.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Startsidan, med ett bord ritat i Bygg' },
      { src: '/bilder/bygg/02-app-dator.webp', width: 2000, height: 1250, frame: 'browser', caption: 'Modellen och egenskaperna för den valda delen' },
      { src: '/bilder/bygg/03-app-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Samma modell i mobilen' },
    ],
  },
  {
    id: 'praliner',
    name: 'Praliner',
    headline: 'Praliner du kan snurra.',
    line: 'Beställ från Madde, och spela labyrint med en kompis medan du väntar.',
    summary:
      'Beställningssidan för Maddes praliner. Man väljer smaker, ser priset direkt och skickar beställningen. Pralinerna är ritade i 3D, går att snurra och ställa på bordet med AR, och det finns en labyrint som man kan spela två.',
    about: [
      'Madde gör praliner för hand och behövde ett sätt att ta emot beställningar. Man väljer minst fyra av varje smak, och totalen fyller askar om 8 och 12. Priset räknas ut medan man väljer. Betalningen sker vid sidan av sajten, och Madde bockar av den på en adminsida.',
      'Utseendet bygger på hennes affisch. Pralinerna är inga foton. De ritas i 3D i webbläsaren, och mönstren är gjorda för att likna de riktiga.',
      'Jag kunde inte låta bli att lägga till ett memory, en labyrint och ett läge där man målar en egen pralin och delar den med en länk. Madde kan också ändra sortiment och priser genom att prata med Claude eller ChatGPT. Sajten har en MCP-server för det.',
    ],
    cool: [
      { icon: 'Users', title: 'Labyrint för två', text: 'Pralinlabyrinten är ett 3D-spel där man letar praliner, själv eller med en kompis. Man bjuder in med en kod eller en länk, och sedan pratar telefonerna direkt med varandra. Fler kan titta på.' },
      { icon: 'Box', title: 'En pralin på ditt bord', text: 'På iPhone kan man ställa en pralin i verklig storlek på bordet. Det fungerar även med en pralin man har målat själv.' },
      { icon: 'Rotate3d', title: 'Snurra och luta', text: 'Dra i pralinen för att snurra den. Släpper man med fart snurrar den vidare. Med "Luta" följer ljuset hur man håller telefonen, så att reflexerna glider över chokladen.' },
      { icon: 'Search', title: 'Hemlig pralinjakt', text: 'Tolv praliner är gömda i butiken. Man hittar dem till exempel genom att trycka på bokstäverna i PRALINER, snurra en pralin tio varv eller skaka telefonen.' },
      { icon: 'MessageCircle', title: 'Butiken i en AI-chatt', text: 'Madde kan skriva "Hallonkolan är slut" till Claude eller ChatGPT, så uppdateras butiken. AI:n visar ändringen först, och allt går att ångra.' },
      { icon: 'Paintbrush', title: 'Måla och dela', text: 'Välj choklad, färg och fyllning och tryck för att stänka. Hela pralinen sparas i länken, och i Messenger och iMessage syns en bild av just den pralinen.' },
      { icon: 'Map', title: 'Ett helt äventyr', text: 'Fem banor ligger på en världskarta. Den sista är en pralinask som låses upp när de fyra andra är klara. Klarar man den blir det fyrverkeri och eftertexter, och telefonen vibrerar när man plockar upp något.' },
      { icon: 'Code', title: 'Ritade av kod', text: 'Pralinerna är inte modellerade för hand. Formen är en matematisk kurva som snurras runt, som på en svarv, och mönstren målas av kod.' },
    ],
    tech: ['React', 'Three.js', 'TypeScript', 'Tailwind', 'WebRTC', 'Cloudflare Workers', 'D1', 'MCP'],
    live: { href: 'https://praliner.larsabrasha.com', label: 'Öppna butiken' },
    accent: '#5b3526',
    accentDark: '#e0b393',
    soft: '#f6e6d7',
    softDark: '#2c1d16',
    trio: {
      title: 'Två spelar, en tittar på',
      text: 'Samma bana, samma sekund. Nötis och Hallonet letar praliner tillsammans, den ena på iPad och den andra på iPhone. Enheterna pratar direkt med varandra.',
      shots: [
        { src: '/bilder/praliner/07-labyrint-spelare1.webp', width: 780, height: 1688, frame: 'phone', caption: 'Spelare 1 på iPhone' },
        { src: '/bilder/praliner/08-labyrint-spelare2.webp', width: 2360, height: 1640, frame: 'tablet', caption: 'Spelare 2 på iPad' },
        { src: '/bilder/praliner/09-labyrint-tittare.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Den som tittar på ser hela banan ovanifrån, till exempel på en Mac, och kan följa en spelare i taget.' },
      ],
    },
    shots: [
      { src: '/bilder/praliner/01-start.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Startsidan, i samma stil som affischen' },
      { src: '/bilder/praliner/02-smaker.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Smakerna, varje pralin med eget mönster' },
      { src: '/bilder/praliner/03-bestallning.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Fyra smaker i korgen, priset räknas direkt' },
      { src: '/bilder/praliner/06-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Startsidan i mobilen' },
      { src: '/bilder/praliner/05-mala.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Måla en egen pralin och dela den' },
      { src: '/bilder/praliner/04-memory.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Pralinmemory mitt i spelet' },
    ],
  },
  {
    id: 'piano',
    name: 'Piano',
    headline: 'Lär dig piano, i din takt.',
    line: 'Spela på ett vanligt piano. Appen lyssnar och hjälper dig.',
    summary:
      'Jag håller på att lära mig spela piano och byggde en app för det. Den fungerar med MIDI-piano, mikrofon eller datorns tangentbord.',
    about: [
      'Appen har inga streaks, poäng eller nivåer att låsa upp. Man övar en stund när man har lust och får stjärnor som visar hur det gick. Allt är öppet från början.',
      'Det finns fyra kurser, ungefär som böckerna i en pianoskola: komma igång med mitt-C, kompa till sång, melodi och noter, och att spela efter gehör. Man kan också lägga in en egen MIDI-fil eller ett ackordschema. Då letar appen upp tonart, ackord och fraser och gör lektioner av låten, först en hand i taget och långsamt.',
      'Med ett vanligt akustiskt piano lyssnar appen genom mikrofonen. Efter ett försök visar den vilka takter som var svårast och låter en öva bara dem, lite långsammare, tills de går tre gånger i rad.',
    ],
    cool: [
      { icon: 'Piano', title: 'Styr appen med pianot', text: 'Man kan styra appen utan att röra datorn. Ett ackord öppnar en sida, till exempel C för Idag och Dm för Kurser. Pedalen betyder OK, och lägger man hela handen på tangenterna pausar appen.' },
      { icon: 'Mic', title: 'Hör ett vanligt piano', text: 'Utan MIDI-kabel lyssnar appen genom mikrofonen och hör både toner och ackord. Tonigenkänningen är skriven från grunden, utan färdigt bibliotek.' },
      { icon: 'Camera', title: 'Noter från ett foto', text: 'Med en Claude-skill blir ett foto av ett notblad en låt i appen. Noterna blir gröna eller röda när man spelar, och i läget Utantill bleknar de bort.' },
      { icon: 'ListMusic', title: 'Låtar blir lektioner', text: 'Ge appen en MIDI-fil, ett ackordschema eller noter, eller spela in låten själv. Appen hittar tonart, ackord och fraser som upprepas, och gör lektioner av låten.' },
      { icon: 'Hand', title: 'Fingersättning som en lärare', text: 'Appen räknar ut vilket finger som ska ta varje ton, med tabeller från pianoskolor och en modell från forskningen. I Diabellis Op. 149 stämmer 84 % av fingrarna med den tryckta utgåvan.' },
      { icon: 'AudioLines', title: 'Vet vad som är du', text: 'När appen spelar med måste den veta vilka toner som är dina. En ton räknas bara om den hörs tydligt över appens eget ljud.' },
      { icon: 'SlidersHorizontal', title: 'Lär sig ditt piano', text: 'En kort kalibrering lyssnar på rummet och pianot, gärna tangent för tangent. Sedan visar appen vilka tangenter som är ostämda.' },
      { icon: 'Repeat', title: 'Övar det som är svårt', text: 'Efter ett försök övar appen på takterna som gick sämst, lite långsammare, tills de går rent tre gånger i rad. Gamla låtar dyker upp igen ibland, så att man inte glömmer dem.' },
      { icon: 'WifiOff', title: 'En flygel som fungerar offline', text: 'Ljudet är en inspelad flygel, och appen fungerar utan nät efter första besöket. Svarstiden testas automatiskt, även på en långsam dator.' },
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'Web MIDI', 'Web Audio', 'PWA', 'Cloudflare'],
    live: { href: 'https://piano.larsabrasha.com', label: 'Öppna Piano' },
    accent: '#006adb',
    accentDark: '#6fb0ff',
    soft: '#e3edfb',
    softDark: '#16213a',
    shots: [{ src: '/bilder/piano/01-idag.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Idag: nästa övning och låtar att spela' },
      { src: '/bilder/piano/05-fallande-noter.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Fallande noter med fingersättning' },
      { src: '/bilder/piano/06-noter.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Noter som på papper, rätt toner blir gröna' },
      { src: '/bilder/piano/02-kurser.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Kurserna, från mitt-C till gehör' },
      { src: '/bilder/piano/08-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Kursen Kompa till sång i mobilen' },
      { src: '/bilder/piano/04-lat-lektioner.webp', width: 2560, height: 1600, frame: 'browser', caption: 'En låt blir lektioner, avsnitt för avsnitt' },
      { src: '/bilder/piano/07-spela-fritt.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Spela fritt: appen känner igen ackordet' },
      { src: '/bilder/piano/03-latar.webp', width: 2560, height: 1600, frame: 'browser', caption: 'Låtarna, sorterade i nivåer' },
    ],
  },
  {
    id: 'larsmusic',
    name: 'Lars Music',
    headline: 'Hela skivsamlingen i fickan.',
    line: 'Min egen musik från servern hemma, i mobilen, datorn och högtalarna.',
    summary:
      'Min egen musikspelare. Musiken ligger på en server hemma och spelas i mobilen, på datorn eller i Sonos-högtalare i flera rum. Den kan också mixa en spellista, så att låtarna glider in i varandra i takt.',
    about: [
      'Jag ville ha en musikspelare där jag själv bestämmer hur allt ser ut och fungerar, och det är kul att bygga en. Lars Music spelar musiken jag har som egna filer. De ligger på en server hemma, och jag och familjen öppnar appen i webbläsaren eller från hemskärmen.',
      'Den ska kännas som Musik på iPhone, så det mesta fungerar som man är van vid. Men jag har lagt till sådant som jag saknade. Häftet finns med, som när man satt med skivan i handen, och albumen går att bläddra i med Cover Flow.',
      'Appen är bara till för oss hemma, så den går inte att prova här. Albumen och rummen på bilderna är påhittade.',
    ],
    cool: [
      { icon: 'AudioLines', title: 'Låtar som glider ihop', text: 'Slå på Mixa på en spellista, så glider låtarna in i varandra. Servern hittar takten i varje låt och lägger slagen på varandra. Tempot ändras lite i taget, men tonhöjden är densamma. Är låtarna för olika byter mixen på taktens första slag i stället.' },
      { icon: 'MicVocal', title: 'Aldrig två röster samtidigt', text: 'En AI-modell på servern delar upp låtarna i sång, trummor, bas och övrigt. I övergången är det bara trummorna som överlappar, så röster och ackord krockar inte. Mixen försöker också att aldrig bryta mitt i en sångrad.' },
      { icon: 'ListMusic', title: 'En mix från en enda låt', text: 'Välj en låt, så gör appen en mix på ungefär en timme som börjar med den. Den letar efter låtar som passar ihop i tempo, tonart och energi. Servern har lyssnat igenom samlingen och räknar ut allt själv.' },
      { icon: 'Speaker', title: 'Musik i flera rum', text: 'Välj vilka Sonos-högtalare som ska spela ihop, och ställ volymen för varje rum eller för hela gruppen. Varje rum har en högsta volym, så att man inte råkar höja för mycket.' },
      { icon: 'Palette', title: 'Sidan får omslagets färger', text: 'Servern letar fram färgerna i varje omslag, och albumets sida får samma färger. Texten ska alltid gå att läsa. Räcker inte kontrasten gör servern bakgrunden lite mörkare eller ljusare.' },
      { icon: 'GalleryHorizontalEnd', title: 'Cover Flow är tillbaka', text: 'Bläddra bland albumen i 3D, som på en gammal iPod. Nya webbläsare vrider omslagen själva medan man sveper, så det flyter även när appen har annat att göra.' },
      { icon: 'BookOpen', title: 'Häftet är med', text: 'Medan skivan spelar kan man bläddra i häftet, följa med i texten och se vilka som spelar på den. Servern letar upp det på nätet, till exempel i den öppna databasen MusicBrainz. Allt finns inte för alla skivor.' },
      { icon: 'WifiOff', title: 'Musik på bussen', text: 'Ladda ner album och spellistor, så går de att spela utan nät. Låtar man lyssnar på i mobilen sparas också, tills platsen tar slut. Nästa låt hämtas i förväg, så att bytet går direkt.' },
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'Hono', 'SQLite', 'FFmpeg', 'Essentia', 'Demucs', 'Rubber Band', 'Sonos', 'PWA', 'Docker'],
    accent: '#b3245f',
    accentDark: '#ff9dbd',
    soft: '#fbe4ec',
    softDark: '#2e1620',
    shots: [
      { src: '/bilder/larsmusic/01-hem.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Hem: genvägar, senast spelat och favoriter' },
      { src: '/bilder/larsmusic/02-album.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Albumets sida i omslagets färger' },
      { src: '/bilder/larsmusic/03-cover-flow.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Bläddra bland albumen med Cover Flow' },
      { src: '/bilder/larsmusic/04-mix.webp', width: 2880, height: 1800, frame: 'browser', caption: 'En spellista med Mixa på' },
      { src: '/bilder/larsmusic/05-hafte.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Häftet bredvid låten som spelas' },
      { src: '/bilder/larsmusic/06-hogtalare-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Högtalarna, två rum spelar ihop' },
      { src: '/bilder/larsmusic/07-text-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Texten följer med i låten' },
      { src: '/bilder/larsmusic/08-utan-nat-mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Utan nät går det nedladdade att spela' },
    ],
  },
  {
    id: 'gospelpresenter',
    name: 'Gospel Presenter',
    headline: 'Gudstjänsten på storbild.',
    line: 'Planera och visa, från datorn eller mobilen. Gratis för kyrkor.',
    summary:
      'Ett program för kyrkor som planerar gudstjänsten och visar sångtexter, bibelord och bildspel på storbilden. Det är gratis och öppen källkod.',
    about: [
      'Gospel Presenter är till för små kyrkor. Jag har försökt hålla det enkelt och bara ta med det som behövs en vanlig söndag. Det började som ett program för att visa sångtexter. Nu planerar man också gudstjänsten i det: vem som gör vad och i vilken ordning. Programmet man planerar är det som visas, så inget görs två gånger.',
      'En presentation kan blanda sånger, bibeltexter, bilder, video och bildspel från PowerPoint eller PDF. Den visas på en eller flera skärmar, och datorer och mobiler ser samma sak. Allt fungerar i webbläsaren. Det finns också en skrivbordsapp för Mac, Windows och Linux.',
      'Första versionen var skriven i C# och Blazor. Sedan skrevs appen om från grunden i TypeScript, så att allt sparas på den egna enheten först och synkas sedan. Den är i beta. Det finns en demo som man kan prova utan konto.',
    ],
    cool: [
      { icon: 'CalendarDays', title: 'Schemat från Excel', text: 'Importera kyrkans kalkylark, så blir varje rad en händelse och varje kolumn en uppgift. En ruta får vara så osäker som "Per??". Appen varnar om två händelser vill ha samma rum.' },
      { icon: 'MonitorSmartphone', title: 'Mobilen som fjärrkontroll', text: 'Styr presentationen från mobilen, och anslut en tv eller projektor med en kod på sex siffror. Mobilen säger alltid exakt vart man ska, till exempel "sång 2, del 3", aldrig bara "nästa".' },
      { icon: 'Smartphone', title: 'Sångtexten i mobilen', text: 'Församlingen kan skanna en QR-kod och följa texten i sina egna mobiler, utan konto. Musikerna kan göra likadant.' },
      { icon: 'WifiOff', title: 'Klarar att nätet dör', text: 'Spara presentationen i förväg, så visar datorn allt på sina skärmar även om nätet går ner. Ändringarna synkas när det är tillbaka.' },
      { icon: 'BookOpen', title: 'Bibeln på ett ögonblick', text: 'Skriv "Joh 3:16" eller bläddra, så kommer verserna upp. Kyrkan lägger själv in de översättningar den har rätt att använda.' },
      { icon: 'Printer', title: 'Klart att skriva ut', text: 'Samma program blir ett körschema för dem som leder och ett programblad för församlingen, på A5.' },
      { icon: 'ClipboardCheck', title: 'CCLI-rapporten fyller sig själv', text: 'Slår kyrkan på det, sparas varje sång med CCLI-nummer som visas i minst tio sekunder. Det fungerar även utan nät, och samma sång räknas bara en gång per dag och presentation.' },
      { icon: 'FileInput', title: 'Läser andras filer', text: 'Sånger från ProPresenter 7 läses direkt ur deras filer. En PDF blir ett bildspel, och skrivbordsappen läser PowerPoint, där varje klick blir en bild.' },
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'SQLite', 'Hono', 'Electron', 'Rust', 'Cloudflare'],
    live: { href: 'https://www.gospelpresenter.com/sv/', label: 'Till gospelpresenter.com' },
    code: 'https://github.com/larsabrasha/GospelPresenter',
    accent: '#0284c7',
    accentDark: '#56b8ec',
    soft: '#e0f0fa',
    softDark: '#132634',
    shots: [
      { src: '/bilder/gospelpresenter/presentation-live.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Presentationen visas live' },
      { src: '/bilder/gospelpresenter/event.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Planera gudstjänsten: vem som gör vad' },
      { src: '/bilder/gospelpresenter/presentation.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Sånger, bibelord och predikans bildspel i ordning' },
      { src: '/bilder/gospelpresenter/add-song.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Sök i kyrkans sånger och välj arrangemang' },
      { src: '/bilder/gospelpresenter/print.webp', width: 2880, height: 1800, frame: 'browser', caption: 'Skriv ut ett körschema eller programblad' },
      { src: '/bilder/gospelpresenter/mobil.webp', width: 780, height: 1688, frame: 'phone', caption: 'Mobilen styr presentationen' },
    ],
  },
  {
    id: 'kropp',
    name: 'Kropp',
    headline: 'Träningsloggen som klarar sig utan nät.',
    line: 'Logga passen i gymmet, även utan täckning.',
    summary:
      'Här loggar jag mina gympass. Appen ligger på hemskärmen i telefonen och fungerar utan nät.',
    about: [
      'Tidigare loggade jag träningen i ett Numbers-dokument, vilket var klumpigt att fylla i mellan seten. Kropp är en webbapp som jag har lagt på hemskärmen, och den ska kännas som en vanlig iPhone-app.',
      'Allt sparas först i telefonen och synkas med min server när det finns nät, så täckningen i gymmet spelar ingen roll. Jag planerar nästa pass från en mall, bockar av seten och kan se hur vikterna har utvecklats.',
      'Första versionen var skriven i Blazor och .NET. Sedan skrev jag om den i React och TypeScript. Datamodellen är densamma, så de gamla passen följde med.',
    ],
    cool: [
      { icon: 'PartyPopper', title: 'Bara beröm', text: 'Appen räknar det man har gjort, aldrig det man har missat. Inga streaks bryts. Den firar första passet, jämna tal och veckans mål, och välkomnar den som kommer tillbaka efter ett uppehåll.' },
      { icon: 'WifiOff', title: 'Nätet är valfritt', text: 'Allt sparas först i telefonen och skickas när det finns nät. Ett helt pass skickas på en gång, så det blir aldrig halvsparat.' },
      { icon: 'Smartphone', title: 'Känns som iOS', text: 'Knapparna ser ut som glas, och sidorna glider in och ut som i en iPhone-app. Man drar ner ark för att stänga dem och sveper bort rader. Inget UI-bibliotek används.' },
      { icon: 'ChartLine', title: 'Grafer som i Hälsa', text: 'Graferna fungerar som i Apples Hälsa-app. Dra fingret över grafen, så syns värdet stort ovanför.' },
      { icon: 'Dumbbell', title: '302 övningar med bild', text: 'Varje övning kan ha en teckning, utvald för att synas bra även i liten storlek. Ett pass hämtar sina bilder i förväg, så de finns i gymmet utan nät.' },
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'IndexedDB', 'Hono', 'PostgreSQL', 'PWA'],
    code: 'https://github.com/larsabrasha/Kropp',
    accent: '#0d7a5f',
    accentDark: '#5fd0ac',
    soft: '#dff1ea',
    softDark: '#13291f',
    shots: [
      { src: '/bilder/kropp/01-traning.webp', width: 780, height: 1688, frame: 'phone', caption: 'Dagens pass och veckan i överblick' },
      { src: '/bilder/kropp/02-pagaende-pass.webp', width: 780, height: 1688, frame: 'phone', caption: 'Ett pågående pass med set och vikter' },
      { src: '/bilder/kropp/03-kalender.webp', width: 780, height: 1688, frame: 'phone', caption: 'Kalendern med alla pass' },
      { src: '/bilder/kropp/05-ovningsstatistik.webp', width: 780, height: 1688, frame: 'phone', caption: 'Benpress: vikten stiger över ett halvår' },
      { src: '/bilder/kropp/06-bibliotek.webp', width: 780, height: 1688, frame: 'phone', caption: 'De mest gjorda övningarna' },
    ],
  },
]

export interface Extra {
  name: string
  /** A lucide icon, see src/pages.tsx. */
  icon: 'weight' | 'calculator' | 'disc' | 'thermometer'
  text: string
  href?: string
}

/** Smaller things, listed at the bottom of the start page. */
export const extras: Extra[] = [
  {
    name: 'Smartvåg av en Wii-bräda',
    icon: 'weight',
    text: 'En Raspberry Pi läser de fyra lastcellerna i en Wii Balance Board, väntar tills man står still och skickar vikten till Home Assistant.',
    href: 'https://github.com/larsabrasha/body-stats',
  },
  {
    name: 'FAST9 för TI-84',
    icon: 'calculator',
    text: 'Ett spel i Z80-assembler för grafräknaren: skriv 1+2+3+4+5+6+7+8+9 så fort du kan. Topplistan överlever till och med att batterierna tas ur.',
    href: 'https://github.com/larsabrasha/fast9',
  },
  {
    name: 'Musik med RFID-kort',
    icon: 'disc',
    text: 'Lägg ett kort med ett skivomslag på läsaren, så börjar skivan spela. Korten skrivs ut från en PDF med omslagen, och en skärm visar vad som spelas.',
    href: 'https://github.com/larsabrasha/volumio-controller',
  },
  {
    name: 'Sensorer i huset',
    icon: 'thermometer',
    text: 'Små ESP32-enheter i garaget, verkstaden, källaren och andra rum, med temperatur, luftfuktighet och små skärmar, alla kopplade till Home Assistant.',
    href: 'https://github.com/larsabrasha/esphome',
  },
]
