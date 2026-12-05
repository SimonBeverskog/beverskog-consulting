/** Fristående artiklar byggda på tjänsternas fördjupningar — ren data, delas med prerender-pluginet. */
import { serviceGuides } from "./serviceGuides";

export interface Article {
  slug: string;
  title: string;
  description: string;
  paragraphs: string[];
  serviceSlug: string;
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/å|ä/g, "a").replace(/ö/g, "o").replace(/é/g, "e")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Fristående artiklar riktade mot vanliga sökningar från uppdragsgivare (sökdata: Semrush, Sverige). */
const keywordArticles: Article[] = [
  {
    slug: "vad-ar-en-nyckelbiotop",
    title: "Vad är en nyckelbiotop? Så bedöms skog med höga naturvärden",
    description: "Vad är en nyckelbiotop och hur bedöms den? Läs om naturvärden, fältinventering och underlag inför avverkning, virkeshandel och certifiering.",
    serviceSlug: "nyckelbiotoper",
    paragraphs: [
      "En nyckelbiotop är ett skogsområde med mycket höga naturvärden som har stor betydelse för skogens växter och djur. I miljön kan det finnas hotade eller sällsynta arter som är beroende av just sådana förhållanden. För markägare och skogsföretag är kunskap om nyckelbiotoper därför viktig inför avverkning, virkeshandel och långsiktig skogsplanering.",
      "Bedömningen handlar inte om att hitta ett enskilt gammalt träd eller en viss art. Enligt Skogsstyrelsens metodik görs en samlad bedömning av bland annat skogens struktur, historik och fysiska miljö samt förekomsten av naturvårdsarter. Gamla träd, död ved, fuktiga partier och särskilda terrängformer kan vara viktiga delar, men helheten avgör hur området ska klassificeras.",
      "Inför en planerad åtgärd är det bra att börja med befintliga kartor, tidigare naturvärdesbedömningar och artuppgifter. Därefter kan en fältbedömning behövas för att kontrollera förhållandena och avgränsa området. Resultatet bör redovisas med karta och tydliga motiveringar. Även en miljö som inte uppfyller kriterierna för nyckelbiotop kan ha naturvärden som behöver beaktas i planeringen.",
      "Skicka beståndskarta, uppgifter om planerad åtgärd och eventuella äldre bedömningar när du ber om hjälp. Ange också om underlaget ska användas i ordinär skogsplanering, en virkesaffär eller arbete med FSC och PEFC. Då kan naturvärdesbedömningen avgränsas efter den fråga du behöver få besvarad.",
    ],
  },
  {
    slug: "inventering-tretaig-hackspett",
    title: "Inventering av tretåig hackspett inför avverkning",
    description: "Så planeras inventering av tretåig hackspett inför avverkning. Läs om livsmiljöer, fältarbete och underlag för artskydd och hänsyn.",
    serviceSlug: "fagelinventeringar",
    paragraphs: [
      "Tretåig hackspett är en fridlyst skogsfågel som kan bli aktuell vid planering av avverkning och andra skogsbruksåtgärder. En riktad inventering ger kunskap om artens förekomst och om vilka delar av skogen som utgör viktiga livsmiljöer. Det är en bättre grund för planering än att enbart utgå från att arten någon gång har observerats i närheten.",
      "Arbetet kan börja med en genomgång av tidigare observationer, skogsbeskrivningar och kartor. I fält dokumenteras relevanta observationer och miljöförhållanden. Döda och döende barrträd kan vara betydelsefulla eftersom de kan erbjuda föda. Skogsstyrelsen har också vägledning för hur livsmiljövärdet för arten kan bedömas i avverkningsmogen, barrdominerad skog.",
      "En användbar rapport beskriver metod, besök, observationer och eventuella begränsningar. Kartor kan koppla resultatet till det planerade åtgärdsområdet och visa vilka miljöer som behöver uppmärksammas. Inventeringen är ett kunskapsunderlag, inte ett automatiskt besked om avverkning. Artskydd och nödvändig hänsyn bedöms utifrån både artförekomsten, livsmiljön och den aktuella åtgärdens utformning.",
      "Hör av dig innan åtgärdsplanen och tidplanen är låsta. Skicka karta, beståndsuppgifter, tidigare fågelobservationer och en beskrivning av vad som planeras. Då kan inventeringens omfattning och lämplig arbetsperiod diskuteras utifrån projektets behov.",
    ],
  },
  {
    slug: "tjaderinventering-och-spelplatser",
    title: "Tjäderinventering och spelplatser – underlag inför skogsbruksåtgärder",
    description: "Tjäderinventering kartlägger tjäder och spelplatser inför skogsbruk. Så planeras fältarbetet och används resultatet för hänsyn.",
    serviceSlug: "fagelinventeringar",
    paragraphs: [
      "En tjäderinventering används för att kartlägga förekomst av tjäder och lokalisera spelplatser som kan behöva beaktas i skogsplaneringen. När en avverkning eller annan åtgärd planeras är det värdefullt att få kunskapen tidigt. Då finns bättre möjligheter att jämföra utformningar och diskutera hänsyn innan arbetet ska börja.",
      "En riktad tjäderinventering skiljer sig från en bred häckfågelinventering. Upplägget anpassas till artens aktivitet, landskapet och frågeställningen, med besök under lämplig period och förhållanden. Kända spelplatser och tidigare observationer är viktiga utgångspunkter, men äldre uppgifter kan behöva kontrolleras i fält innan de används i en aktuell planeringsprocess.",
      "Resultatet bör beskriva var observationerna gjorts, hur inventeringen genomförts och vilka osäkerheter som finns. För uppdragsgivaren är det också viktigt att förstå hur spelplatser och omgivande livsmiljöer förhåller sig till den planerade åtgärden. Underlaget kan sedan användas i en artskyddsbedömning och i arbetet med konkreta hänsynsförslag, utan att konsulten förutsätter myndighetens beslut.",
      "Beskriv området och åtgärden när du beställer, och bifoga karta, äldre inventeringar och kända spelplatser. Ange när resultatet behövs så att fältarbetet kan planeras i god tid och i rätt säsong.",
    ],
  },
  {
    slug: "miljokonsekvensbeskrivning-naturmiljo",
    title: "Miljökonsekvensbeskrivning (MKB) – naturmiljöunderlag för ditt projekt",
    description: "Vad är en miljökonsekvensbeskrivning och vilka naturvärden behöver utredas? Läs om NVI, artskydd och ekologiskt underlag till MKB.",
    serviceSlug: "mkb-exploateringsunderlag",
    paragraphs: [
      "En miljökonsekvensbeskrivning, MKB, används för att identifiera, beskriva och bedöma vilken miljöpåverkan en plan, verksamhet eller åtgärd kan få. Kraven beror på vilken process projektet ingår i, och omfattningen ska vara anpassad till det som ska bedömas. För projekt i skog och naturmiljö är kunskap om arter, livsmiljöer och ekologiska samband ofta en central del.",
      "Det ekologiska underlaget kan bestå av naturvärdesinventering, fågelinventering, artinventering och artskyddsutredning. En NVI beskriver naturvärdena i ett område men är inte i sig en komplett MKB. På samma sätt är en artlista inte tillräcklig för att förstå konsekvenserna av ett projekt. Uppgifterna behöver kopplas till projektets utformning, arbetsytor och möjliga alternativ.",
      "Tidiga kartor och projektbeskrivningar gör det lättare att avgränsa vilka utredningar som behövs. Om alternativa sträckningar eller placeringar fortfarande är öppna kan inventeringsresultaten användas i jämförelsen mellan dem. Planera också för att fältinventeringar är beroende av säsong och att projektändringar kan innebära att nya områden behöver undersökas.",
      "Beverskog Consulting kan ta fram och samordna de ekologiska delarna av underlaget. Skicka aktuell projektkarta, tidplan, tidigare rapporter och eventuella frågor från samråd eller myndigheter. Beskriv vilket beslut materialet ska stödja, så kan uppdraget avgränsas tydligt i samarbete med övriga projektörer och sakkunniga.",
    ],
  },
  {
    slug: "planera-naturvardsbranning",
    title: "Planera naturvårdsbränning – från mål till genomförande",
    description: "Så planeras naturvårdsbränning med tydliga naturvårdsmål, kartor och säkerhet. Läs vad du bör ta fram innan åtgärden genomförs.",
    serviceSlug: "hansynsforslag",
    paragraphs: [
      "Naturvårdsbränning är en kontrollerad skötselåtgärd som används för att bevara eller utveckla naturvärden. Den skiljer sig därför från att bränna för att bli av med material. Innan en bränning planeras behöver målet vara tydligt: vilka miljöer eller ekologiska processer ska gynnas, och hur ska resultatet följas upp?",
      "Underlaget bör beskriva områdets nuvarande skick, kända naturvärden och tidigare skötsel. En karta kan visa åtgärdsytan, viktiga livsmiljöer och delar som behöver undantas. Utifrån målen kan ett åtgärdsförslag beskriva den ekologiska avgränsningen och vad som bör dokumenteras före och efter bränningen. Rätt upplägg beror alltid på platsens förutsättningar.",
      "Säkerhet, tillstånd eller anmälan och praktiskt genomförande behöver hanteras tillsammans med berörd kommun, räddningstjänst och ansvariga utförare. Aktuella lokala regler och eventuellt eldningsförbud måste kontrolleras. Väder, bränsle, bevakning och resurser för släckning är avgörande delar av planeringen. Ett ekologiskt åtgärdsunderlag ersätter inte den brandsäkra planen eller ansvariga utförares bedömningar.",
      "Skicka karta, bilder, skötselhistorik och en beskrivning av vad du vill uppnå när du ber om hjälp med planeringen. Ange också om området ingår i en skötselplan eller om myndigheter och finansiärer ställer särskilda krav. Då kan naturvårdsdelen av underlaget anpassas till projektet och samordnas med de praktiska förberedelserna.",
    ],
  },
  {
    slug: "artskyddsforordningen-skogsbruk-och-exploatering",
    title: "Artskyddsförordningen – vad betyder den för skogsbruk och exploatering?",
    description: "Så påverkar artskyddsförordningen planering av avverkning, byggnation och infrastruktur, och vilket underlag som hjälper dig att hantera artskyddet tidigt.",
    serviceSlug: "artinventeringar",
    paragraphs: [
      "Artskyddsförordningen innehåller bestämmelser som skyddar vissa vilda djur- och växtarter, bland annat alla vilda fåglar och de arter som pekas ut i EU:s art- och habitatdirektiv. För den som planerar en avverkning, en exploatering eller en ny ledningsdragning är förordningen därför en fråga som behöver hanteras redan i planeringen.",
      "Förbuden i förordningen gäller oavsett om en åtgärd kräver tillstånd eller inte. Det innebär att även en skogsbruksåtgärd kan behöva anpassas om den riskerar att påverka skyddade arter eller deras livsmiljöer. Hur långt anpassningarna behöver gå avgörs från fall till fall, och ytterst är det ansvarig myndighet som prövar frågan.",
      "Ett bra underlag beskriver vilka arter som finns i området, hur den planerade åtgärden kan påverka dem och vilka hänsyn som är möjliga. Ofta behövs en kombination av befintliga uppgifter och riktade inventeringar i fält. Ju tidigare underlaget tas fram, desto större utrymme finns att anpassa utformning och tidplan.",
      "Beskriv åtgärden, området och tidplanen när du hör av dig, och bifoga gärna kartor och tidigare rapporter. Då kan behovet av artinventering och artskyddsutredning avgränsas till det som faktiskt behövs i ditt projekt.",
    ],
  },
  {
    slug: "fageldirektivet-och-faglar-i-skogen",
    title: "Fågeldirektivet och fåglar i skogen – så tar du hänsyn i planeringen",
    description: "Fågeldirektivet skyddar alla vilda fåglar. Läs hur fågelinventering och hänsyn kan användas inför skogsbruk och exploatering.",
    serviceSlug: "fagelinventeringar",
    paragraphs: [
      "EU:s fågeldirektiv omfattar alla naturligt förekommande vilda fåglar och är genomfört i svensk rätt främst genom artskyddsförordningen. Vissa arter, som tjäder och tretåig hackspett, är särskilt utpekade i direktivet och brukar uppmärksammas vid planering i skogslandskapet.",
      "Frågan för en uppdragsgivare är ofta hur en planerad åtgärd kan påverka fåglarna i området. Svaret beror på vilka arter som finns, var de häckar eller spelar och hur åtgärden är utformad. En fågelinventering under rätt del av säsongen ger kunskap som går att använda i den bedömningen.",
      "Resultatet kan omsättas i konkret hänsyn, till exempel att spara miljöer runt spelplatser, anpassa tidpunkten för arbeten eller lämna träd och död ved som är viktiga för hackspettar. Inventeringen i sig är inte ett besked om vad som är tillåtet, men den ger en saklig grund för dialog med myndigheter och andra berörda.",
      "Hör av dig i god tid före fältsäsongen och berätta vilka arter som är aktuella och vilken åtgärd som planeras.",
    ],
  },
  {
    slug: "nvi-enligt-svensk-standard",
    title: "NVI enligt svensk standard – så går en naturvärdesinventering till",
    description: "Vad är en NVI enligt SS 199000, vilka detaljeringsnivåer finns och vad behöver du som beställare ta ställning till?",
    serviceSlug: "naturvardesinventering",
    paragraphs: [
      "NVI står för naturvärdesinventering. I Sverige görs den ofta enligt standarden SS 199000, som beskriver hur naturvärden identifieras, avgränsas och bedöms. Standarden gör det lättare att jämföra resultat mellan olika områden och att förstå vad en rapport faktiskt omfattar.",
      "Inventeringen börjar normalt med en förstudie där befintliga uppgifter samlas in, följd av fältinventering. Områden med naturvärden avgränsas och tilldelas en naturvärdesklass utifrån betydelsen för biologisk mångfald. Beställaren väljer detaljeringsnivå och eventuella tillägg, till exempel fördjupade artinventeringar.",
      "Som beställare är det viktigt att utgå från syftet: ska underlaget användas i en detaljplan, en tillståndsprocess eller för planering i skogen? Syftet styr vilken detaljeringsnivå och vilka tillägg som är rimliga, och vilken tid på året fältarbetet bör göras.",
      "Skicka en karta över området, uppgifter om planerad markanvändning och önskad tidplan så kan omfattningen diskuteras.",
    ],
  },
  {
    slug: "fridlysta-arter-vid-avverkning-och-byggnation",
    title: "Fridlysta arter vid avverkning och byggnation – vad behöver du tänka på?",
    description: "Fridlysning påverkar fler projekt än många tror. Så hanterar du fridlysta arter i planeringen av avverkning och byggprojekt.",
    serviceSlug: "artinventeringar",
    paragraphs: [
      "Fridlysning innebär att en art skyddas genom artskyddsförordningen. Många förknippar fridlysning med att man inte får plocka vissa blommor, men skyddet kan också omfatta livsmiljöer, fortplantningsområden och viloplatser för djur. Därför kan fridlysta arter bli en fråga vid både avverkning och byggnation.",
      "Om en fridlyst art finns i ett område som berörs av en åtgärd behöver påverkan bedömas. I vissa fall räcker det med anpassningar i planeringen, i andra fall kan en dispens behöva prövas av länsstyrelsen. Det är myndigheten som fattar beslutet, men ett genomarbetat underlag gör processen tydligare.",
      "Det första steget är att ta reda på vilka arter som kan finnas i området. Uppgifter från artdatabaser är en bra start, men de är sällan heltäckande och behöver ofta kompletteras med inventering i fält.",
      "Berätta var och när åtgärden ska genomföras, så kan behovet av inventering och utredning bedömas.",
    ],
  },
  {
    slug: "naturvardskonsult-anlita-ratt",
    title: "Anlita naturvårdskonsult – så får du rätt underlag från början",
    description: "Tips för dig som ska anlita en naturvårdskonsult för inventering, artskyddsutredning eller skoglig rådgivning.",
    serviceSlug: "strategisk-radgivning",
    paragraphs: [
      "En naturvårdskonsult tar fram underlag om naturvärden och skyddade arter och omsätter dem i råd för planering. Det kan handla om naturvärdesinventering, fågelinventering, artskyddsutredning, bedömning av nyckelbiotoper eller hänsyn inför certifiering enligt FSC och PEFC.",
      "Det viktigaste för ett bra uppdrag är en tydlig frågeställning. Beskriv vad som ska göras, var, när och vilket beslut underlaget ska stödja. Då kan konsulten föreslå rätt metod och omfattning, i stället för att leverera mer eller mindre än du behöver.",
      "Tänk också på tidplanen. Många inventeringar är beroende av säsong, och fåglar, kärlväxter och insekter inventeras bäst vid olika tidpunkter. En tidig kontakt gör det lättare att hinna med fältarbetet innan projektet ska vidare.",
      "Fråga gärna efter exempel på tidigare uppdrag och hur resultatet redovisas, till exempel med kartor och konkreta rekommendationer.",
    ],
  },
  {
    slug: "naturvardesinventering-forstudie-eller-faltinventering",
    title: "Naturvärdesinventering – räcker en förstudie eller behövs fältinventering?",
    description: "Skillnaden mellan förstudie och fältinventering vid NVI. Så väljer du underlag för naturvård, markplanering och exploatering.",
    serviceSlug: "naturvardesinventering",
    paragraphs: [
      "En förstudie sammanställer befintlig information om ett områdes naturvärden. Det kan vara tidigare inventeringar, kartor, flygbilder och artuppgifter. En fältinventering undersöker förhållandena på plats. Delarna kompletterar varandra: förstudien hjälper till att identifiera frågor och möjliga värdefulla miljöer, medan fältarbetet ger ett aktuellt underlag om det område som berörs.",
      "Räcker det att undersöka kartor? Det beror på vad underlaget ska användas till. I en tidig jämförelse mellan alternativa platser eller sträckningar kan en förstudie vara ett användbart första steg. Den har samtidigt begränsningar. Om en miljö saknar tidigare uppgifter betyder det inte att den saknar naturvärden. Kartmaterial kan inte heller ensamt beskriva alla arter och strukturer som behöver bedömas på plats.",
      "Inför en naturvärdesinventering, NVI, behöver beställaren och konsulten därför komma överens om syfte, områdesgräns och omfattning. Om underlaget ska användas i en detaljplan eller tillståndsprocess bör eventuella krav från kommunen eller annan berörd myndighet tas med. En NVI ersätter inte automatiskt riktade artinventeringar eller en artskyddsutredning. Sådana kompletteringar behöver bedömas utifrån projektets påverkan och vilka kunskapsluckor som finns.",
      "Skicka en karta, planerad markanvändning, tidigare rapporter och önskad leveranstid när du kontaktar Beverskog Consulting. Berätta om du befinner dig i en tidig planeringsfas eller behöver ett underlag inför ett bestämt beslut. Då kan vi diskutera vad befintliga uppgifter kan besvara, vad som behöver kontrolleras i fält och hur arbetet kan anpassas till projektets tidplan.",
    ],
  },
  {
    slug: "offert-naturvardesinventering-artinventering",
    title: "Offert på naturvärdesinventering och artinventering – vad behöver du skicka?",
    description: "Förbered en offertförfrågan på NVI, fågelinventering eller artinventering. Läs vilka kartor, projektuppgifter och leveranskrav som behövs.",
    serviceSlug: "naturvardesinventering",
    paragraphs: [
      "När du begär offert på en naturvärdesinventering eller artinventering är en tydlig projektbeskrivning viktigare än att själv välja alla metoder. Beskriv vilken åtgärd som planeras och vilket beslut inventeringen ska stödja. Det kan exempelvis gälla skogsbruk, en detaljplan eller en kraftledning. Då kan konsulten avgränsa arbetet efter den fråga som faktiskt behöver besvaras.",
      "Vilka uppgifter behövs? Börja med en karta som visar områdesgränsen, platsens läge och ungefärlig areal. Bifoga befintliga naturvärdesbedömningar, artobservationer och tidigare rapporter om du har dem. Beskriv också arbetsytor och alternativa sträckningar som kan bli aktuella. Om myndigheter eller andra projektörer har efterfrågat ett särskilt underlag är deras frågeställningar värdefulla att ta med.",
      "Vad påverkar omfattningen och priset? Områdets storlek och miljöer, inventeringens syfte, behovet av riktade artinventeringar och önskad redovisning påverkar arbetsinsatsen. En bred NVI och en riktad fågelinventering besvarar inte samma frågor och kan kräva olika fältbesök. Ange därför när resultatet behövs, utan att förutsätta att alla inventeringar kan utföras under samma period. Ett pris behöver grundas på det aktuella uppdraget, inte enbart på antalet hektar.",
      "Kom överens om vad leveransen ska innehålla: rapport, kartor, geografiska data och eventuella hänsynsförslag. Ange vilka delar som redan finns och vilka som ska beställas. Beverskog Consulting hjälper dig att avgränsa behovet av naturvärdesinventering, fågelinventering och artskyddsunderlag. Skicka det material du har och beskriv vad som fortfarande är oklart, så kan förfrågan bli tydlig utan att du först behöver ta fram en fullständig inventeringsplan.",
    ],
  },
  {
    slug: "artskyddsutredning-rapport-beslutsunderlag",
    title: "Artskyddsutredning – vad bör rapporten ge svar på?",
    description: "Så används en artskyddsutredning som beslutsunderlag. Läs om artuppgifter, påverkan, hänsyn och begränsningar inför skogsbruk och exploatering.",
    serviceSlug: "artinventeringar",
    paragraphs: [
      "En artskyddsutredning behöver koppla kunskapen om skyddade arter till den åtgärd som planeras. För en uppdragsgivare är den centrala frågan inte bara vilka arter som har observerats, utan hur projektet kan påverka dem och vilka anpassningar som behöver övervägas. En användbar rapport gör den kopplingen tydlig och skiljer mellan dokumenterade uppgifter, bedömningar och sådant som fortfarande behöver undersökas.",
      "Vilket underlag bör beskrivas? Rapporten bör redovisa var artuppgifterna kommer från, hur aktuella de är och hur eventuella fältinventeringar har genomförts. Områdesgränser, besök och metodbegränsningar behöver framgå så att resultatet kan förstås i sitt sammanhang. En inventering där en art inte observerats är inte automatiskt ett bevis för att arten saknas. Underlagets tillräcklighet behöver bedömas utifrån den aktuella frågeställningen.",
      "Hur används resultatet i planeringen? Artförekomster och berörda livsmiljöer behöver relateras till exempelvis avverkningsytor, byggytor eller en ledningssträckning. Möjliga hänsyn kan handla om att ändra utformning, bevara viktiga miljöer eller anpassa tidpunkten för arbeten. Förslagen behöver vara tydligt kopplade till platsens förutsättningar. Om projektet ändras kan bedömningen behöva uppdateras, även om det redan finns en rapport.",
      "Garanterar rapporten att åtgärden kan genomföras? Nej. En artskyddsutredning är ett beslutsunderlag och ersätter inte myndighetens prövning av eventuella dispenser eller tillstånd. Inför en förfrågan till Beverskog Consulting kan du skicka aktuell projektkarta, tidigare artinventeringar, tidplan och frågor från berörda myndigheter. Då kan vi diskutera vad rapporten behöver besvara och om ytterligare inventering eller konkreta hänsynsförslag behövs.",
    ],
  },
];

const guideArticles: Article[] = Object.entries(serviceGuides).flatMap(([serviceSlug, g]) =>
  g.articles.map((a) => ({
    slug: slugify(a.title.split("–")[0]).slice(0, 70).replace(/-$/, ""),
    title: a.title,
    description: a.paragraphs[0].length > 155 ? a.paragraphs[0].slice(0, 152).replace(/\s+\S*$/, "") + "…" : a.paragraphs[0],
    paragraphs: a.paragraphs,
    serviceSlug,
  })),
);

export const articles: Article[] = [...keywordArticles, ...guideArticles];

/** Gemensamt artikelurval för den synliga naturvårdssidan och dess statiska HTML. */
export const naturvardArticleSlugs = [
  "naturvardesinventering-forstudie-eller-faltinventering",
  "offert-naturvardesinventering-artinventering",
  "artskyddsutredning-rapport-beslutsunderlag",
  ...keywordArticles.slice(0, 8).map((article) => article.slug),
];

export const naturvardArticles = naturvardArticleSlugs.flatMap((slug) => {
  const article = articles.find((item) => item.slug === slug);
  return article ? [article] : [];
});
