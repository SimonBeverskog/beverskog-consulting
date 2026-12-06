export interface ServiceExtra {
  /** Gemensam huvudrubrik för den synliga och förrenderade tjänstesidan */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  /** Kort, säljande ingress högst upp på tjänstesidan */
  intro: string;
  /** Kundnytta – konkreta effekter av uppdraget */
  benefits: string[];
  faq: { question: string; answer: string }[];
  /** Slugs till relaterade tjänster för intern länkning */
  related: string[];
}

export const serviceExtras: Record<string, ServiceExtra> = {
  naturvardesinventering: {
    heading: 'Naturvärdesinventering (NVI) för skogsbruk och exploatering',
    metaTitle: 'Naturvärdesinventering (NVI) | Beverskog Consulting',
    metaDescription:
      'Naturvärdesinventering (NVI) för skogsbruk, detaljplan och exploatering. Beverskog Consulting kartlägger naturvärden och ger underlag för naturhänsyn. Begär offert.',
    intro:
      'Behöver du en naturvärdesinventering inför exploatering, detaljplan eller en skogsbruksåtgärd? Beverskog Consulting kartlägger naturvärden och livsmiljöer som är viktiga för biologisk mångfald. En NVI ger en överblick över områdets naturvärden och stöd för att planera naturhänsyn. Inventeringens omfattning anpassas efter projektets syfte. Riktade fågel- eller artinventeringar kan behövas som komplement när särskilda artskyddsfrågor ska utredas. Skicka en områdeskarta och beskriv planerade åtgärder så diskuterar vi lämpligt upplägg.',
    benefits: [
      'Minskade risker – naturvärden och skyddade arter identifieras innan åtgärder planeras',
      'Säkrare beslutsunderlag för avverkningsanmälan, samråd och miljöprövning',
      'Effektivare tillståndsprocesser tack vare rapporter som håller för myndighetsgranskning',
      'Efterlevnad av miljöbalken, skogsvårdslagen samt certifiering enligt FSC och PEFC',
      'Hållbara lösningar där produktionsmål och biologisk mångfald vägs samman',
    ],
    faq: [
      {
        question: 'Vad kostar en naturvärdesinventering?',
        answer:
          'Priset styrs av områdets storlek, terräng, ambitionsnivå och hur detaljerad rapporten ska vara. Beskriv ditt projekt så återkommer jag med en offert och en tydlig tidplan.',
      },
      {
        question: 'När på året bör en NVI genomföras?',
        answer:
          'Fältsäsongen sträcker sig normalt från vår till tidig höst, då kärlväxter, fåglar och andra artgrupper är möjliga att bedöma. Vissa strukturbedömningar och nyckelbiotopsbedömningar kan göras även utanför säsong.',
      },
      {
        question: 'Vad ingår i leveransen?',
        answer:
          'Du får en rapport med naturvärdesklassade objekt, kartor i GIS-format, artlistor samt konkreta hänsynsförslag som går att använda direkt i planeringen.',
      },
    ],
    related: ['nyckelbiotoper', 'artinventeringar', 'mkb-exploateringsunderlag'],
  },
  fagelinventeringar: {
    heading: 'Fågelinventering och riktade inventeringar av häckfåglar',
    metaTitle: 'Fågelinventering & häckfåglar | Beverskog Consulting',
    metaDescription:
      'Fågelinventering av häckfåglar, hackspettar och tjäder. Underlag för artskydd, skogsbruk och exploatering från Beverskog Consulting. Diskutera ditt projekt.',
    intro:
      'Fågelinventering ger kunskap om vilka fåglar som förekommer i ett område och hur de använder sina livsmiljöer. Beverskog Consulting utför häckfågelinventering och riktade inventeringar av exempelvis hackspettar, tjäder och rovfåglar. Underlaget kan användas vid artskyddsutredning, avverkningsplanering och miljökonsekvensbeskrivning (MKB). Metod, antal besök och tidpunkt behöver anpassas till de arter och frågor som berörs. Beskriv projektets läge, planerade åtgärder och tidplan tidigt så kan inventeringen planeras under en relevant säsong.',
    benefits: [
      'Minskade risker för stopp i projekt på grund av häckande skyddade fåglar',
      'Säkrare beslutsunderlag inför avverkning, exploatering och infrastrukturprojekt',
      'Effektivare tillståndsprocesser genom tidig kunskap om känsliga arter och perioder',
      'Efterlevnad av artskyddsförordningen och EU:s fågeldirektiv',
      'Hållbara lösningar med konkreta hänsynsförslag kring boplatser och livsmiljöer',
    ],
    faq: [
      {
        question: 'När genomförs en fågelinventering?',
        answer:
          'Häckfågelinventeringar genomförs under häckningssäsongen, normalt april–juli. Vissa arter som tjäder, uggla och hackspett inventeras tidigt på våren eller sent på vintern.',
      },
      {
        question: 'Vilka metoder används?',
        answer:
          'Punkt- och linjetaxering, revirkartering, riktade eftersök av enskilda arter samt akustisk övervakning – metoden anpassas efter syfte, art och områdets karaktär.',
      },
      {
        question: 'Behöver jag en fågelinventering inför avverkning?',
        answer:
          'Om området kan hysa skyddade arter är en inventering ofta nödvändig för att visa att artskyddsförordningen följs. Hör av dig så bedömer jag behovet i ditt fall.',
      },
    ],
    related: ['artinventeringar', 'naturvardesinventering', 'hansynsforslag'],
  },
  artinventeringar: {
    heading: 'Artinventering och artskyddsutredning inför skogsbruk och exploatering',
    metaTitle: 'Artskyddsutredning & artinventering | Beverskog Consulting',
    metaDescription:
      'Artinventering och artskyddsutredning inför skogsbruk och exploatering. Beverskog Consulting ger underlag om skyddade arter, livsmiljöer och naturhänsyn.',
    intro:
      'Artinventering och artskyddsutredning besvarar olika frågor i ett naturvårdsprojekt. Artinventeringen kartlägger utvalda arter och deras livsmiljöer, medan artskyddsutredningen bedömer hur planerade åtgärder kan påverka skyddade arter. Beverskog Consulting hjälper dig att ta fram underlag för skogsbruk, exploatering och samråd. Rödlistning är inte samma sak som juridiskt artskydd; bedömningen behöver utgå från berörda arter och tillämpliga bestämmelser. Befintliga rapporter, en områdeskarta och en beskrivning av åtgärden hjälper oss att avgränsa uppdraget.',
    benefits: [
      'Minskade risker för överträdelser av artskyddsförordningen',
      'Säkrare beslutsunderlag vid dispensansökan och samråd med länsstyrelsen',
      'Effektivare tillståndsprocesser genom tidig kartläggning av känsliga arter',
      'Efterlevnad av lagkrav samt certifieringskrav inom FSC och PEFC',
      'Hållbara lösningar med förslag på anpassningar och kompensationsåtgärder',
    ],
    faq: [
      {
        question: 'Vad är en artskyddsutredning?',
        answer:
          'En utredning som kartlägger skyddade arter i ett område och bedömer hur planerade åtgärder påverkar dem enligt artskyddsförordningen och art- och habitatdirektivet.',
      },
      {
        question: 'När krävs en artskyddsutredning?',
        answer:
          'Vid avverkning, exploatering eller infrastrukturprojekt där skyddade arter kan förekomma, och ofta som en del av en miljökonsekvensbeskrivning eller ett samråd.',
      },
      {
        question: 'Kan ni föreslå åtgärder om skyddade arter hittas?',
        answer:
          'Ja. Du får konkreta förslag på anpassad utformning, hänsynsåtgärder och vid behov kompensation, så att projektet kan drivas vidare på laglig och hållbar grund.',
      },
    ],
    related: ['fagelinventeringar', 'naturvardesinventering', 'mkb-exploateringsunderlag'],
  },
  nyckelbiotoper: {
    heading: 'Nyckelbiotoper och bedömning av naturvärden i skog',
    metaTitle: 'Nyckelbiotoper & naturvärden | Beverskog Consulting',
    metaDescription:
      'Bedömning av nyckelbiotoper och naturvärden i skog. Beverskog Consulting ger stöd för skoglig planering, naturhänsyn och frågor om FSC och PEFC. Begär offert.',
    intro:
      'En bedömning av nyckelbiotoper och naturvärden hjälper dig att förstå vilka skogsmiljöer som behöver särskild hänsyn. Beverskog Consulting bedömer skogliga naturvärden utifrån bland annat gamla träd, död ved, signalarter och områdets ekologiska förutsättningar. Underlaget kan användas i skoglig planering och frågor om virkeshandel och certifiering enligt FSC och PEFC. Bedömningen ersätter inte myndighetsbeslut. Skicka gärna en beståndskarta och tidigare inventeringsunderlag så diskuterar vi vilken fältbedömning som behövs.',
    benefits: [
      'Minskade risker för stoppade avverkningar och avbruten virkesaffär',
      'Säkrare beslutsunderlag inför skogliga åtgärder och fastighetsaffärer',
      'Effektivare processer vid certifieringsrevision och myndighetskontakt',
      'Efterlevnad av skogsvårdslagen och kraven inom FSC och PEFC',
      'Hållbara lösningar som bevarar de mest värdefulla skogsmiljöerna',
    ],
    faq: [
      {
        question: 'Vad är en nyckelbiotop?',
        answer:
          'Ett skogsområde med mycket höga naturvärden där rödlistade arter finns eller kan förväntas finnas. Bedömningen bygger på strukturer, historik och förekomst av signalarter.',
      },
      {
        question: 'Vad händer om mitt område bedöms som nyckelbiotop?',
        answer:
          'Avverkning blir i praktiken svår att genomföra inom certifierat skogsbruk. Du får en tydlig beskrivning av konsekvenserna och förslag på hur planeringen kan anpassas.',
      },
      {
        question: 'Är bedömningen oberoende?',
        answer:
          'Ja. Bedömningen görs sakligt utifrån vedertagna kriterier och dokumenteras så att den håller vid granskning av köpare, revisorer och myndigheter.',
      },
    ],
    related: ['naturvardesinventering', 'hansynsforslag', 'strategisk-radgivning'],
  },
  hansynsforslag: {
    heading: 'Naturhänsyn och åtgärdsförslag för hållbart skogsbruk',
    metaTitle: 'Naturhänsyn & åtgärdsförslag | Beverskog Consulting',
    metaDescription:
      'Naturhänsyn och åtgärdsförslag inför avverkning och gallring. Beverskog Consulting ger råd om naturvårdande skötsel, artskydd och biologisk mångfald i skog.',
    intro:
      'Hur kan en skogsbruksåtgärd anpassas till områdets naturvärden? Beverskog Consulting tar fram praktiska hänsyns- och åtgärdsförslag inför avverkning, gallring och annan skoglig planering. Naturhänsyn kan omfatta kantzoner, gamla träd, död ved och hänsyn till fåglars livsmiljöer. Naturvårdande skötsel kan också bidra till att utveckla biologisk mångfald. Förslagen utgår från områdets förutsättningar och kan kombineras med naturvärdesinventering eller artinventering. Beskriv dina mål och planerade åtgärder så hittar vi ett lämpligt underlag.',
    benefits: [
      'Minskade risker för överträdelser vid avverkning, gallring och markberedning',
      'Säkrare beslutsunderlag för planerare, entreprenörer och markägare',
      'Effektivare planering genom hänsyn som är tydligt beskriven och lätt att följa i fält',
      'Efterlevnad av skogsvårdslagen, miljöbalken samt FSC och PEFC',
      'Hållbara lösningar som utvecklar biologisk mångfald över tid',
    ],
    faq: [
      {
        question: 'Hur detaljerade är förslagen?',
        answer:
          'Du får hänsyn beskriven på objektsnivå med kartor – exempelvis kantzoner, evighetsträd, högstubbar och tidsbegränsningar under häckningssäsong.',
      },
      {
        question: 'Kan förslagen kombineras med en naturvärdesinventering?',
        answer:
          'Ja, det är vanligt. Inventeringen ger kunskapsunderlaget och hänsynsförslaget översätter det till konkreta åtgärder i den skogliga planeringen.',
      },
      {
        question: 'Fungerar förslagen vid certifieringsrevision?',
        answer:
          'Ja. Dokumentationen är utformad för att visa att hänsyn planerats och motiverats enligt kraven inom FSC och PEFC.',
      },
    ],
    related: ['naturvardesinventering', 'nyckelbiotoper', 'fagelinventeringar'],
  },
  'strategisk-radgivning': {
    heading: 'Skoglig rådgivning inom naturvård och artskydd',
    metaTitle: 'Skoglig rådgivning & naturvård | Beverskog Consulting',
    metaDescription:
      'Skoglig rådgivning inom naturvård, artskydd och biologisk mångfald. Beverskog Consulting ger stöd i naturhänsyn, planering och frågor om FSC och PEFC.',
    intro:
      'Skoglig rådgivning ger stöd när naturvård, artskydd och verksamhetens mål behöver vägas samman. Beverskog Consulting hjälper markägare, företag och organisationer att utveckla arbetssätt för naturhänsyn, biologisk mångfald och strategisk naturvårdsplanering. Uppdraget kan omfatta genomgång av befintliga underlag, prioritering av inventeringsbehov eller stöd i certifieringsfrågor inom FSC och PEFC. Rådgivningen anpassas till verksamhetens förutsättningar och kan ges som ett avgränsat uppdrag eller löpande stöd. Beskriv vilken fråga ni behöver komma vidare med.',
    benefits: [
      'Minskade risker genom proaktiv hantering av artskydd och naturvärden',
      'Säkrare beslutsunderlag för ledning, styrelse och operativ planering',
      'Effektivare processer med tydliga rutiner för naturhänsyn',
      'Efterlevnad av lagkrav och certifieringsstandarder inom FSC och PEFC',
      'Hållbara lösningar som stärker varumärket vid upphandlingar och revisioner',
    ],
    faq: [
      {
        question: 'Vilka anlitar dig för strategisk rådgivning?',
        answer:
          'Skogsbolag, markägare, energibolag, exploatörer, kommuner och konsultbolag som behöver kvalificerat stöd i naturvårds- och artskyddsfrågor.',
      },
      {
        question: 'Kan du stötta löpande under året?',
        answer:
          'Ja, rådgivningen kan ske som enskilda uppdrag eller som ett löpande stöd med avtalad omfattning under säsongen.',
      },
      {
        question: 'Hjälper du till inför certifiering?',
        answer:
          'Ja. Jag går igenom rutiner, underlag och hänsynsarbete inför revision enligt FSC och PEFC och pekar ut vad som behöver stärkas.',
      },
    ],
    related: ['utbildningar', 'nyckelbiotoper', 'mkb-exploateringsunderlag'],
  },
  utbildningar: {
    heading: 'Utbildningar i naturvård, artskydd och artkunskap',
    metaTitle: 'Utbildning i naturvård & artskydd | Beverskog Consulting',
    metaDescription:
      'Utbildningar och föreläsningar i naturvård, artskydd och artkunskap. Beverskog Consulting erbjuder teori och fältmoment för skogliga verksamheter. Begär offert.',
    intro:
      'Utbildning inom naturvård och artskydd stärker förmågan att känna igen naturvärden och planera praktisk naturhänsyn. Beverskog Consulting erbjuder föreläsningar och utbildningar om artkunskap, biologisk mångfald och skogliga naturvärden för planerare, entreprenörer, markägare och andra verksamheter. Teori kan kombineras med fältmoment där deltagarna diskuterar arter, livsmiljöer och hänsyn i konkreta skogsmiljöer. Innehåll och omfattning anpassas efter deltagarnas förkunskaper och mål. Beskriv målgrupp och önskade ämnen så tar vi fram ett förslag.',
    benefits: [
      'Minskade risker genom att fler i organisationen känner igen naturvärden i fält',
      'Säkrare beslutsunderlag när planerare och entreprenörer talar samma språk',
      'Effektivare arbete med färre omtag och missförstånd i hänsynsfrågor',
      'Efterlevnad av lagkrav och certifieringskrav genom höjd kompetens',
      'Hållbara lösningar som förankras i hela organisationen',
    ],
    faq: [
      {
        question: 'Vilka målgrupper passar utbildningarna?',
        answer:
          'Allt från skogsarbetare, planerare och virkesköpare till hållbarhetsansvariga, ledningsgrupper och styrelser.',
      },
      {
        question: 'Hur långa är utbildningarna?',
        answer:
          'Från korta föreläsningar på någon timme till flerdagars fältkurser – upplägget anpassas efter behov och förkunskaper.',
      },
      {
        question: 'Genomförs utbildningarna i fält?',
        answer:
          'Gärna. Fältmoment i egna skogar ger störst effekt, och kan kombineras med teori inomhus.',
      },
    ],
    related: ['strategisk-radgivning', 'artinventeringar', 'nyckelbiotoper'],
  },
  'mkb-exploateringsunderlag': {
    heading: 'Naturmiljöunderlag till MKB och exploateringsprojekt',
    metaTitle: 'MKB & naturmiljö vid exploatering | Beverskog Consulting',
    metaDescription:
      'Naturmiljöunderlag till MKB och exploatering. Beverskog Consulting samlar naturvärdesinventering, fågelinventering och artskydd i ett tydligt beslutsunderlag.',
    intro:
      'Naturmiljöunderlag till miljökonsekvensbeskrivning (MKB) hjälper dig att bedöma hur ett exploateringsprojekt kan påverka naturvärden och skyddade arter. Beverskog Consulting tar fram ekologiska underlag för exempelvis kraftledningar, vägar och andra infrastrukturprojekt. Naturvärdesinventering, fågelinventering och artskyddsutredning kan behöva samordnas för att besvara projektets frågor. Tidig avgränsning gör det lättare att planera inventeringssäsong och identifiera behov av kompletteringar inför samråd eller miljöprövning. Skicka lokalisering, åtgärdsbeskrivning och befintliga rapporter för en första diskussion.',
    benefits: [
      'Minskade risker för överklaganden och kostsamma omtag i projektet',
      'Säkrare beslutsunderlag tidigt i plan- och tillståndsprocessen',
      'Effektivare tillståndsprocesser med rapporter som håller vid miljöprövning',
      'Efterlevnad av miljöbalken, plan- och bygglagen samt EU-direktiv',
      'Hållbara lösningar med skydds- och kompensationsåtgärder som fungerar i praktiken',
    ],
    faq: [
      {
        question: 'Vilka projekt arbetar du med?',
        answer:
          'Kraftledningar, vindkraft, vägar, industri- och bostadsexploatering samt täkt- och torvverksamhet i skogs- och naturmiljöer.',
      },
      {
        question: 'När bör det ekologiska underlaget tas fram?',
        answer:
          'Så tidigt som möjligt. Kunskap om naturvärden och skyddade arter i ett tidigt skede styr lokalisering och utformning och sparar både tid och pengar.',
      },
      {
        question: 'Samverkar du med övriga projektörer?',
        answer:
          'Ja, jag arbetar löpande tillsammans med projektörer, planarkitekter och miljösamordnare och levererar underlag i det format projektet behöver.',
      },
    ],
    related: ['naturvardesinventering', 'artinventeringar', 'fagelinventeringar'],
  },
};
