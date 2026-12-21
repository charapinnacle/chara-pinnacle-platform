import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The suggested partners of a workforce requirement (FR-M3): the criteria in words, the facts of a card, the count and
// the empty state. Outside English the countries and occupations follow a colon, because their nouns change with the case.
export const requirementSuggestionTexts = defineMessages({
  en: {
    criteria: {
      industry: { met: "Works in your industry", notMet: "Does not list your industry" },
      recruitment_type: {
        met: "Offers the type of recruitment you need",
        notMet: "Does not offer the type of recruitment you need",
      },
      capacity: {
        met: "Current listings cover the number of workers you need for every occupation",
        notMet: "Current listings do not cover the number of workers you need for every occupation",
      },
      available_before_start: {
        met: "Enough workers for every occupation are available by your start date",
        notMet: "Not enough workers for every occupation are available by your start date",
      },
    },
    noSuggestions: {
      none: (countries: string) => `No listed partners serve ${countries} for these occupations yet`,
      recruitment: (countries: string) => `No listed recruitment partners serve ${countries} for these occupations yet`,
      staffing: (countries: string) => `No listed staffing partners serve ${countries} for these occupations yet`,
      both: (countries: string) => `No listed recruitment or staffing partners serve ${countries} for these occupations yet`,
    },
    serves: (countries: string) => `Serves ${countries}`,
    recruits: (occupations: string) => `recruits ${occupations}`,
    supplies: (occupations: string) => `supplies ${occupations}`,
    availableFrom: (available: string, date: string) => `${available} available from ${date}`,
    occupationAvailableFrom: (available: string, occupation: string, date: string) => `${available} ${occupation} available from ${date}`,
    noListing: (occupations: string) => `no listing for ${occupations}`,
    separator: ", ",
    coverageSeparator: "; ",
    kinds: {
      staffing: "Staffing company",
      recruitmentAlsoStaffing: "Recruitment company, also offers staffing",
      recruitment: "Recruitment company",
    },
    count: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "partner", other: "partners" })} suggested.`,
    countMore: (count: number) =>
      `${formatCount(count, "en")} ${plural("en", count, { one: "partner", other: "partners" })} suggested. More partners fit; search the directories for the rest.`,
    planDisclosure:
      "Nobody can pay for a higher place. Availability listings, which the capacity and start date criteria use, can be added only within the allowance of a partner's plan.",
    criteriaMet: "Criteria met",
    criteriaNotMet: "Criteria not met",
    criteriaMetBy: (name: string) => `Criteria met by ${name}`,
    criteriaNotMetBy: (name: string) => `Criteria not met by ${name}`,
    availabilityConfirmed: (date: string) => `Availability confirmed <time>${date}</time>`,
    emptyDescription: "Look for partners in the directories, or come back later.",
    recruitmentPartners: "Recruitment Partners",
    staffingPartners: "Staffing Partners",
    suggestedPartners: "Suggested partners",
  },
  lt: {
    criteria: {
      industry: { met: "Dirba jūsų sektoriuje", notMet: "Nenurodo jūsų sektoriaus" },
      recruitment_type: {
        met: "Siūlo jums reikalingą įdarbinimo tipą",
        notMet: "Nesiūlo jums reikalingo įdarbinimo tipo",
      },
      capacity: {
        met: "Dabartiniai skelbimai padengia jums reikalingą darbuotojų skaičių kiekvienai profesijai",
        notMet: "Dabartiniai skelbimai nepadengia jums reikalingo darbuotojų skaičiaus kiekvienai profesijai",
      },
      available_before_start: {
        met: "Iki jūsų pradžios datos kiekvienai profesijai bus pakankamai darbuotojų",
        notMet: "Iki jūsų pradžios datos ne kiekvienai profesijai bus pakankamai darbuotojų",
      },
    },
    noSuggestions: {
      none: (countries: string) => `Kol kas nėra sąraše esančių partnerių, aptarnaujančių šias profesijas. Paskirties šalys: ${countries}`,
      recruitment: (countries: string) =>
        `Kol kas nėra sąraše esančių įdarbinimo partnerių, aptarnaujančių šias profesijas. Paskirties šalys: ${countries}`,
      staffing: (countries: string) =>
        `Kol kas nėra sąraše esančių laikinojo įdarbinimo partnerių, aptarnaujančių šias profesijas. Paskirties šalys: ${countries}`,
      both: (countries: string) =>
        `Kol kas nėra sąraše esančių įdarbinimo ar laikinojo įdarbinimo partnerių, aptarnaujančių šias profesijas. Paskirties šalys: ${countries}`,
    },
    serves: (countries: string) => `Aptarnaujamos šalys: ${countries}`,
    recruits: (occupations: string) => `Įdarbina šioms profesijoms: ${occupations}`,
    supplies: (occupations: string) => `Tiekia darbuotojų šioms profesijoms: ${occupations}`,
    availableFrom: (available: string, date: string) => `Prieinama: ${available} nuo ${date}`,
    occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} nuo ${date}`,
    noListing: (occupations: string) => `nėra skelbimų: ${occupations}`,
    separator: ". ",
    coverageSeparator: "; ",
    kinds: {
      staffing: "Laikinojo įdarbinimo įmonė",
      recruitmentAlsoStaffing: "Įdarbinimo agentūra, taip pat teikia laikinojo įdarbinimo paslaugas",
      recruitment: "Įdarbinimo agentūra",
    },
    count: (count: number) => `Pasiūlyta partnerių: ${formatCount(count, "lt")}.`,
    countMore: (count: number) =>
      `Pasiūlyta partnerių: ${formatCount(count, "lt")}. Tinka ir daugiau partnerių; kitų ieškokite kataloguose.`,
    planDisclosure:
      "Už aukštesnę vietą sumokėti negalima. Prieinamumo skelbimus, kuriais remiasi pajėgumo ir pradžios datos kriterijai, partneris gali pridėti tik neviršydamas savo plano limito.",
    criteriaMet: "Atitinkami kriterijai",
    criteriaNotMet: "Neatitinkami kriterijai",
    criteriaMetBy: (name: string) => `Kriterijai, kuriuos atitinka ${name}`,
    criteriaNotMetBy: (name: string) => `Kriterijai, kurių neatitinka ${name}`,
    availabilityConfirmed: (date: string) => `Prieinamumas patvirtintas <time>${date}</time>`,
    emptyDescription: "Ieškokite partnerių kataloguose arba užsukite vėliau.",
    recruitmentPartners: "Įdarbinimo partneriai",
    staffingPartners: "Laikinojo įdarbinimo partneriai",
    suggestedPartners: "Pasiūlyti partneriai",
  },
  ar: {
    criteria: {
      industry: { met: "يعمل في قطاعك", notMet: "لا يدرج قطاعك" },
      recruitment_type: {
        met: "يقدم نوع الاستقدام الذي تحتاجه",
        notMet: "لا يقدم نوع الاستقدام الذي تحتاجه",
      },
      capacity: {
        met: "تغطي الإعلانات الحالية عدد العمال الذي تحتاجه لكل مهنة",
        notMet: "لا تغطي الإعلانات الحالية عدد العمال الذي تحتاجه لكل مهنة",
      },
      available_before_start: {
        met: "يتوفر عدد كافٍ من العمال لكل مهنة بحلول تاريخ البدء",
        notMet: "لا يتوفر عدد كافٍ من العمال لكل مهنة بحلول تاريخ البدء",
      },
    },
    noSuggestions: {
      none: (countries: string) => `لا يوجد بعد شركاء مدرجون يخدمون هذه المهن في ${countries}`,
      recruitment: (countries: string) => `لا يوجد بعد شركاء استقدام مدرجون يخدمون هذه المهن في ${countries}`,
      staffing: (countries: string) => `لا يوجد بعد شركاء توريد عمالة مدرجون يخدمون هذه المهن في ${countries}`,
      both: (countries: string) => `لا يوجد بعد شركاء استقدام أو توريد عمالة مدرجون يخدمون هذه المهن في ${countries}`,
    },
    serves: (countries: string) => `الدول التي يخدمها: ${countries}`,
    recruits: (occupations: string) => `يستقدم لهذه المهن: ${occupations}`,
    supplies: (occupations: string) => `يورّد عمالة لهذه المهن: ${occupations}`,
    availableFrom: (available: string, date: string) => `متاح: ${available} اعتبارًا من ${date}`,
    occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} اعتبارًا من ${date}`,
    noListing: (occupations: string) => `لا توجد إعلانات: ${occupations}`,
    separator: ". ",
    coverageSeparator: "؛ ",
    kinds: {
      staffing: "شركة توريد عمالة",
      recruitmentAlsoStaffing: "شركة استقدام، تقدم أيضًا توريد العمالة",
      recruitment: "شركة استقدام",
    },
    count: (count: number) => `عدد الشركاء المقترحين: ${formatCount(count, "ar")}.`,
    countMore: (count: number) => `عدد الشركاء المقترحين: ${formatCount(count, "ar")}. يناسبك شركاء آخرون؛ ابحث عن البقية في الأدلة.`,
    planDisclosure:
      "لا يمكن لأحد أن يدفع مقابل ترتيب أعلى. إعلانات التوفر، التي يعتمد عليها معيارا السعة وتاريخ البدء، لا يمكن إضافتها إلا ضمن الحد المسموح في باقة الشريك.",
    criteriaMet: "المعايير المستوفاة",
    criteriaNotMet: "المعايير غير المستوفاة",
    criteriaMetBy: (name: string) => `المعايير التي يستوفيها ${name}`,
    criteriaNotMetBy: (name: string) => `المعايير التي لا يستوفيها ${name}`,
    availabilityConfirmed: (date: string) => `تم تأكيد التوفر في <time>${date}</time>`,
    emptyDescription: "ابحث عن شركاء في الأدلة، أو عد لاحقًا.",
    recruitmentPartners: "شركاء الاستقدام",
    staffingPartners: "شركاء توريد العمالة",
    suggestedPartners: "الشركاء المقترحون",
  },
  pl: {
    criteria: {
      industry: { met: "Działa w twojej branży", notMet: "Nie podaje twojej branży" },
      recruitment_type: {
        met: "Oferuje potrzebny ci rodzaj rekrutacji",
        notMet: "Nie oferuje potrzebnego ci rodzaju rekrutacji",
      },
      capacity: {
        met: "Aktualne wpisy pokrywają potrzebną ci liczbę pracowników w każdym zawodzie",
        notMet: "Aktualne wpisy nie pokrywają potrzebnej ci liczby pracowników w każdym zawodzie",
      },
      available_before_start: {
        met: "Do twojej daty rozpoczęcia w każdym zawodzie dostępna jest wystarczająca liczba pracowników",
        notMet: "Do twojej daty rozpoczęcia nie w każdym zawodzie dostępna jest wystarczająca liczba pracowników",
      },
    },
    noSuggestions: {
      none: (countries: string) => `Brak jeszcze partnerów z katalogu, którzy obsługują te zawody. Kraje docelowe: ${countries}`,
      recruitment: (countries: string) =>
        `Brak jeszcze partnerów rekrutacyjnych z katalogu, którzy obsługują te zawody. Kraje docelowe: ${countries}`,
      staffing: (countries: string) =>
        `Brak jeszcze partnerów pracy tymczasowej z katalogu, którzy obsługują te zawody. Kraje docelowe: ${countries}`,
      both: (countries: string) =>
        `Brak jeszcze partnerów rekrutacyjnych ani partnerów pracy tymczasowej z katalogu, którzy obsługują te zawody. Kraje docelowe: ${countries}`,
    },
    serves: (countries: string) => `Obsługiwane kraje: ${countries}`,
    recruits: (occupations: string) => `Rekrutuje do zawodów: ${occupations}`,
    supplies: (occupations: string) => `Zapewnia pracowników w zawodach: ${occupations}`,
    availableFrom: (available: string, date: string) => `Dostępnych: ${available} od ${date}`,
    occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} od ${date}`,
    noListing: (occupations: string) => `brak wpisów: ${occupations}`,
    separator: ". ",
    coverageSeparator: "; ",
    kinds: {
      staffing: "Agencja pracy tymczasowej",
      recruitmentAlsoStaffing: "Agencja rekrutacyjna, oferuje też pracę tymczasową",
      recruitment: "Agencja rekrutacyjna",
    },
    count: (count: number) => `Sugerowani partnerzy: ${formatCount(count, "pl")}.`,
    countMore: (count: number) =>
      `Sugerowani partnerzy: ${formatCount(count, "pl")}. Pasuje więcej partnerów; pozostałych szukaj w katalogach.`,
    planDisclosure:
      "Nikt nie może zapłacić za wyższą pozycję. Wpisy o dostępności, z których korzystają kryteria liczby pracowników i daty rozpoczęcia, partner może dodawać tylko w ramach limitu swojego planu.",
    criteriaMet: "Spełnione kryteria",
    criteriaNotMet: "Niespełnione kryteria",
    criteriaMetBy: (name: string) => `Kryteria spełnione przez: ${name}`,
    criteriaNotMetBy: (name: string) => `Kryteria niespełnione przez: ${name}`,
    availabilityConfirmed: (date: string) => `Dostępność potwierdzona <time>${date}</time>`,
    emptyDescription: "Poszukaj partnerów w katalogach albo wróć później.",
    recruitmentPartners: "Partnerzy rekrutacyjni",
    staffingPartners: "Partnerzy pracy tymczasowej",
    suggestedPartners: "Sugerowani partnerzy",
  },
  cs: {
    criteria: {
      industry: { met: "Působí ve vašem odvětví", notMet: "Neuvádí vaše odvětví" },
      recruitment_type: {
        met: "Nabízí typ náboru, který potřebujete",
        notMet: "Nenabízí typ náboru, který potřebujete",
      },
      capacity: {
        met: "Aktuální záznamy pokrývají potřebný počet pracovníků pro každou profesi",
        notMet: "Aktuální záznamy nepokrývají potřebný počet pracovníků pro každou profesi",
      },
      available_before_start: {
        met: "Do vašeho data nástupu je pro každou profesi k dispozici dost pracovníků",
        notMet: "Do vašeho data nástupu není pro každou profesi k dispozici dost pracovníků",
      },
    },
    noSuggestions: {
      none: (countries: string) => `Zatím žádní partneři v katalogu neobsluhují tyto profese. Cílové země: ${countries}`,
      recruitment: (countries: string) => `Zatím žádní náboroví partneři v katalogu neobsluhují tyto profese. Cílové země: ${countries}`,
      staffing: (countries: string) =>
        `Zatím žádní partneři pro agenturní zaměstnávání v katalogu neobsluhují tyto profese. Cílové země: ${countries}`,
      both: (countries: string) =>
        `Zatím žádní náboroví partneři ani partneři pro agenturní zaměstnávání v katalogu neobsluhují tyto profese. Cílové země: ${countries}`,
    },
    serves: (countries: string) => `Obsluhované země: ${countries}`,
    recruits: (occupations: string) => `Nabírá pro profese: ${occupations}`,
    supplies: (occupations: string) => `Dodává pracovníky pro profese: ${occupations}`,
    availableFrom: (available: string, date: string) => `K dispozici: ${available} od ${date}`,
    occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} od ${date}`,
    noListing: (occupations: string) => `bez záznamu: ${occupations}`,
    separator: ". ",
    coverageSeparator: "; ",
    kinds: {
      staffing: "Agentura práce",
      recruitmentAlsoStaffing: "Náborová společnost, nabízí i agenturní zaměstnávání",
      recruitment: "Náborová společnost",
    },
    count: (count: number) => `Navržení partneři: ${formatCount(count, "cs")}.`,
    countMore: (count: number) =>
      `Navržení partneři: ${formatCount(count, "cs")}. Hodí se i další partneři; ostatní hledejte v katalozích.`,
    planDisclosure:
      "Za vyšší pozici nikdo nemůže zaplatit. Záznamy o dostupnosti, které používají kritéria kapacity a data nástupu, může partner přidávat jen v rámci limitu svého tarifu.",
    criteriaMet: "Splněná kritéria",
    criteriaNotMet: "Nesplněná kritéria",
    criteriaMetBy: (name: string) => `Kritéria, která splňuje ${name}`,
    criteriaNotMetBy: (name: string) => `Kritéria, která nesplňuje ${name}`,
    availabilityConfirmed: (date: string) => `Dostupnost potvrzena <time>${date}</time>`,
    emptyDescription: "Hledejte partnery v katalozích, nebo se vraťte později.",
    recruitmentPartners: "Náboroví partneři",
    staffingPartners: "Partneři pro agenturní zaměstnávání",
    suggestedPartners: "Navržení partneři",
  },
  de: {
    criteria: {
      industry: { met: "Ist in Ihrer Branche tätig", notMet: "Nennt Ihre Branche nicht" },
      recruitment_type: {
        met: "Bietet die Art der Vermittlung, die Sie brauchen",
        notMet: "Bietet nicht die Art der Vermittlung, die Sie brauchen",
      },
      capacity: {
        met: "Aktuelle Einträge decken die benötigte Zahl an Arbeitskräften für jeden Beruf ab",
        notMet: "Aktuelle Einträge decken die benötigte Zahl an Arbeitskräften nicht für jeden Beruf ab",
      },
      available_before_start: {
        met: "Bis zu Ihrem Startdatum sind für jeden Beruf genug Arbeitskräfte verfügbar",
        notMet: "Bis zu Ihrem Startdatum sind nicht für jeden Beruf genug Arbeitskräfte verfügbar",
      },
    },
    noSuggestions: {
      none: (countries: string) => `Noch keine gelisteten Partner für diese Berufe. Zielländer: ${countries}`,
      recruitment: (countries: string) => `Noch keine gelisteten Vermittlungspartner für diese Berufe. Zielländer: ${countries}`,
      staffing: (countries: string) => `Noch keine gelisteten Zeitarbeitspartner für diese Berufe. Zielländer: ${countries}`,
      both: (countries: string) => `Noch keine gelisteten Vermittlungs- oder Zeitarbeitspartner für diese Berufe. Zielländer: ${countries}`,
    },
    serves: (countries: string) => `Bediente Länder: ${countries}`,
    recruits: (occupations: string) => `Vermittelt für die Berufe: ${occupations}`,
    supplies: (occupations: string) => `Stellt Arbeitskräfte für die Berufe: ${occupations}`,
    availableFrom: (available: string, date: string) => `Verfügbar: ${available} ab ${date}`,
    occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} ab ${date}`,
    noListing: (occupations: string) => `kein Eintrag: ${occupations}`,
    separator: ". ",
    coverageSeparator: "; ",
    kinds: {
      staffing: "Zeitarbeitsunternehmen",
      recruitmentAlsoStaffing: "Personalvermittlung, bietet auch Zeitarbeit an",
      recruitment: "Personalvermittlung",
    },
    count: (count: number) => `Vorgeschlagene Partner: ${formatCount(count, "de")}.`,
    countMore: (count: number) =>
      `Vorgeschlagene Partner: ${formatCount(count, "de")}. Es passen weitere Partner; suchen Sie die übrigen in den Verzeichnissen.`,
    planDisclosure:
      "Niemand kann für eine höhere Position bezahlen. Verfügbarkeitseinträge, die die Kriterien Kapazität und Startdatum nutzen, können nur im Rahmen des Kontingents im Tarif des Partners hinzugefügt werden.",
    criteriaMet: "Erfüllte Kriterien",
    criteriaNotMet: "Nicht erfüllte Kriterien",
    criteriaMetBy: (name: string) => `Von ${name} erfüllte Kriterien`,
    criteriaNotMetBy: (name: string) => `Von ${name} nicht erfüllte Kriterien`,
    availabilityConfirmed: (date: string) => `Verfügbarkeit bestätigt am <time>${date}</time>`,
    emptyDescription: "Suchen Sie Partner in den Verzeichnissen oder schauen Sie später wieder vorbei.",
    recruitmentPartners: "Vermittlungspartner",
    staffingPartners: "Zeitarbeitspartner",
    suggestedPartners: "Vorgeschlagene Partner",
  },
});
