import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";

const B = BRAND_NAME;

// The titles and descriptions that lib/seo/metadata.ts builds for the pages that have no fixed text in static-pages.ts.
// In Lithuanian, Polish, Czech and German a country, a company and a document title stand alone after a label or a dash;
// English gets the countries in their sentence form ("the Philippines") from the caller. A partner's kind in a sentence is
// written here, as English writes it in lower case and German keeps the capital.
export const seoMessages = defineMessages({
  en: {
    legalIndexDescription: `The current version of every ${B} legal document, the terms, the privacy policy and the rules, with the date it was published.`,
    legalPageDescription: (title: string, version: number, date: string) => `Read the ${title} of ${B}: version ${version}, published ${date}.`,
    recruitmentDirectory: {
      title: "Find recruitment partners",
      description: `Search recruitment companies on ${B} by destination, occupation, source country, industry, language and recruitment type.`,
    },
    staffingDirectory: {
      title: "Find staffing partners",
      description: `Search staffing companies on ${B} by market served, occupation, operating country, industry, staffing type and workforce size.`,
    },
    forPartners: {
      title: "For recruitment and staffing companies",
      description: `How recruitment and staffing companies list themselves on ${B}, where employers look for partners.`,
    },
    jobOrdersDescription: `How employers publish workforce requirements on ${B} as job orders for recruitment and staffing companies, and who sees them.`,
    findCompaniesDescription: `How recruitment and staffing companies on ${B} find employers with a public company page and open job orders.`,
    findWorkersDescription: `How employers and recruitment and staffing companies on ${B} find workers who chose to be found, without names or contact details.`,
    requestWorkersDescription: `How employers on ${B} ask staffing partners for workers: occupation, number, place and start, in one request.`,
    rankingDescription: `The parameters that decide the order of the recruitment and staffing partners in the searches of ${B}, and what never does.`,
    corridorsDescription: `Where the recruitment and staffing partners on ${B} source workers from and the countries they serve, with the workers available as ranges.`,
    corridor: {
      title: (source: string, destination: string) => `${source} to ${destination} workforce corridor`,
      description: (source: string, destination: string) =>
        `Recruitment and staffing partners on ${B} that source workers from ${source} for employers in ${destination}.`,
    },
    jobSearchDescription: (heading: string) =>
      `${heading}: the open vacancies from employers on ${B}, newest first, with the employer, the place and the salary.`,
    network: {
      title: (destination: string) => `Workforce network for ${destination}`,
      description: (destination: string) =>
        `The recruitment and staffing partners on ${B} that serve employers in ${destination}, by industry, occupation and country.`,
    },
    listSeparator: ", ",
    partner: {
      kinds: {
        recruitment_company: "recruitment company",
        staffing_company: "staffing company",
      },
      title: (name: string, kind: string, country: string) => `${name} - ${kind} in ${country}`,
      summary: (name: string, kind: string, basedIn: string) => `${name}, ${kind} based in ${basedIn}.`,
      summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
        `${name}, ${kind} based in ${basedIn}, sources workers from ${sources}.`,
      summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name}, ${kind} based in ${basedIn} for employers in ${served}.`,
      summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
        `${name}, ${kind} based in ${basedIn}, sources workers from ${sources} for employers in ${served}.`,
    },
    company: {
      title: (name: string, country: string) => `${name} - Company in ${country}`,
      titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry} company in ${country}`,
      description: (name: string, country: string) => `Open vacancies at ${name}, company based in ${country}.`,
      descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
        `Open vacancies at ${name}, ${industryLower} company based in ${country}.`,
    },
  },
  lt: {
    legalIndexDescription: `Dabartinė kiekvieno ${B} teisinio dokumento versija – sąlygos, privatumo politika ir taisyklės – su paskelbimo data. Tik anglų kalba.`,
    legalPageDescription: (title: string, version: number, date: string) =>
      `${title} (${B}): versija ${version}, paskelbta ${date}. Dokumentas pateikiamas tik anglų kalba.`,
    recruitmentDirectory: {
      title: "Rasti įdarbinimo partnerių",
      description: `Ieškokite įdarbinimo agentūrų ${B} pagal paskirties šalį, profesiją, kilmės šalį, sektorių, kalbą ir įdarbinimo tipą.`,
    },
    staffingDirectory: {
      title: "Rasti laikinojo įdarbinimo partnerių",
      description: `Ieškokite laikinojo įdarbinimo įmonių ${B} pagal aptarnaujamą rinką, profesiją, veiklos šalį, sektorių, įdarbinimo tipą ir darbo jėgos dydį.`,
    },
    forPartners: {
      title: "Įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms",
      description: `Kaip įdarbinimo agentūros ir laikinojo įdarbinimo įmonės įtraukiamos į ${B} katalogus, kuriuose darbdaviai ieško partnerių.`,
    },
    jobOrdersDescription: `Kaip darbdaviai ${B} skelbia darbo jėgos poreikius kaip darbo užsakymus įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms ir kas juos mato.`,
    findCompaniesDescription: `Kaip ${B} įdarbinimo agentūros ir laikinojo įdarbinimo įmonės randa darbdavius su viešu įmonės puslapiu ir atvirais darbo užsakymais.`,
    findWorkersDescription: `Kaip ${B} darbdaviai, įdarbinimo agentūros ir laikinojo įdarbinimo įmonės randa darbuotojus, kurie sutiko būti randami, be vardų ir kontaktų.`,
    requestWorkersDescription: `Kaip ${B} darbdaviai prašo laikinojo įdarbinimo partnerių darbuotojų: profesija, skaičius, vieta ir pradžia vienoje užklausoje.`,
    rankingDescription: `Parametrai, lemiantys įdarbinimo ir laikinojo įdarbinimo partnerių eiliškumą ${B} paieškose, ir tai, kas jo niekada nelemia.`,
    corridorsDescription: `Iš kur ${B} įdarbinimo ir laikinojo įdarbinimo partneriai atrenka darbuotojus ir kurioms šalims jie dirba, su laisvų darbuotojų skaičiaus intervalais.`,
    corridor: {
      title: (source: string, destination: string) => `Darbo jėgos koridorius: ${source} – ${destination}`,
      description: (source: string, destination: string) =>
        `${B} įdarbinimo ir laikinojo įdarbinimo partneriai šiame koridoriuje. Kilmės šalis: ${source}. Paskirties šalis: ${destination}.`,
    },
    jobSearchDescription: (heading: string) => `${heading}: laisvos ${B} darbdavių darbo vietos, naujausios pirmiau, su darbdaviu, vieta ir atlyginimu.`,
    network: {
      title: (destination: string) => `Darbo jėgos tinklas: ${destination}`,
      description: (destination: string) =>
        `${B} įdarbinimo ir laikinojo įdarbinimo partneriai pagal sektorių, profesiją ir šalį. Paskirties šalis: ${destination}.`,
    },
    listSeparator: ", ",
    partner: {
      kinds: {
        recruitment_company: "įdarbinimo agentūra",
        staffing_company: "laikinojo įdarbinimo įmonė",
      },
      title: (name: string, kind: string, country: string) => `${name} - ${kind}, ${country}`,
      summary: (name: string, kind: string, basedIn: string) => `${name} – ${kind}. Būstinė: ${basedIn}.`,
      summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
        `${name} – ${kind}. Būstinė: ${basedIn}. Darbuotojų kilmės šalys: ${sources}.`,
      summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name} – ${kind}. Būstinė: ${basedIn}. Paskirties šalys: ${served}.`,
      summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
        `${name} – ${kind}. Būstinė: ${basedIn}. Darbuotojų kilmės šalys: ${sources}. Paskirties šalys: ${served}.`,
    },
    company: {
      title: (name: string, country: string) => `${name} - įmonė, ${country}`,
      titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry}, ${country}`,
      description: (name: string, country: string) => `Laisvos darbo vietos: ${name}. Šalis: ${country}.`,
      descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
        `Laisvos darbo vietos: ${name}. Sektorius: ${industry}. Šalis: ${country}.`,
    },
  },
  ar: {
    legalIndexDescription: `الإصدار الحالي من كل مستند قانوني لـ ${B}، كالشروط وسياسة الخصوصية والقواعد، مع تاريخ نشره. المستندات متاحة بالإنجليزية.`,
    legalPageDescription: (title: string, version: number, date: string) =>
      `${title} من ${B}: الإصدار ${version}، نُشر في ${date}. المستند متاح بالإنجليزية فقط.`,
    recruitmentDirectory: {
      title: "ابحث عن شركاء استقدام",
      description: `ابحث عن شركات الاستقدام على ${B} حسب بلد الوجهة والمهنة وبلد المصدر والقطاع واللغة ونوع الاستقدام.`,
    },
    staffingDirectory: {
      title: "ابحث عن شركاء توريد العمالة",
      description: `ابحث عن شركات توريد العمالة على ${B} حسب السوق المخدومة والمهنة وبلد العمل والقطاع ونوع التوريد وحجم القوى العاملة.`,
    },
    forPartners: {
      title: "لشركات الاستقدام وتوريد العمالة",
      description: `كيف تُدرج شركات الاستقدام وتوريد العمالة نفسها على ${B}، حيث يبحث أصحاب العمل عن شركاء.`,
    },
    jobOrdersDescription: `كيف ينشر أصحاب العمل على ${B} طلبات الاحتياج كطلبات عمالة لشركات الاستقدام وتوريد العمالة، ومن يراها.`,
    findCompaniesDescription: `كيف تجد شركات الاستقدام وتوريد العمالة على ${B} أصحاب العمل الذين لديهم صفحة شركة عامة وطلبات عمالة مفتوحة.`,
    findWorkersDescription: `كيف يجد أصحاب العمل وشركات الاستقدام وتوريد العمالة على ${B} العمال الذين اختاروا الظهور، دون أسماء أو بيانات اتصال.`,
    requestWorkersDescription: `كيف يطلب أصحاب العمل على ${B} عمالًا من شركاء توريد العمالة: المهنة والعدد والمكان والبدء في طلب واحد.`,
    rankingDescription: `المعايير التي تحدد ترتيب شركاء الاستقدام وتوريد العمالة في عمليات البحث على ${B}، وما لا يؤثر فيه أبدًا.`,
    corridorsDescription: `من أين يستقدم شركاء الاستقدام وتوريد العمالة على ${B} العمال والبلدان التي يخدمونها، مع أعداد العمال المتاحين كنطاقات.`,
    corridor: {
      title: (source: string, destination: string) => `ممر القوى العاملة من ${source} إلى ${destination}`,
      description: (source: string, destination: string) =>
        `شركاء الاستقدام وتوريد العمالة على ${B} الذين يستقدمون العمال من ${source} لأصحاب العمل في ${destination}.`,
    },
    jobSearchDescription: (heading: string) => `${heading}: الوظائف الشاغرة لدى أصحاب العمل على ${B}، الأحدث أولًا، مع صاحب العمل والمكان والراتب.`,
    network: {
      title: (destination: string) => `شبكة القوى العاملة في ${destination}`,
      description: (destination: string) => `شركاء الاستقدام وتوريد العمالة على ${B} الذين يخدمون أصحاب العمل في ${destination}، حسب القطاع والمهنة والبلد.`,
    },
    listSeparator: "، ",
    partner: {
      kinds: {
        recruitment_company: "شركة استقدام",
        staffing_company: "شركة توريد عمالة",
      },
      title: (name: string, kind: string, country: string) => `${name} - ${kind} في ${country}`,
      summary: (name: string, kind: string, basedIn: string) => `${name}، ${kind} مقرها في ${basedIn}.`,
      summarySources: (name: string, kind: string, basedIn: string, sources: string) => `${name}، ${kind} مقرها في ${basedIn}، تستقدم العمال من ${sources}.`,
      summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name}، ${kind} مقرها في ${basedIn}، تخدم أصحاب العمل في ${served}.`,
      summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
        `${name}، ${kind} مقرها في ${basedIn}، تستقدم العمال من ${sources} لأصحاب العمل في ${served}.`,
    },
    company: {
      title: (name: string, country: string) => `${name} - شركة في ${country}`,
      titleIndustry: (name: string, industry: string, country: string) => `${name} - شركة في قطاع ${industry} في ${country}`,
      description: (name: string, country: string) => `الوظائف الشاغرة لدى ${name}، شركة مقرها في ${country}.`,
      descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
        `الوظائف الشاغرة لدى ${name}، شركة في قطاع ${industry} مقرها في ${country}.`,
    },
  },
  pl: {
    legalIndexDescription: `Aktualna wersja każdego dokumentu prawnego ${B} – regulaminu, polityki prywatności i zasad – z datą publikacji. Dokumenty są w języku angielskim.`,
    legalPageDescription: (title: string, version: number, date: string) =>
      `${title} (${B}): wersja ${version}, opublikowana ${date}. Dokument jest dostępny tylko w języku angielskim.`,
    recruitmentDirectory: {
      title: "Znajdź partnerów rekrutacyjnych",
      description: `Szukaj agencji rekrutacyjnych na ${B} według kraju docelowego, zawodu, kraju pochodzenia, branży, języka i rodzaju rekrutacji.`,
    },
    staffingDirectory: {
      title: "Znajdź partnerów pracy tymczasowej",
      description: `Szukaj agencji pracy tymczasowej na ${B} według obsługiwanego rynku, zawodu, kraju działalności, branży, rodzaju usług i wielkości kadry.`,
    },
    forPartners: {
      title: "Dla agencji rekrutacyjnych i agencji pracy tymczasowej",
      description: `Jak agencje rekrutacyjne i agencje pracy tymczasowej trafiają do katalogów ${B}, w których pracodawcy szukają partnerów.`,
    },
    jobOrdersDescription: `Jak pracodawcy na ${B} publikują zapotrzebowanie na pracowników jako zlecenia rekrutacyjne dla agencji i kto je widzi.`,
    findCompaniesDescription: `Jak agencje rekrutacyjne i agencje pracy tymczasowej na ${B} znajdują pracodawców z publiczną stroną firmy i otwartymi zleceniami.`,
    findWorkersDescription: `Jak pracodawcy i agencje na ${B} znajdują pracowników, którzy zgodzili się być widoczni, bez imion i danych kontaktowych.`,
    requestWorkersDescription: `Jak pracodawcy na ${B} proszą partnerów pracy tymczasowej o pracowników: zawód, liczba, miejsce i początek w jednej prośbie.`,
    rankingDescription: `Parametry, które decydują o kolejności partnerów rekrutacyjnych i pracy tymczasowej w wyszukiwarkach ${B}, i to, co nigdy o niej nie decyduje.`,
    corridorsDescription: `Skąd partnerzy rekrutacyjni i pracy tymczasowej na ${B} pozyskują pracowników i dla jakich krajów pracują, z dostępnymi pracownikami w przedziałach.`,
    corridor: {
      title: (source: string, destination: string) => `Korytarz kadrowy: ${source} – ${destination}`,
      description: (source: string, destination: string) =>
        `Partnerzy rekrutacyjni i pracy tymczasowej na ${B} w tym korytarzu. Kraj pochodzenia: ${source}. Kraj docelowy: ${destination}.`,
    },
    jobSearchDescription: (heading: string) => `${heading}: aktualne oferty pracodawców na ${B}, od najnowszych, z pracodawcą, miejscem i wynagrodzeniem.`,
    network: {
      title: (destination: string) => `Sieć kadrowa: ${destination}`,
      description: (destination: string) => `Partnerzy rekrutacyjni i pracy tymczasowej na ${B} według branży, zawodu i kraju. Kraj docelowy: ${destination}.`,
    },
    listSeparator: ", ",
    partner: {
      kinds: {
        recruitment_company: "agencja rekrutacyjna",
        staffing_company: "agencja pracy tymczasowej",
      },
      title: (name: string, kind: string, country: string) => `${name} - ${kind}, ${country}`,
      summary: (name: string, kind: string, basedIn: string) => `${name} – ${kind}. Siedziba: ${basedIn}.`,
      summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
        `${name} – ${kind}. Siedziba: ${basedIn}. Kraje pochodzenia pracowników: ${sources}.`,
      summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name} – ${kind}. Siedziba: ${basedIn}. Kraje docelowe: ${served}.`,
      summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
        `${name} – ${kind}. Siedziba: ${basedIn}. Kraje pochodzenia pracowników: ${sources}. Kraje docelowe: ${served}.`,
    },
    company: {
      title: (name: string, country: string) => `${name} - firma, ${country}`,
      titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry}, ${country}`,
      description: (name: string, country: string) => `Oferty pracy: ${name}. Kraj: ${country}.`,
      descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
        `Oferty pracy: ${name}. Branża: ${industry}. Kraj: ${country}.`,
    },
  },
  cs: {
    legalIndexDescription: `Aktuální verze každého právního dokumentu ${B} – podmínek, zásad ochrany osobních údajů a pravidel – s datem zveřejnění. Dokumenty jsou v angličtině.`,
    legalPageDescription: (title: string, version: number, date: string) =>
      `${title} (${B}): verze ${version}, zveřejněno ${date}. Dokument je k dispozici pouze v angličtině.`,
    recruitmentDirectory: {
      title: "Najít náborové partnery",
      description: `Hledejte náborové společnosti na ${B} podle cílové země, profese, zdrojové země, odvětví, jazyka a typu náboru.`,
    },
    staffingDirectory: {
      title: "Najít partnery pro agenturní zaměstnávání",
      description: `Hledejte agentury práce na ${B} podle obsluhovaného trhu, profese, země působení, odvětví, typu služeb a velikosti pracovní síly.`,
    },
    forPartners: {
      title: "Pro náborové společnosti a agentury práce",
      description: `Jak se náborové společnosti a agentury práce zařadí do adresářů ${B}, ve kterých zaměstnavatelé hledají partnery.`,
    },
    jobOrdersDescription: `Jak zaměstnavatelé na ${B} zveřejňují požadavky na pracovní sílu jako náborové zakázky pro náborové společnosti a agentury práce a kdo je vidí.`,
    findCompaniesDescription: `Jak náborové společnosti a agentury práce na ${B} najdou zaměstnavatele s veřejnou stránkou společnosti a otevřenými náborovými zakázkami.`,
    findWorkersDescription: `Jak zaměstnavatelé, náborové společnosti a agentury práce na ${B} najdou pracovníky, kteří chtějí být nalezeni, bez jmen a kontaktů.`,
    requestWorkersDescription: `Jak zaměstnavatelé na ${B} žádají partnery z agentur práce o pracovníky: profese, počet, místo a nástup v jedné žádosti.`,
    rankingDescription: `Parametry, které určují pořadí náborových partnerů a agentur práce ve vyhledávání ${B}, a co o něm nikdy nerozhoduje.`,
    corridorsDescription: `Odkud náboroví partneři a agentury práce na ${B} získávají pracovníky a pro které země pracují, s počty dostupných pracovníků v rozpětích.`,
    corridor: {
      title: (source: string, destination: string) => `Koridor pracovní síly: ${source} – ${destination}`,
      description: (source: string, destination: string) =>
        `Náboroví partneři a agentury práce na ${B} v tomto koridoru. Zdrojová země: ${source}. Cílová země: ${destination}.`,
    },
    jobSearchDescription: (heading: string) => `${heading}: volná místa zaměstnavatelů na ${B}, od nejnovějších, se zaměstnavatelem, místem a mzdou.`,
    network: {
      title: (destination: string) => `Síť pracovní síly: ${destination}`,
      description: (destination: string) => `Náboroví partneři a agentury práce na ${B} podle odvětví, profese a země. Cílová země: ${destination}.`,
    },
    listSeparator: ", ",
    partner: {
      kinds: {
        recruitment_company: "náborová společnost",
        staffing_company: "agentura práce",
      },
      title: (name: string, kind: string, country: string) => `${name} - ${kind}, ${country}`,
      summary: (name: string, kind: string, basedIn: string) => `${name} – ${kind}. Sídlo: ${basedIn}.`,
      summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
        `${name} – ${kind}. Sídlo: ${basedIn}. Země původu pracovníků: ${sources}.`,
      summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name} – ${kind}. Sídlo: ${basedIn}. Cílové země: ${served}.`,
      summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
        `${name} – ${kind}. Sídlo: ${basedIn}. Země původu pracovníků: ${sources}. Cílové země: ${served}.`,
    },
    company: {
      title: (name: string, country: string) => `${name} - společnost, ${country}`,
      titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry}, ${country}`,
      description: (name: string, country: string) => `Volná místa: ${name}. Země: ${country}.`,
      descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
        `Volná místa: ${name}. Odvětví: ${industry}. Země: ${country}.`,
    },
  },
  de: {
    legalIndexDescription: `Die aktuelle Fassung aller rechtlichen Dokumente von ${B} – Bedingungen, Datenschutzerklärung und Regeln – mit Veröffentlichungsdatum, auf Englisch.`,
    legalPageDescription: (title: string, version: number, date: string) =>
      `${title} (${B}): Version ${version}, veröffentlicht am ${date}. Das Dokument ist nur auf Englisch verfügbar.`,
    recruitmentDirectory: {
      title: "Vermittlungspartner finden",
      description: `Suchen Sie Personalvermittler auf ${B} nach Zielland, Beruf, Herkunftsland, Branche, Sprache und Art der Vermittlung.`,
    },
    staffingDirectory: {
      title: "Zeitarbeitspartner finden",
      description: `Suchen Sie Zeitarbeitsunternehmen auf ${B} nach bedientem Markt, Beruf, Tätigkeitsland, Branche, Art der Überlassung und Größe der Belegschaft.`,
    },
    forPartners: {
      title: "Für Personalvermittler und Zeitarbeitsunternehmen",
      description: `Wie sich Personalvermittler und Zeitarbeitsunternehmen auf ${B} eintragen, wo Arbeitgeber nach Partnern suchen.`,
    },
    jobOrdersDescription: `Wie Arbeitgeber auf ${B} ihren Personalbedarf als Personalaufträge für Vermittler und Zeitarbeitsunternehmen veröffentlichen und wer sie sieht.`,
    findCompaniesDescription: `Wie Personalvermittler und Zeitarbeitsunternehmen auf ${B} Arbeitgeber mit öffentlicher Unternehmensseite und offenen Personalaufträgen finden.`,
    findWorkersDescription: `Wie Arbeitgeber, Vermittler und Zeitarbeitsunternehmen auf ${B} Arbeitskräfte finden, die gefunden werden möchten, ohne Namen oder Kontaktdaten.`,
    requestWorkersDescription: `Wie Arbeitgeber auf ${B} Zeitarbeitspartner um Arbeitskräfte bitten: Beruf, Anzahl, Ort und Beginn in einer Anfrage.`,
    rankingDescription: `Die Parameter, die über die Reihenfolge der Vermittlungs- und Zeitarbeitspartner in den Suchen von ${B} entscheiden, und was sie nie beeinflusst.`,
    corridorsDescription: `Woher Vermittlungs- und Zeitarbeitspartner auf ${B} Arbeitskräfte gewinnen und welche Länder sie bedienen, mit verfügbaren Kräften als Spannen.`,
    corridor: {
      title: (source: string, destination: string) => `Arbeitskräftekorridor: ${source} – ${destination}`,
      description: (source: string, destination: string) =>
        `Vermittlungs- und Zeitarbeitspartner auf ${B} in diesem Korridor. Herkunftsland: ${source}. Zielland: ${destination}.`,
    },
    jobSearchDescription: (heading: string) => `${heading}: offene Stellen von Arbeitgebern auf ${B}, die neuesten zuerst, mit Arbeitgeber, Ort und Gehalt.`,
    network: {
      title: (destination: string) => `Arbeitskräftenetzwerk: ${destination}`,
      description: (destination: string) => `Vermittlungs- und Zeitarbeitspartner auf ${B} nach Branche, Beruf und Land. Zielland: ${destination}.`,
    },
    listSeparator: ", ",
    partner: {
      kinds: {
        recruitment_company: "Personalvermittler",
        staffing_company: "Zeitarbeitsunternehmen",
      },
      title: (name: string, kind: string, country: string) => `${name} - ${kind}, ${country}`,
      summary: (name: string, kind: string, basedIn: string) => `${name}, ${kind}. Sitz: ${basedIn}.`,
      summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
        `${name}, ${kind}. Sitz: ${basedIn}. Herkunftsländer der Arbeitskräfte: ${sources}.`,
      summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name}, ${kind}. Sitz: ${basedIn}. Zielländer: ${served}.`,
      summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
        `${name}, ${kind}. Sitz: ${basedIn}. Herkunftsländer der Arbeitskräfte: ${sources}. Zielländer: ${served}.`,
    },
    company: {
      title: (name: string, country: string) => `${name} - Unternehmen, ${country}`,
      titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry}, ${country}`,
      description: (name: string, country: string) => `Offene Stellen bei ${name}. Land: ${country}.`,
      descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
        `Offene Stellen bei ${name}. Branche: ${industry}. Land: ${country}.`,
    },
  },
});
