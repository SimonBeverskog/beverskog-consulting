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
