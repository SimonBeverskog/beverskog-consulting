export interface ServiceGuide {
  articles: { title: string; paragraphs: string[] }[];
  faq: { question: string; answer: string }[];
}

/** Fördjupningar baserade på tjänstebeskrivningarna, utan löften om tillstånd eller resultat. */
export const serviceGuides: Record<string, ServiceGuide> = {
  naturvardesinventering: {
    articles: [
      {
        title: "Naturvärdesinventering inför exploatering – börja med rätt frågeställning",
        paragraphs: [
          "En naturvärdesinventering, NVI, kartlägger naturvärden som behöver vägas in när markanvändningen förändras. Inför en byggnation, kraftledning eller annan exploatering är det därför värdefullt att beskriva både inventeringsområdet och den planerade åtgärden. Då kan underlaget kopplas till de beslut som faktiskt ska fattas.",
          "Ange områdets läge, ungefärlig areal och tidplan när du beställer inventeringen. Skicka gärna en karta och tidigare rapporter. En avgränsad beställning gör det lättare att komma överens om metod, rapportering och eventuella kompletterande artinventeringar.",
        ],
      },
      {
        title: "Från naturvärdesbedömning till praktisk hänsyn i skogen",
        paragraphs: [
          "I skogsbruket behöver kunskap om naturvärden kunna användas av både markägare, planerare och entreprenörer. Kartor och beskrivningar av värdefulla miljöer ger en grund för att diskutera hur en planerad åtgärd kan anpassas. Det kan exempelvis handla om gamla träd, död ved eller miljöer intill vatten.",
          "Naturvärdesinventering och hänsynsförslag har olika uppgifter: inventeringen beskriver värdena, medan hänsynsförslaget omsätter kunskapen i rekommendationer. Beskriv redan vid förfrågan om du behöver ett inventeringsunderlag, praktiska råd eller båda delarna.",
        ],
      },
    ],
    faq: [
      { question: "Ersätter en NVI en riktad fågelinventering?", answer: "Inte alltid. En NVI ger ett underlag om områdets naturvärden, medan en riktad fågelinventering undersöker fåglar med metoder och besök anpassade till de aktuella arterna. Behovet av komplettering bedöms utifrån projektets syfte och förutsättningar." },
      { question: "Vad behöver jag skicka inför en offert på NVI?", answer: "Skicka en karta eller områdesgräns, läge, ungefärlig areal, planerad markanvändning och önskad tidplan. Bifoga befintliga inventeringar och ange om du behöver kartunderlag, hänsynsförslag eller underlag till en tillståndsprocess." },
    ],
  },
  fagelinventeringar: {
    articles: [
      {
        title: "Häckfågelinventering eller riktad inventering av tjäder och hackspett?",
        paragraphs: [
          "En bred häckfågelinventering och ett riktat eftersök av en viss fågelart besvarar olika frågor. Den breda inventeringen beskriver fågelförekomsten i området. Riktade inventeringar kan i stället fokusera på exempelvis tjäder och spelplatser eller tretåig hackspett, som också finns bland Beverskog Consultings projektområden.",
          "Val av metod och besök behöver följa frågeställningen. Berätta vilka åtgärder som planeras och om det finns tidigare observationer. Då går det att bedöma vilken inventeringsinsats som är relevant, i stället för att beställa samma upplägg för alla områden.",
        ],
      },
      {
        title: "Planera fågelinventeringen före skogsbruk och infrastrukturprojekt",
        paragraphs: [
          "Fågelinventeringar behöver planeras med hänsyn till arternas aktivitet och den information som efterfrågas. En tidig dialog är därför viktig när ett projekt har en bestämd tidplan. Skicka områdeskarta, projektbeskrivning och befintliga observationer innan fältarbetet ska börja.",
          "Resultatet kan användas som underlag för artskyddsbedömning och förslag på hänsyn. En inventering beskriver vad som har observerats med den valda metoden; den är inte i sig ett besked om att en viss åtgärd är tillåten. Beskriv också vilket beslut rapporten ska stödja.",
        ],
      },
    ],
    faq: [
      { question: "Kan jag beställa inventering av tjäder eller tretåig hackspett?", answer: "Ja, riktade fågelinventeringar ingår i tjänsten. Ange vilken art som är aktuell, områdets läge, tidigare observationer och vilken åtgärd som planeras, så kan omfattning och lämplig tidpunkt diskuteras." },
      { question: "Kan tidigare fågelobservationer användas i planeringen?", answer: "Ja, tidigare observationer är ett värdefullt utgångsmaterial. De behöver bedömas tillsammans med områdets miljöer, observationernas ålder och projektets frågeställning för att avgöra om ytterligare fältbesök behövs." },
    ],
  },
  artinventeringar: {
    articles: [
      {
        title: "Artinventering och artskyddsutredning – två olika delar av underlaget",
        paragraphs: [
          "En artinventering samlar kunskap om vilka arter som förekommer i ett område. En artskyddsutredning använder kunskapen för att bedöma hur en planerad åtgärd kan påverka skyddade arter. Frågorna hänger ihop, men en lista över observerade arter är inte samma sak som en bedömning av projektets påverkan.",
          "För att avgränsa uppdraget behövs därför både information om naturmiljön och en beskrivning av åtgärden. En karta, tidigare inventeringar och aktuell projektutformning hjälper till att identifiera vilka kunskapsluckor som behöver fyllas och vilka anpassningar som bör utredas.",
        ],
      },
      {
        title: "Artskyddsunderlag inför avverkning och förändrad markanvändning",
        paragraphs: [
          "Vid planering av skogliga åtgärder eller exploatering är det värdefullt att hantera frågor om arter innan utformningen är låst. Ett tydligt artskyddsunderlag knyter samman artförekomster, berörda livsmiljöer och den påverkan som behöver bedömas. Det ger bättre förutsättningar för en konkret dialog om hänsyn.",
          "Beskriv vad som ska göras, var och när. Bifoga tillgängliga rapporter och eventuella frågor från myndigheter. Beverskog Consulting hjälper till att avgränsa inventerings- och utredningsbehovet; myndigheten ansvarar för eventuella beslut om dispens eller tillstånd.",
        ],
      },
    ],
    faq: [
      { question: "Behövs fältinventering för varje artskyddsutredning?", answer: "Det beror på vilket underlag som redan finns och vad projektet kan påverka. Tidigare inventeringar kan vara användbara, men brister i kunskapen om aktuella artförekomster eller livsmiljöer kan behöva kompletteras genom fältarbete." },
      { question: "Garanterar en artskyddsutredning dispens eller tillstånd?", answer: "Nej. Utredningen är ett beslutsunderlag som beskriver förutsättningar, påverkan och möjliga anpassningar. Eventuella dispenser och tillstånd prövas av ansvarig myndighet och kan inte garanteras av konsulten." },
    ],
  },
  nyckelbiotoper: {
    articles: [
      {
        title: "Naturvärdesbedömning i skog – vilka underlag är användbara?",
        paragraphs: [
          "En bedömning av nyckelbiotoper och naturvärden utgår från skogsmiljöns egenskaper. Gamla träd, död ved, fuktiga partier och signalarter är exempel på sådant som beskrivs vid fältbedömningen. Underlaget hjälper markägaren att förstå vilka naturvärden som behöver beaktas inför fortsatt planering.",
          "Skicka gärna beståndskarta, tidigare bedömningar och en beskrivning av den planerade åtgärden. Berätta också om frågan gäller skoglig planering, virkeshandel eller certifiering. Då kan bedömningen avgränsas till det område och den frågeställning som behöver klargöras.",
        ],
      },
      {
        title: "Nyckelbiotopsbedömning som stöd inför FSC- och PEFC-frågor",
        paragraphs: [
          "Frågor om höga naturvärden kan bli aktuella inför virkesaffärer och certifieringsrevisioner. Ett dokumenterat underlag med kartor och motiveringar gör det lättare att föra en saklig dialog om området. Naturvärdesbedömningen behöver samtidigt skiljas från de krav och bedömningar som gäller inom ett visst certifieringssystem.",
          "Ange därför vilket system och vilken fråga som berörs. Om en virkesköpare eller revisor har efterfrågat en komplettering är det bra att bifoga den. Rådgivningen kan då inriktas på att tydliggöra naturvärden och möjliga hänsyn, utan att förutsätta ett visst beslut från andra parter.",
        ],
      },
    ],
    faq: [
      { question: "Kan äldre naturvärdesbedömningar användas?", answer: "Ja, de kan ge viktig bakgrund. Hur användbara de är beror på dokumentationens omfattning, områdets förändringar och den aktuella frågeställningen. Skicka befintligt material så kan behovet av en kompletterande bedömning diskuteras." },
      { question: "Kan bedömningen kombineras med hänsynsförslag?", answer: "Ja. Naturvärdesbedömningen beskriver områdets värden, och hänsynsförslagen visar hur planeringen kan anpassas till dem. Ange om du behöver båda delarna när du skickar din förfrågan." },
    ],
  },
  hansynsforslag: {
    articles: [
      {
        title: "Naturhänsyn vid avverkning – från karta till arbete i fält",
        paragraphs: [
          "Hänsyn som ska fungera vid en skoglig åtgärd behöver vara tydligt beskriven. Kartor och rekommendationer kan visa vilka miljöer som behöver uppmärksammas och hur planeringen bör anpassas. Det kan handla om kantzoner, äldre träd, död ved eller hänsyn till fåglars livsmiljöer.",
          "Berätta vilken åtgärd som planeras och vem som ska använda underlaget. Ett förslag för en planerare kan behöva kompletteras med mer konkreta instruktioner för utförandet. Befintliga inventeringar, beståndskartor och tidplan gör det lättare att formulera rekommendationer som passar det aktuella området.",
        ],
      },
      {
        title: "Naturvårdande skötsel i skogar med höga naturvärden",
        paragraphs: [
          "Naturvårdande skötsel och hänsyn vid en produktionsåtgärd är närliggande men olika uppgifter. Skötseln syftar till att bevara eller utveckla naturvärden, medan hänsynen anpassar en annan planerad åtgärd. Exempel på skötsel som beskrivs i tjänsten är frihuggning av gamla ekar och skapande av högstubbar.",
          "Vilken insats som är lämplig behöver bedömas utifrån skogens miljöer och mål. Börja därför med att beskriva vad du vill uppnå och vilka naturvärden som redan är kända. Rådgivningen kan sedan inriktas på praktiska åtgärdsförslag och behov av ytterligare underlag.",
        ],
      },
    ],
    faq: [
      { question: "Vad är skillnaden mellan naturhänsyn och naturvårdande skötsel?", answer: "Naturhänsyn anpassar exempelvis en avverkning eller gallring för att beakta naturvärden. Naturvårdande skötsel är åtgärder där målet är att bevara eller utveckla naturvärden. I båda fallen behöver förslagen anpassas till områdets förutsättningar." },
      { question: "Vad behöver konsulten veta inför ett hänsynsförslag?", answer: "Beskriv åtgärden, området, tidplanen och vem som ska använda förslagen. Bifoga kartor, tidigare naturvärdesbedömningar och kända artförekomster. Ange också om särskilda frågor om certifiering eller myndighetskontakt behöver hanteras." },
    ],
  },
  "strategisk-radgivning": {
    articles: [
      {
        title: "Skoglig rådgivning som knyter ihop naturvård och planering",
        paragraphs: [
          "Strategisk naturvårdsrådgivning handlar om hur en verksamhet arbetar med naturvärden över tid, inte bara om ett enskilt skogsbestånd. Det kan gälla rutiner för miljöhänsyn, naturvårdspolicy eller hur inventeringsresultat tas om hand i planeringen. Tydliga arbetssätt underlättar överlämningen mellan ansvariga personer.",
          "Börja med att beskriva var ni behöver stöd: återkommande artskyddsfrågor, osäkerhet i planeringen eller behov av gemensamma rutiner. Befintliga riktlinjer och exempel från verksamheten hjälper till att avgränsa uppdraget och prioritera de frågor som är mest relevanta för er.",
        ],
      },
      {
        title: "Underlag och rutiner inför certifieringsrevision",
        paragraphs: [
          "Inför arbete med FSC och PEFC kan en genomgång av naturvårdsrutiner och dokumentation vara ett stöd. Frågan är både vilket underlag som finns och hur det används i praktiken. Inventeringar, hänsynsförslag och interna instruktioner behöver kunna förstås av dem som planerar och genomför åtgärder.",
          "Rådgivningen kan peka ut kunskapsluckor och föreslå förbättringar eller utbildningsbehov. Ange vilket certifieringssystem som är aktuellt och vilka frågor ni vill följa upp. Konsultstödet hjälper verksamheten att förbereda sitt arbete, men ersätter inte certifieringsorganets egen bedömning.",
        ],
      },
    ],
    faq: [
      { question: "Vad skiljer strategisk naturvårdsrådgivning från en inventering?", answer: "En inventering kartlägger naturvärden eller arter i ett område. Strategisk rådgivning stödjer verksamhetens arbetssätt, prioriteringar och långsiktiga planering. Inventeringsresultat kan vara en del av underlaget för rådgivningen." },
      { question: "Vilket material är bra inför ett första rådgivningsmöte?", answer: "Beskriv verksamheten och de frågor ni vill lösa. Skicka gärna relevanta rutiner, riktlinjer, inventeringar och frågor från tidigare revisioner. Ange även önskad tidplan och om ni behöver en enskild insats eller löpande stöd." },
    ],
  },
  utbildningar: {
    articles: [
      {
        title: "Utbildning i naturvärdesbedömning och artkunskap i fält",
        paragraphs: [
          "En fältutbildning ger deltagarna möjlighet att koppla naturvårdskunskap till miljöer de möter i arbetet. Gamla träd, död ved och olika artförekomster kan användas för att diskutera naturvärden och praktisk hänsyn. Upplägget behöver anpassas till deltagarnas arbetsuppgifter och förkunskaper.",
          "Beskriv vilka som ska delta, vilka miljöer ni arbetar i och vad deltagarna ska kunna använda efter utbildningen. Då kan innehållet avgränsas till exempelvis artkunskap, naturvärdesbedömning eller planering av hänsyn. Teori och fältmoment kan kombineras när det passar gruppens behov.",
        ],
      },
      {
        title: "Föreläsning om artskydd och biologisk mångfald för verksamheten",
        paragraphs: [
          "Planerare, entreprenörer och beslutsfattare möter olika frågor om naturvård. En utbildning blir därför mer relevant när den utgår från målgruppens ansvar och vardag. En föreläsning kan ge en gemensam grund, medan ett mer praktiskt upplägg ger utrymme att diskutera konkreta situationer.",
          "Ange ämne, deltagarantal, önskad längd och om ni vill utgå från egna exempel. Beverskog Consultings utbildningar omfattar naturvård, artskydd, artkunskap och biologisk mångfald. Avgränsningen görs tillsammans så att utbildningen fokuserar på de frågor gruppen behöver förstå bättre.",
        ],
      },
    ],
    faq: [
      { question: "Kan utbildningen anpassas för både planerare och entreprenörer?", answer: "Ja, innehållet anpassas efter målgrupp och förkunskaper. Beskriv deltagarnas roller och vilka moment i arbetet ni vill stärka, så kan ett gemensamt eller uppdelat upplägg diskuteras." },
      { question: "Vad ska vi ange i en förfrågan om en naturvårdsutbildning?", answer: "Ange målgrupp, ungefärligt deltagarantal, ämnen, önskat datum och längd. Berätta om ni önskar föreläsning, fältmoment eller en kombination, och om det finns egna områden eller exempel att utgå från." },
    ],
  },
  "mkb-exploateringsunderlag": {
    articles: [
      {
        title: "Naturmiljöunderlag till MKB – avgränsa utredningarna tidigt",
        paragraphs: [
          "En miljökonsekvensbeskrivning, MKB, behöver underlag som beskriver projektets miljöpåverkan. Naturvärdesinventering, fågelinventering och artskyddsutredning kan bidra med olika delar av kunskapen om naturmiljön. Vilka utredningar som är relevanta beror på platsen, åtgärden och de frågor som behöver besvaras i processen.",
          "Skicka projektkarta, aktuell utformning, tidplan och tidigare underlag. Bifoga gärna frågor från samråd eller andra berörda parter. Då går det att diskutera ett avgränsat ekologiskt uppdrag och vilka inventeringar som behöver samordnas med den övriga projektplaneringen.",
        ],
      },
      {
        title: "Naturvärden och artskydd vid kraftledningar och annan exploatering",
        paragraphs: [
          "Vid en ny eller ombyggd kraftledning, väg eller annan exploatering kan flera naturmiljöer beröras inom samma projekt. Ett tydligt kartunderlag hjälper till att koppla inventeringsresultat till den planerade sträckningen eller arbetsytan. Då blir det lättare att diskutera utformning och möjliga hänsyn med projektörerna.",
          "Berätta vilka alternativ som fortfarande är öppna och när underlaget behöver vara klart. Tidig kunskap om naturvärden och artförekomster kan stödja valet mellan olika lösningar. Om utformningen ändras behöver det också bedömas om befintliga inventeringar täcker de nya ytorna.",
        ],
      },
    ],
    faq: [
      { question: "Är en naturvärdesinventering samma sak som en MKB?", answer: "Nej. En NVI beskriver naturvärden i ett område och kan vara ett underlag till en MKB. Miljökonsekvensbeskrivningen behandlar projektets miljöeffekter i ett större sammanhang och kan behöva flera olika specialistunderlag." },
      { question: "Vad händer om projektområdet ändras efter inventeringen?", answer: "Underlaget behöver jämföras med den nya utformningen. Om nya ytor eller andra typer av påverkan tillkommer kan kompletterande inventeringar eller bedömningar behövas. Skicka den uppdaterade kartan och beskriv förändringen innan underlaget används vidare." },
    ],
  },
};