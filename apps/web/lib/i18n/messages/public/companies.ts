import { defineMessages, plural } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";

// The Find companies page and the public company page of an employer (FR-K5). The names of countries and industries are
// given in the page's language by the page; in Lithuanian, Polish, Czech and German a country stands alone after a label.
export const companyMessages = defineMessages({
  en: {
    find: {
      title: "Find companies",
      lead: "Recruitment and staffing companies on a paid partner plan find employers that need workers: employers with a public company page and open job orders, by destination country, industry, occupation and number of workers.",
      findEmployers: "Find employers",
      findEmployersFor: (name: string) => `Find employers for <name>${name}</name>`,
      partnersOnly: "Find Employers is for recruitment and staffing companies listed in the partner directories.",
      signInOrRegister: "Sign in with your recruitment or staffing company to find employers, or register your company.",
      signUpAsPartner: "Sign up as a recruitment or staffing company",
      whatTheSearchShows: "What the search shows",
      searchShows:
        "Employers that publish a company page, with their public vacancies, and the open job orders that fit the countries a company serves and the occupations it lists. Destination and industry filters come with every paid partner plan; occupation, number of workers and saved searches with Professional and Enterprise.",
      ordering: "Results are ordered by the latest activity of each employer, newest first. No employer pays to appear higher.",
      notNamedHeading: "Employers that are not named",
      notNamed: (label: string) =>
        `An employer may publish a job order without its name. The job order is then listed on its own as “${label}”, with the industry and the destination, and never next to the employer’s company page.`,
      contactOnlyByResponse: "Companies contact employers only by responding to a job order, never by email or phone from the search.",
    },
    page: {
      editPage: "Edit page",
      reportCompany: "Report company",
      notAvailableTitle: "Page not available",
      notAvailable: "This company page is not available",
      basedInLabel: "Based in",
      basedIn: (country: string) => `Based in ${country}`,
      industry: "Industry",
      website: "Website",
      aboutTheCompany: "About the company",
      openVacancies: "Open vacancies",
      noOpenVacancies: "No open vacancies right now",
      checkBackSoon: "Check back soon.",
      newestVacancies: (shown: number, total: number) => `The ${formatCount(shown, "en")} newest of ${formatCount(total, "en")} open vacancies.`,
      place: (city: string, country: string) => `${city}, ${country}`,
      posted: (date: string) => `Posted <date>${date}</date>`,
      jobOrders: "Job orders",
      jobOrdersForPartner:
        "Workforce requirements this company published for recruitment and staffing companies. Open one to see whether your company can respond.",
      jobOrdersForVisitor:
        "Workforce requirements this company published for recruitment and staffing companies, who see the details when signed in.",
      newestJobOrders: (shown: number, total: number) => `The ${formatCount(shown, "en")} newest of ${formatCount(total, "en")} job orders.`,
      jobOrderLine: (count: number, date: string) =>
        `<count>${formatCount(count, "en")}</count> ${plural("en", count, { one: "worker", other: "workers" })} · Published <date>${date}</date>`,
    },
  },
  lt: {
    find: {
      title: "Rasti įmonių",
      lead: "Įdarbinimo agentūros ir laikinojo įdarbinimo įmonės, turinčios mokamą partnerio planą, randa darbdavių, kuriems reikia darbuotojų: darbdavių su viešu įmonės puslapiu ir atvirais darbo užsakymais, pagal paskirties šalį, sektorių, profesiją ir darbuotojų skaičių.",
      findEmployers: "Rasti darbdavių",
      findEmployersFor: (name: string) => `Rasti darbdavių įmonei <name>${name}</name>`,
      partnersOnly: "Darbdavių paieška skirta įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms, įtrauktoms į partnerių katalogus.",
      signInOrRegister: "Prisijunkite su savo įdarbinimo agentūra ar laikinojo įdarbinimo įmone, kad rastumėte darbdavių, arba užregistruokite savo įmonę.",
      signUpAsPartner: "Užsiregistruoti kaip įdarbinimo agentūra ar laikinojo įdarbinimo įmonė",
      whatTheSearchShows: "Ką rodo paieška",
      searchShows:
        "Darbdavius, kurie skelbia įmonės puslapį, su jų viešais darbo skelbimais, ir atvirus darbo užsakymus, atitinkančius šalis, kurias įmonė aptarnauja, ir profesijas, kurias ji nurodo. Paskirties šalies ir sektoriaus filtrai yra kiekviename mokamame partnerio plane; profesija, darbuotojų skaičius ir išsaugotos paieškos – planuose Professional ir Enterprise.",
      ordering: "Rezultatai rikiuojami pagal naujausią kiekvieno darbdavio veiklą, naujausi pirmi. Joks darbdavys nemoka už aukštesnę vietą.",
      notNamedHeading: "Neįvardyti darbdaviai",
      notNamed: (label: string) =>
        `Darbdavys gali paskelbti darbo užsakymą nenurodydamas savo pavadinimo. Tada darbo užsakymas rodomas atskirai kaip „${label}“, su sektoriumi ir paskirties šalimi, ir niekada šalia darbdavio įmonės puslapio.`,
      contactOnlyByResponse: "Įmonės susisiekia su darbdaviais tik atsakydamos į darbo užsakymą, niekada el. paštu ar telefonu iš paieškos.",
    },
    page: {
      editPage: "Redaguoti puslapį",
      reportCompany: "Pranešti apie įmonę",
      notAvailableTitle: "Puslapis nepasiekiamas",
      notAvailable: "Šis įmonės puslapis nepasiekiamas",
      basedInLabel: "Būstinė",
      basedIn: (country: string) => `Būstinė: ${country}`,
      industry: "Sektorius",
      website: "Svetainė",
      aboutTheCompany: "Apie įmonę",
      openVacancies: "Laisvos darbo vietos",
      noOpenVacancies: "Šiuo metu laisvų darbo vietų nėra",
      checkBackSoon: "Užsukite netrukus.",
      newestVacancies: (shown: number, total: number) => `Naujausios laisvos darbo vietos: ${formatCount(shown, "lt")} iš ${formatCount(total, "lt")}.`,
      place: (city: string, country: string) => `${city}, ${country}`,
      posted: (date: string) => `Paskelbta <date>${date}</date>`,
      jobOrders: "Darbo užsakymai",
      jobOrdersForPartner:
        "Darbo jėgos poreikiai, kuriuos ši įmonė paskelbė įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms. Atidarykite, kad pamatytumėte, ar jūsų įmonė gali atsakyti.",
      jobOrdersForVisitor:
        "Darbo jėgos poreikiai, kuriuos ši įmonė paskelbė įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms; jos mato išsamią informaciją prisijungusios.",
      newestJobOrders: (shown: number, total: number) => `Naujausi darbo užsakymai: ${formatCount(shown, "lt")} iš ${formatCount(total, "lt")}.`,
      jobOrderLine: (count: number, date: string) =>
        `<count>${formatCount(count, "lt")}</count> ${plural("lt", count, { one: "darbuotojas", few: "darbuotojai", many: "darbuotojo", other: "darbuotojų" })} · Paskelbta <date>${date}</date>`,
    },
  },
  ar: {
    find: {
      title: "ابحث عن شركات",
      lead: "تجد شركات الاستقدام وشركات توريد العمالة المشتركة في باقة شركاء مدفوعة أصحاب العمل الذين يحتاجون إلى عمال: أصحاب عمل لديهم صفحة شركة عامة وطلبات عمالة مفتوحة، حسب بلد الوجهة والقطاع والمهنة وعدد العمال.",
      findEmployers: "ابحث عن أصحاب عمل",
      findEmployersFor: (name: string) => `ابحث عن أصحاب عمل لـ <name>${name}</name>`,
      partnersOnly: "البحث عن أصحاب العمل مخصص لشركات الاستقدام وشركات توريد العمالة المدرجة في أدلة الشركاء.",
      signInOrRegister: "سجّل الدخول بحساب شركة الاستقدام أو شركة توريد العمالة الخاصة بك للعثور على أصحاب عمل، أو سجّل شركتك.",
      signUpAsPartner: "أنشئ حسابًا كشركة استقدام أو شركة توريد عمالة",
      whatTheSearchShows: "ما يعرضه البحث",
      searchShows:
        "أصحاب العمل الذين ينشرون صفحة شركة مع وظائفهم الشاغرة العامة، وطلبات العمالة المفتوحة التي تناسب البلدان التي تخدمها الشركة والمهن التي تدرجها. تتوفر فلاتر الوجهة والقطاع في كل باقة شركاء مدفوعة، أما المهنة وعدد العمال وعمليات البحث المحفوظة ففي باقتي Professional وEnterprise.",
      ordering: "تُرتَّب النتائج حسب آخر نشاط لكل صاحب عمل، الأحدث أولًا. لا يدفع أي صاحب عمل ليظهر في مرتبة أعلى.",
      notNamedHeading: "أصحاب عمل غير مسمَّين",
      notNamed: (label: string) =>
        `يمكن لصاحب العمل نشر طلب عمالة دون ذكر اسمه. عندها يُدرج طلب العمالة وحده باسم «${label}» مع القطاع والوجهة، ولا يظهر أبدًا بجانب صفحة شركة صاحب العمل.`,
      contactOnlyByResponse: "تتواصل الشركات مع أصحاب العمل فقط بتقديم عرض على طلب عمالة، ولا تتواصل أبدًا عبر البريد الإلكتروني أو الهاتف من البحث.",
    },
    page: {
      editPage: "تعديل الصفحة",
      reportCompany: "الإبلاغ عن الشركة",
      notAvailableTitle: "الصفحة غير متاحة",
      notAvailable: "صفحة الشركة هذه غير متاحة",
      basedInLabel: "المقر",
      basedIn: (country: string) => `مقرها في ${country}`,
      industry: "القطاع",
      website: "الموقع الإلكتروني",
      aboutTheCompany: "عن الشركة",
      openVacancies: "الوظائف الشاغرة",
      noOpenVacancies: "لا توجد وظائف شاغرة حاليًا",
      checkBackSoon: "عُد قريبًا.",
      newestVacancies: (shown: number, total: number) => `أحدث الوظائف الشاغرة: ${formatCount(shown, "ar")} من أصل ${formatCount(total, "ar")}.`,
      place: (city: string, country: string) => `${city}، ${country}`,
      posted: (date: string) => `نُشرت في <date>${date}</date>`,
      jobOrders: "طلبات العمالة",
      jobOrdersForPartner: "احتياجات من القوى العاملة نشرتها هذه الشركة لشركات الاستقدام وشركات توريد العمالة. افتح أحدها لترى إن كان بإمكان شركتك تقديم عرض.",
      jobOrdersForVisitor: "احتياجات من القوى العاملة نشرتها هذه الشركة لشركات الاستقدام وشركات توريد العمالة، التي ترى التفاصيل بعد تسجيل الدخول.",
      newestJobOrders: (shown: number, total: number) => `أحدث طلبات العمالة: ${formatCount(shown, "ar")} من أصل ${formatCount(total, "ar")}.`,
      jobOrderLine: (count: number, date: string) =>
        `<count>${formatCount(count, "ar")}</count> ${plural("ar", count, { zero: "عامل", one: "عامل", two: "عاملان", few: "عمال", many: "عاملًا", other: "عامل" })} · نُشر في <date>${date}</date>`,
    },
  },
  pl: {
    find: {
      title: "Znajdź firmy",
      lead: "Agencje rekrutacyjne i agencje pracy tymczasowej z płatnym planem partnerskim znajdują pracodawców, którzy potrzebują pracowników: pracodawców z publiczną stroną firmy i otwartymi zleceniami rekrutacyjnymi, według kraju docelowego, branży, zawodu i liczby pracowników.",
      findEmployers: "Znajdź pracodawców",
      findEmployersFor: (name: string) => `Znajdź pracodawców dla firmy <name>${name}</name>`,
      partnersOnly: "Wyszukiwanie pracodawców jest dla agencji rekrutacyjnych i agencji pracy tymczasowej wpisanych do katalogów partnerów.",
      signInOrRegister: "Zaloguj się kontem swojej agencji rekrutacyjnej lub agencji pracy tymczasowej, aby znaleźć pracodawców, albo zarejestruj swoją firmę.",
      signUpAsPartner: "Zarejestruj się jako agencja rekrutacyjna lub agencja pracy tymczasowej",
      whatTheSearchShows: "Co pokazuje wyszukiwanie",
      searchShows:
        "Pracodawców, którzy publikują stronę firmy, z ich publicznymi ofertami pracy, oraz otwarte zlecenia rekrutacyjne pasujące do krajów, które obsługuje firma, i zawodów, które podaje. Filtry kraju docelowego i branży są w każdym płatnym planie partnerskim; zawód, liczba pracowników i zapisane wyszukiwania w planach Professional i Enterprise.",
      ordering: "Wyniki są uporządkowane według ostatniej aktywności każdego pracodawcy, od najnowszej. Żaden pracodawca nie płaci za wyższą pozycję.",
      notNamedHeading: "Pracodawcy bez nazwy",
      notNamed: (label: string) =>
        `Pracodawca może opublikować zlecenie rekrutacyjne bez swojej nazwy. Zlecenie jest wtedy wyświetlane osobno jako „${label}”, z branżą i krajem docelowym, i nigdy obok strony firmy pracodawcy.`,
      contactOnlyByResponse: "Firmy kontaktują się z pracodawcami wyłącznie, odpowiadając na zlecenie rekrutacyjne, nigdy e-mailem ani telefonicznie z wyszukiwania.",
    },
    page: {
      editPage: "Edytuj stronę",
      reportCompany: "Zgłoś firmę",
      notAvailableTitle: "Strona niedostępna",
      notAvailable: "Ta strona firmy jest niedostępna",
      basedInLabel: "Siedziba",
      basedIn: (country: string) => `Siedziba: ${country}`,
      industry: "Branża",
      website: "Strona internetowa",
      aboutTheCompany: "O firmie",
      openVacancies: "Aktualne oferty pracy",
      noOpenVacancies: "Obecnie brak aktualnych ofert pracy",
      checkBackSoon: "Zajrzyj tu wkrótce.",
      newestVacancies: (shown: number, total: number) => `Najnowsze oferty pracy: ${formatCount(shown, "pl")} z ${formatCount(total, "pl")}.`,
      place: (city: string, country: string) => `${city}, ${country}`,
      posted: (date: string) => `Opublikowano <date>${date}</date>`,
      jobOrders: "Zlecenia rekrutacyjne",
      jobOrdersForPartner:
        "Zapotrzebowanie na pracowników, które ta firma opublikowała dla agencji rekrutacyjnych i agencji pracy tymczasowej. Otwórz zlecenie, aby sprawdzić, czy Twoja firma może odpowiedzieć.",
      jobOrdersForVisitor:
        "Zapotrzebowanie na pracowników, które ta firma opublikowała dla agencji rekrutacyjnych i agencji pracy tymczasowej; szczegóły widzą po zalogowaniu.",
      newestJobOrders: (shown: number, total: number) => `Najnowsze zlecenia rekrutacyjne: ${formatCount(shown, "pl")} z ${formatCount(total, "pl")}.`,
      jobOrderLine: (count: number, date: string) =>
        `<count>${formatCount(count, "pl")}</count> ${plural("pl", count, { one: "pracownik", few: "pracowników", many: "pracowników", other: "pracownika" })} · Opublikowano <date>${date}</date>`,
    },
  },
  cs: {
    find: {
      title: "Najít společnosti",
      lead: "Náborové společnosti a agentury práce s placeným partnerským tarifem najdou zaměstnavatele, kteří potřebují pracovníky: zaměstnavatele s veřejnou stránkou společnosti a otevřenými náborovými zakázkami, podle cílové země, odvětví, profese a počtu pracovníků.",
      findEmployers: "Najít zaměstnavatele",
      findEmployersFor: (name: string) => `Najít zaměstnavatele pro společnost <name>${name}</name>`,
      partnersOnly: "Hledání zaměstnavatelů je určeno náborovým společnostem a agenturám práce uvedeným v adresářích partnerů.",
      signInOrRegister: "Přihlaste se účtem své náborové společnosti nebo agentury práce a najděte zaměstnavatele, nebo svou společnost zaregistrujte.",
      signUpAsPartner: "Zaregistrovat se jako náborová společnost nebo agentura práce",
      whatTheSearchShows: "Co hledání zobrazuje",
      searchShows:
        "Zaměstnavatele, kteří zveřejňují stránku společnosti, s jejich veřejnými nabídkami práce, a otevřené náborové zakázky, které odpovídají zemím, jež společnost obsluhuje, a profesím, které uvádí. Filtry cílové země a odvětví má každý placený partnerský tarif; profesi, počet pracovníků a uložená hledání tarify Professional a Enterprise.",
      ordering: "Výsledky jsou seřazeny podle poslední aktivity každého zaměstnavatele, od nejnovější. Žádný zaměstnavatel neplatí za vyšší pozici.",
      notNamedHeading: "Zaměstnavatelé bez uvedeného jména",
      notNamed: (label: string) =>
        `Zaměstnavatel může zveřejnit náborovou zakázku bez svého jména. Zakázka se pak zobrazuje samostatně jako „${label}“, s odvětvím a cílovou zemí, a nikdy vedle stránky společnosti zaměstnavatele.`,
      contactOnlyByResponse: "Společnosti kontaktují zaměstnavatele pouze nabídkou na náborovou zakázku, nikdy e-mailem ani telefonem z hledání.",
    },
    page: {
      editPage: "Upravit stránku",
      reportCompany: "Nahlásit společnost",
      notAvailableTitle: "Stránka není dostupná",
      notAvailable: "Tato stránka společnosti není dostupná",
      basedInLabel: "Sídlo",
      basedIn: (country: string) => `Sídlo: ${country}`,
      industry: "Odvětví",
      website: "Web",
      aboutTheCompany: "O společnosti",
      openVacancies: "Volná místa",
      noOpenVacancies: "Momentálně žádná volná místa",
      checkBackSoon: "Podívejte se sem brzy znovu.",
      newestVacancies: (shown: number, total: number) => `Nejnovější volná místa: ${formatCount(shown, "cs")} z ${formatCount(total, "cs")}.`,
      place: (city: string, country: string) => `${city}, ${country}`,
      posted: (date: string) => `Zveřejněno <date>${date}</date>`,
      jobOrders: "Náborové zakázky",
      jobOrdersForPartner:
        "Požadavky na pracovní sílu, které tato společnost zveřejnila pro náborové společnosti a agentury práce. Otevřete zakázku a zjistěte, zda na ni vaše společnost může odpovědět.",
      jobOrdersForVisitor:
        "Požadavky na pracovní sílu, které tato společnost zveřejnila pro náborové společnosti a agentury práce; podrobnosti uvidí po přihlášení.",
      newestJobOrders: (shown: number, total: number) => `Nejnovější náborové zakázky: ${formatCount(shown, "cs")} z ${formatCount(total, "cs")}.`,
      jobOrderLine: (count: number, date: string) =>
        `<count>${formatCount(count, "cs")}</count> ${plural("cs", count, { one: "pracovník", few: "pracovníci", many: "pracovníka", other: "pracovníků" })} · Zveřejněno <date>${date}</date>`,
    },
  },
  de: {
    find: {
      title: "Unternehmen finden",
      lead: "Personalvermittler und Zeitarbeitsunternehmen mit einem kostenpflichtigen Partnertarif finden Arbeitgeber, die Arbeitskräfte brauchen: Arbeitgeber mit einer öffentlichen Unternehmensseite und offenen Personalaufträgen, nach Zielland, Branche, Beruf und Anzahl der Arbeitskräfte.",
      findEmployers: "Arbeitgeber finden",
      findEmployersFor: (name: string) => `Arbeitgeber finden für <name>${name}</name>`,
      partnersOnly: "Die Arbeitgebersuche ist für Personalvermittler und Zeitarbeitsunternehmen, die in den Partnerverzeichnissen gelistet sind.",
      signInOrRegister: "Melden Sie sich mit Ihrem Personalvermittler oder Zeitarbeitsunternehmen an, um Arbeitgeber zu finden, oder registrieren Sie Ihr Unternehmen.",
      signUpAsPartner: "Als Personalvermittler oder Zeitarbeitsunternehmen registrieren",
      whatTheSearchShows: "Was die Suche zeigt",
      searchShows:
        "Arbeitgeber, die eine Unternehmensseite veröffentlichen, mit ihren öffentlichen Stellen, und die offenen Personalaufträge, die zu den Ländern passen, die ein Unternehmen bedient, und zu den Berufen, die es angibt. Filter nach Zielland und Branche gibt es in jedem kostenpflichtigen Partnertarif; Beruf, Anzahl der Arbeitskräfte und gespeicherte Suchen in Professional und Enterprise.",
      ordering: "Die Ergebnisse sind nach der letzten Aktivität jedes Arbeitgebers sortiert, die neueste zuerst. Kein Arbeitgeber zahlt für eine höhere Position.",
      notNamedHeading: "Arbeitgeber ohne Namen",
      notNamed: (label: string) =>
        `Ein Arbeitgeber kann einen Personalauftrag ohne seinen Namen veröffentlichen. Der Personalauftrag wird dann für sich als „${label}“ angezeigt, mit Branche und Zielland, und nie neben der Unternehmensseite des Arbeitgebers.`,
      contactOnlyByResponse: "Unternehmen kontaktieren Arbeitgeber nur über ein Angebot auf einen Personalauftrag, nie per E-Mail oder Telefon aus der Suche.",
    },
    page: {
      editPage: "Seite bearbeiten",
      reportCompany: "Unternehmen melden",
      notAvailableTitle: "Seite nicht verfügbar",
      notAvailable: "Diese Unternehmensseite ist nicht verfügbar",
      basedInLabel: "Sitz",
      basedIn: (country: string) => `Sitz: ${country}`,
      industry: "Branche",
      website: "Website",
      aboutTheCompany: "Über das Unternehmen",
      openVacancies: "Offene Stellen",
      noOpenVacancies: "Derzeit keine offenen Stellen",
      checkBackSoon: "Schauen Sie bald wieder vorbei.",
      newestVacancies: (shown: number, total: number) => `Die neuesten offenen Stellen: ${formatCount(shown, "de")} von ${formatCount(total, "de")}.`,
      place: (city: string, country: string) => `${city}, ${country}`,
      posted: (date: string) => `Veröffentlicht am <date>${date}</date>`,
      jobOrders: "Personalaufträge",
      jobOrdersForPartner:
        "Bedarf an Arbeitskräften, den dieses Unternehmen für Personalvermittler und Zeitarbeitsunternehmen veröffentlicht hat. Öffnen Sie einen Auftrag, um zu sehen, ob Ihr Unternehmen ein Angebot abgeben kann.",
      jobOrdersForVisitor:
        "Bedarf an Arbeitskräften, den dieses Unternehmen für Personalvermittler und Zeitarbeitsunternehmen veröffentlicht hat; diese sehen die Details nach der Anmeldung.",
      newestJobOrders: (shown: number, total: number) => `Die neuesten Personalaufträge: ${formatCount(shown, "de")} von ${formatCount(total, "de")}.`,
      jobOrderLine: (count: number, date: string) =>
        `<count>${formatCount(count, "de")}</count> ${plural("de", count, { one: "Arbeitskraft", other: "Arbeitskräfte" })} · Veröffentlicht am <date>${date}</date>`,
    },
  },
});
