import { defineMessages } from "@/lib/i18n/messages";

// What the home, How it works, For partners and For employers pages say about the partner network while release 2a is on
// (FR-L5): plain statements of what the release delivers, until the owner approves texts of their own. No text holds a
// number (AC8): a figure on these pages comes only from the database (public.v_platform_counts, billing.plans). The names
// of the two directories are navigationMessages().links.recruitmentPartners and staffingPartners.
export const partnerNetworkMessages = defineMessages({
  en: {
    eyebrow: "Partner network",
    heading: "For recruitment and staffing companies",
    forPartnersLink: "How it works for partners",
    forPartnersLead: "List your company in the partner directories, where employers look for recruitment and staffing partners.",
    howItWorks: "How it works",
    getStarted: "Get started",
    recruitmentHeading: "Recruitment companies",
    recruitmentText: "List your company where employers look for recruitment partners, by country, occupation and industry.",
    staffingHeading: "Staffing companies",
    staffingText: "Show the workers you can supply, and where, so employers find you when they need staff.",
    employersHeading: "Find recruitment and staffing partners.",
    employersText:
      "Search the directories of recruitment companies and staffing companies by country, occupation, industry and language. Results are ordered by the filters they match; no company pays to rank higher.",
    directories: (recruitment: string, staffing: string) =>
      `Employers find listed companies in the partner directories: <recruitment>${recruitment}</recruitment> and <staffing>${staffing}</staffing>.`,
    laterPhase: "Workforce requirements and job orders come in a later phase.",
    jobOrders: "Employers publish workforce requirements, and listed companies find them as <link>job orders</link>.",
    recruitmentSignUp: "Sign up as a recruitment company",
    staffingSignUp: "Sign up as a staffing company",
    recruitmentBrowse: "See recruitment companies",
    staffingBrowse: "See staffing companies",
    steps: [
      { title: "Register", text: "Create a company account as a recruitment company or a staffing company." },
      {
        title: "Describe your company",
        text: "Add your company details, the countries you serve and the occupations and industries you work in.",
      },
      {
        title: "Get listed",
        text: "After a review of your company details, your profile appears in the partner directories that employers search.",
      },
    ],
  },
  lt: {
    eyebrow: "Partnerių tinklas",
    heading: "Įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms",
    forPartnersLink: "Kaip tai veikia partneriams",
    forPartnersLead: "Įtraukite savo įmonę į partnerių katalogus, kuriuose darbdaviai ieško įdarbinimo ir laikinojo įdarbinimo partnerių.",
    howItWorks: "Kaip tai veikia",
    getStarted: "Pradėkite",
    recruitmentHeading: "Įdarbinimo agentūros",
    recruitmentText: "Įtraukite savo įmonę ten, kur darbdaviai ieško įdarbinimo partnerių pagal šalį, profesiją ir sektorių.",
    staffingHeading: "Laikinojo įdarbinimo įmonės",
    staffingText: "Parodykite, kokių darbuotojų ir kur galite pasiūlyti, kad darbdaviai jus rastų, kai jiems reikia personalo.",
    employersHeading: "Raskite įdarbinimo ir laikinojo įdarbinimo partnerių.",
    employersText:
      "Ieškokite įdarbinimo agentūrų ir laikinojo įdarbinimo įmonių kataloguose pagal šalį, profesiją, sektorių ir kalbą. Rezultatai rikiuojami pagal atitinkamus filtrus; jokia įmonė nemoka už aukštesnę vietą.",
    directories: (recruitment: string, staffing: string) =>
      `Darbdaviai įtrauktas įmones randa partnerių kataloguose: <recruitment>${recruitment}</recruitment> ir <staffing>${staffing}</staffing>.`,
    laterPhase: "Darbo jėgos poreikiai ir darbo užsakymai atsiras vėlesniame etape.",
    jobOrders: "Darbdaviai skelbia darbo jėgos poreikius, o įtrauktos įmonės juos randa kaip <link>darbo užsakymus</link>.",
    recruitmentSignUp: "Registruotis kaip įdarbinimo agentūra",
    staffingSignUp: "Registruotis kaip laikinojo įdarbinimo įmonė",
    recruitmentBrowse: "Žiūrėti įdarbinimo agentūras",
    staffingBrowse: "Žiūrėti laikinojo įdarbinimo įmones",
    steps: [
      { title: "Užsiregistruokite", text: "Sukurkite įmonės paskyrą kaip įdarbinimo agentūra arba laikinojo įdarbinimo įmonė." },
      {
        title: "Aprašykite savo įmonę",
        text: "Nurodykite įmonės duomenis, šalis, kurias aptarnaujate, ir profesijas bei sektorius, kuriuose dirbate.",
      },
      {
        title: "Patekite į katalogą",
        text: "Peržiūrėjus jūsų įmonės duomenis, jūsų profilis atsiras partnerių kataloguose, kuriuose ieško darbdaviai.",
      },
    ],
  },
  ar: {
    eyebrow: "شبكة الشركاء",
    heading: "لشركات الاستقدام وشركات توريد العمالة",
    forPartnersLink: "كيف تعمل المنصة للشركاء",
    forPartnersLead: "أدرج شركتك في أدلة الشركاء، حيث يبحث أصحاب العمل عن شركاء الاستقدام وتوريد العمالة.",
    howItWorks: "كيف تعمل",
    getStarted: "ابدأ الآن",
    recruitmentHeading: "شركات الاستقدام",
    recruitmentText: "أدرج شركتك حيث يبحث أصحاب العمل عن شركاء الاستقدام حسب البلد والمهنة والقطاع.",
    staffingHeading: "شركات توريد العمالة",
    staffingText: "اعرض العمال الذين يمكنك توفيرهم وأين، ليجدك أصحاب العمل عندما يحتاجون إلى موظفين.",
    employersHeading: "اعثر على شركاء الاستقدام وتوريد العمالة.",
    employersText:
      "ابحث في أدلة شركات الاستقدام وشركات توريد العمالة حسب البلد والمهنة والقطاع واللغة. تُرتَّب النتائج حسب عوامل التصفية التي تطابقها، ولا تدفع أي شركة مقابل ترتيب أعلى.",
    directories: (recruitment: string, staffing: string) =>
      `يجد أصحاب العمل الشركات المدرجة في أدلة الشركاء: <recruitment>${recruitment}</recruitment> و<staffing>${staffing}</staffing>.`,
    laterPhase: "ستتوفر احتياجات القوى العاملة وطلبات العمالة في مرحلة لاحقة.",
    jobOrders: "ينشر أصحاب العمل احتياجاتهم من القوى العاملة، وتجدها الشركات المدرجة على شكل <link>طلبات عمالة</link>.",
    recruitmentSignUp: "أنشئ حسابًا كشركة استقدام",
    staffingSignUp: "أنشئ حسابًا كشركة توريد عمالة",
    recruitmentBrowse: "تصفّح شركات الاستقدام",
    staffingBrowse: "تصفّح شركات توريد العمالة",
    steps: [
      { title: "سجّل", text: "أنشئ حساب شركة بصفتك شركة استقدام أو شركة توريد عمالة." },
      { title: "عرّف بشركتك", text: "أضف بيانات شركتك والبلدان التي تخدمها والمهن والقطاعات التي تعمل فيها." },
      { title: "احصل على الإدراج", text: "بعد مراجعة بيانات شركتك، يظهر ملفك في أدلة الشركاء التي يبحث فيها أصحاب العمل." },
    ],
  },
  pl: {
    eyebrow: "Sieć partnerów",
    heading: "Dla agencji rekrutacyjnych i agencji pracy tymczasowej",
    forPartnersLink: "Jak to działa dla partnerów",
    forPartnersLead: "Dodaj swoją firmę do katalogów partnerów, w których pracodawcy szukają agencji rekrutacyjnych i agencji pracy tymczasowej.",
    howItWorks: "Jak to działa",
    getStarted: "Zacznij",
    recruitmentHeading: "Agencje rekrutacyjne",
    recruitmentText: "Pokaż swoją firmę tam, gdzie pracodawcy szukają partnerów rekrutacyjnych według kraju, zawodu i branży.",
    staffingHeading: "Agencje pracy tymczasowej",
    staffingText: "Pokaż, jakich pracowników i gdzie możesz zapewnić, aby pracodawcy znaleźli cię, gdy potrzebują personelu.",
    employersHeading: "Znajdź agencje rekrutacyjne i agencje pracy tymczasowej.",
    employersText:
      "Przeszukuj katalogi agencji rekrutacyjnych i agencji pracy tymczasowej według kraju, zawodu, branży i języka. Wyniki są uporządkowane według pasujących filtrów; żadna firma nie płaci za wyższą pozycję.",
    directories: (recruitment: string, staffing: string) =>
      `Pracodawcy znajdują firmy w katalogach partnerów: <recruitment>${recruitment}</recruitment> i <staffing>${staffing}</staffing>.`,
    laterPhase: "Zapotrzebowania kadrowe i zlecenia rekrutacyjne pojawią się w późniejszym etapie.",
    jobOrders: "Pracodawcy publikują zapotrzebowanie kadrowe, a firmy z katalogu znajdują je jako <link>zlecenia rekrutacyjne</link>.",
    recruitmentSignUp: "Zarejestruj się jako agencja rekrutacyjna",
    staffingSignUp: "Zarejestruj się jako agencja pracy tymczasowej",
    recruitmentBrowse: "Zobacz agencje rekrutacyjne",
    staffingBrowse: "Zobacz agencje pracy tymczasowej",
    steps: [
      { title: "Zarejestruj się", text: "Załóż konto firmowe jako agencja rekrutacyjna lub agencja pracy tymczasowej." },
      { title: "Opisz swoją firmę", text: "Dodaj dane firmy, kraje, które obsługujesz, oraz zawody i branże, w których działasz." },
      {
        title: "Pojaw się w katalogu",
        text: "Po weryfikacji danych firmy twój profil pojawi się w katalogach partnerów, które przeszukują pracodawcy.",
      },
    ],
  },
  cs: {
    eyebrow: "Partnerská síť",
    heading: "Pro náborové společnosti a agentury práce",
    forPartnersLink: "Jak to funguje pro partnery",
    forPartnersLead: "Zařaďte svou společnost do partnerských adresářů, kde zaměstnavatelé hledají náborové partnery a agentury práce.",
    howItWorks: "Jak to funguje",
    getStarted: "Začněte",
    recruitmentHeading: "Náborové společnosti",
    recruitmentText: "Zařaďte svou společnost tam, kde zaměstnavatelé hledají náborové partnery podle země, profese a odvětví.",
    staffingHeading: "Agentury práce",
    staffingText: "Ukažte, jaké pracovníky a kam můžete poskytnout, aby vás zaměstnavatelé našli, když potřebují personál.",
    employersHeading: "Najděte náborové partnery a agentury práce.",
    employersText:
      "Prohledávejte adresáře náborových společností a agentur práce podle země, profese, odvětví a jazyka. Výsledky jsou seřazeny podle filtrů, kterým odpovídají; žádná společnost si za vyšší pozici neplatí.",
    directories: (recruitment: string, staffing: string) =>
      `Zaměstnavatelé najdou zařazené společnosti v partnerských adresářích: <recruitment>${recruitment}</recruitment> a <staffing>${staffing}</staffing>.`,
    laterPhase: "Požadavky na pracovní sílu a náborové zakázky přijdou v pozdější fázi.",
    jobOrders: "Zaměstnavatelé zveřejňují požadavky na pracovní sílu a zařazené společnosti je najdou jako <link>náborové zakázky</link>.",
    recruitmentSignUp: "Zaregistrovat se jako náborová společnost",
    staffingSignUp: "Zaregistrovat se jako agentura práce",
    recruitmentBrowse: "Zobrazit náborové společnosti",
    staffingBrowse: "Zobrazit agentury práce",
    steps: [
      { title: "Zaregistrujte se", text: "Vytvořte si firemní účet jako náborová společnost nebo agentura práce." },
      {
        title: "Popište svou společnost",
        text: "Doplňte údaje o společnosti, země, které obsluhujete, a profese a odvětví, ve kterých působíte.",
      },
      {
        title: "Získejte zápis do adresáře",
        text: "Po kontrole údajů o společnosti se váš profil objeví v partnerských adresářích, které zaměstnavatelé prohledávají.",
      },
    ],
  },
  de: {
    eyebrow: "Partnernetzwerk",
    heading: "Für Personalvermittler und Zeitarbeitsunternehmen",
    forPartnersLink: "So funktioniert es für Partner",
    forPartnersLead:
      "Tragen Sie Ihr Unternehmen in die Partnerverzeichnisse ein, in denen Arbeitgeber nach Personalvermittlern und Zeitarbeitsunternehmen suchen.",
    howItWorks: "So funktioniert es",
    getStarted: "Jetzt starten",
    recruitmentHeading: "Personalvermittler",
    recruitmentText: "Präsentieren Sie Ihr Unternehmen dort, wo Arbeitgeber nach Personalvermittlern suchen: nach Land, Beruf und Branche.",
    staffingHeading: "Zeitarbeitsunternehmen",
    staffingText: "Zeigen Sie, welche Arbeitskräfte Sie wo bereitstellen können, damit Arbeitgeber Sie finden, wenn sie Personal brauchen.",
    employersHeading: "Finden Sie Personalvermittler und Zeitarbeitsunternehmen.",
    employersText:
      "Durchsuchen Sie die Verzeichnisse der Personalvermittler und Zeitarbeitsunternehmen nach Land, Beruf, Branche und Sprache. Die Ergebnisse sind nach den passenden Filtern sortiert; kein Unternehmen zahlt für eine bessere Platzierung.",
    directories: (recruitment: string, staffing: string) =>
      `Arbeitgeber finden gelistete Unternehmen in den Partnerverzeichnissen: <recruitment>${recruitment}</recruitment> und <staffing>${staffing}</staffing>.`,
    laterPhase: "Personalbedarfe und Personalaufträge folgen in einer späteren Phase.",
    jobOrders: "Arbeitgeber veröffentlichen ihren Personalbedarf, und gelistete Unternehmen finden ihn als <link>Personalaufträge</link>.",
    recruitmentSignUp: "Als Personalvermittler registrieren",
    staffingSignUp: "Als Zeitarbeitsunternehmen registrieren",
    recruitmentBrowse: "Personalvermittler ansehen",
    staffingBrowse: "Zeitarbeitsunternehmen ansehen",
    steps: [
      { title: "Registrieren", text: "Legen Sie ein Unternehmenskonto als Personalvermittler oder Zeitarbeitsunternehmen an." },
      {
        title: "Unternehmen beschreiben",
        text: "Ergänzen Sie Ihre Unternehmensdaten, die Länder, die Sie bedienen, und die Berufe und Branchen, in denen Sie tätig sind.",
      },
      {
        title: "Gelistet werden",
        text: "Nach einer Prüfung Ihrer Unternehmensdaten erscheint Ihr Profil in den Partnerverzeichnissen, die Arbeitgeber durchsuchen.",
      },
    ],
  },
});
