import { defineMessages } from "@/lib/i18n/messages";

// The public Find Workers page: what the search is, who may use it, what a card shows and how the search stays fair.
export const findWorkersPublicMessages = defineMessages({
  en: {
    title: "Find workers",
    lead: "Employers, and recruitment and staffing companies, on a paid plan search workers who chose to be found: by occupation, the country they live in, the countries they want to work in, languages, experience and availability.",
    searchHeading: "Search workers",
    findWorkersFor: (name: string) => `Find workers for <name>${name}</name>`,
    workerNote: "Find Workers is for companies. You decide whether companies can find you.",
    inPassport: "Find Workers in your passport",
    otherNote: "Find Workers is for members of employers and of recruitment and staffing companies.",
    visitorNote: "Sign in with your company account to search workers, or see the plans that include Find Workers.",
    seePlans: "See the plans",
    cardHeading: "What a card shows",
    cardShows:
      "Each worker appears as a card: occupation, headline, skills, years of experience, languages, availability, the country they live in, the countries they prefer and where they may work, and, only if the worker allows it, training, employment history and preferred industries.",
    cardNever:
      "A card never shows the worker’s name, photo, email address, phone number or documents, nor the names of past employers. A worker can stop being found at any time.",
    fairHeading: "Searching fairly",
    fairFilters:
      "Filters never use sensitive characteristics such as gender, age, nationality or religion. Searches are limited in number, and cards cannot be exported.",
    fairRules:
      "Where the rules of a worker’s country do not allow direct hiring for your destination, or ask for a licensed partner, the card says so and points to recruitment partners.",
  },
  lt: {
    title: "Rasti darbuotojų",
    lead: "Darbdaviai, įdarbinimo agentūros ir laikinojo įdarbinimo įmonės, turinčios mokamą planą, ieško darbuotojų, kurie pasirinko būti matomi: pagal profesiją, gyvenamąją šalį, šalis, kuriose nori dirbti, kalbas, patirtį ir galimybę pradėti darbą.",
    searchHeading: "Ieškoti darbuotojų",
    findWorkersFor: (name: string) => `Ieškoti darbuotojų: <name>${name}</name>`,
    workerNote: "Darbuotojų paieška skirta įmonėms. Jūs sprendžiate, ar įmonės gali jus rasti.",
    inPassport: "Darbuotojų paieška jūsų pase",
    otherNote: "Darbuotojų paieška skirta darbdavių, įdarbinimo agentūrų ir laikinojo įdarbinimo įmonių nariams.",
    visitorNote: "Prisijunkite su įmonės paskyra, kad galėtumėte ieškoti darbuotojų, arba peržiūrėkite planus, kuriuose yra darbuotojų paieška.",
    seePlans: "Peržiūrėti planus",
    cardHeading: "Ką rodo kortelė",
    cardShows:
      "Kiekvienas darbuotojas rodomas kaip kortelė: profesija, antraštė, įgūdžiai, patirties metai, kalbos, galimybė pradėti darbą, gyvenamoji šalis, pageidaujamos šalys ir šalys, kuriose jis gali dirbti, o tik darbuotojui leidus – mokymai, darbo istorija ir pageidaujami sektoriai.",
    cardNever:
      "Kortelėje niekada nerodomas darbuotojo vardas, nuotrauka, el. pašto adresas, telefono numeris ar dokumentai, taip pat buvusių darbdavių pavadinimai. Darbuotojas bet kada gali nustoti būti matomas.",
    fairHeading: "Sąžininga paieška",
    fairFilters:
      "Filtruose niekada nenaudojamos jautrios savybės, tokios kaip lytis, amžius, pilietybė ar religija. Paieškų skaičius ribojamas, o kortelių eksportuoti negalima.",
    fairRules:
      "Jei darbuotojo šalies taisyklės neleidžia tiesiogiai įdarbinti jūsų paskirties šalyje arba reikalauja licencijuoto partnerio, kortelėje tai nurodoma ir pateikiama nuoroda į įdarbinimo partnerius.",
  },
  ar: {
    title: "ابحث عن عمال",
    lead: "يبحث أصحاب العمل وشركات الاستقدام وشركات توريد العمالة المشتركون في باقة مدفوعة عن العمال الذين اختاروا أن يُعثر عليهم: حسب المهنة وبلد الإقامة والدول التي يرغبون في العمل فيها واللغات والخبرة والتوفر.",
    searchHeading: "ابحث في العمال",
    findWorkersFor: (name: string) => `ابحث عن عمال لـ <name>${name}</name>`,
    workerNote: "البحث عن عمال مخصص للشركات. أنت تقرر ما إذا كان بإمكان الشركات العثور عليك.",
    inPassport: "البحث عن عمال في جوازك",
    otherNote: "البحث عن عمال مخصص لأعضاء أصحاب العمل وشركات الاستقدام وشركات توريد العمالة.",
    visitorNote: "سجّل الدخول بحساب شركتك للبحث عن عمال، أو اطّلع على الباقات التي تشمل البحث عن عمال.",
    seePlans: "عرض الباقات",
    cardHeading: "ما تعرضه البطاقة",
    cardShows:
      "يظهر كل عامل في بطاقة: المهنة والعنوان التعريفي والمهارات وسنوات الخبرة واللغات والتوفر وبلد الإقامة والدول التي يفضلها والدول التي يحق له العمل فيها، وفقط إذا سمح العامل بذلك: التدريب والسجل الوظيفي والقطاعات المفضلة.",
    cardNever:
      "لا تعرض البطاقة أبدًا اسم العامل أو صورته أو بريده الإلكتروني أو رقم هاتفه أو مستنداته، ولا أسماء أصحاب العمل السابقين. يمكن للعامل التوقف عن الظهور في أي وقت.",
    fairHeading: "بحث منصف",
    fairFilters: "لا تستخدم عوامل التصفية أبدًا خصائص حساسة مثل الجنس أو العمر أو الجنسية أو الدين. عدد عمليات البحث محدود، ولا يمكن تصدير البطاقات.",
    fairRules:
      "عندما لا تسمح قواعد بلد العامل بالتوظيف المباشر إلى وجهتك، أو تشترط شريكًا مرخّصًا، توضح البطاقة ذلك وتوجّهك إلى شركاء الاستقدام.",
  },
  pl: {
    title: "Znajdź pracowników",
    lead: "Pracodawcy oraz agencje rekrutacyjne i agencje pracy tymczasowej z płatnym planem wyszukują pracowników, którzy zgodzili się być widoczni: według zawodu, kraju zamieszkania, krajów, w których chcą pracować, języków, doświadczenia i dostępności.",
    searchHeading: "Szukaj pracowników",
    findWorkersFor: (name: string) => `Znajdź pracowników dla: <name>${name}</name>`,
    workerNote: "Wyszukiwarka pracowników jest dla firm. To ty decydujesz, czy firmy mogą cię znaleźć.",
    inPassport: "Wyszukiwarka pracowników w twoim paszporcie",
    otherNote: "Wyszukiwarka pracowników jest dla członków pracodawców, agencji rekrutacyjnych i agencji pracy tymczasowej.",
    visitorNote: "Zaloguj się na konto firmy, aby wyszukiwać pracowników, albo zobacz plany obejmujące wyszukiwarkę pracowników.",
    seePlans: "Zobacz plany",
    cardHeading: "Co pokazuje karta",
    cardShows:
      "Każdy pracownik jest widoczny jako karta: zawód, nagłówek, umiejętności, lata doświadczenia, języki, dostępność, kraj zamieszkania, preferowane kraje i kraje, w których może pracować, a tylko za zgodą pracownika także szkolenia, historia zatrudnienia i preferowane branże.",
    cardNever:
      "Karta nigdy nie pokazuje imienia i nazwiska pracownika, zdjęcia, adresu e-mail, numeru telefonu ani dokumentów, ani nazw poprzednich pracodawców. Pracownik może w każdej chwili przestać być widoczny.",
    fairHeading: "Uczciwe wyszukiwanie",
    fairFilters:
      "Filtry nigdy nie korzystają z cech wrażliwych, takich jak płeć, wiek, narodowość czy wyznanie. Liczba wyszukiwań jest ograniczona, a kart nie można eksportować.",
    fairRules:
      "Jeśli przepisy kraju pracownika nie pozwalają na bezpośrednie zatrudnienie w twoim kraju docelowym lub wymagają licencjonowanego partnera, karta o tym informuje i kieruje do partnerów rekrutacyjnych.",
  },
  cs: {
    title: "Najít pracovníky",
    lead: "Zaměstnavatelé, náborové společnosti a agentury práce s placeným tarifem vyhledávají pracovníky, kteří se rozhodli být k nalezení: podle povolání, země pobytu, zemí, kde chtějí pracovat, jazyků, praxe a dostupnosti.",
    searchHeading: "Hledat pracovníky",
    findWorkersFor: (name: string) => `Najít pracovníky pro: <name>${name}</name>`,
    workerNote: "Vyhledávání pracovníků je pro firmy. Vy rozhodujete, zda vás firmy mohou najít.",
    inPassport: "Vyhledávání pracovníků ve vašem pasu",
    otherNote: "Vyhledávání pracovníků je pro členy zaměstnavatelů, náborových společností a agentur práce.",
    visitorNote: "Přihlaste se firemním účtem a vyhledávejte pracovníky, nebo si prohlédněte tarify, které vyhledávání pracovníků zahrnují.",
    seePlans: "Zobrazit tarify",
    cardHeading: "Co karta ukazuje",
    cardShows:
      "Každý pracovník se zobrazuje jako karta: povolání, titulek, dovednosti, roky praxe, jazyky, dostupnost, země pobytu, preferované země a země, kde smí pracovat, a jen pokud to pracovník povolí, také školení, pracovní historie a preferovaná odvětví.",
    cardNever:
      "Karta nikdy neukazuje jméno pracovníka, fotografii, e-mail, telefonní číslo ani dokumenty, ani názvy dřívějších zaměstnavatelů. Pracovník může kdykoli přestat být k nalezení.",
    fairHeading: "Férové vyhledávání",
    fairFilters:
      "Filtry nikdy nepoužívají citlivé charakteristiky, jako je pohlaví, věk, státní příslušnost nebo náboženství. Počet vyhledávání je omezen a karty nelze exportovat.",
    fairRules:
      "Pokud pravidla země pracovníka neumožňují přímý nábor do vaší cílové země nebo vyžadují licencovaného partnera, karta to uvede a odkáže na náborové partnery.",
  },
  de: {
    title: "Arbeitskräfte finden",
    lead: "Arbeitgeber, Personalvermittler und Zeitarbeitsunternehmen mit einem kostenpflichtigen Tarif suchen Arbeitskräfte, die gefunden werden möchten: nach Beruf, Wohnsitzland, gewünschten Arbeitsländern, Sprachen, Erfahrung und Verfügbarkeit.",
    searchHeading: "Arbeitskräfte suchen",
    findWorkersFor: (name: string) => `Arbeitskräfte für <name>${name}</name> finden`,
    workerNote: "Die Arbeitskräftesuche ist für Unternehmen. Sie entscheiden, ob Unternehmen Sie finden können.",
    inPassport: "Arbeitskräftesuche in Ihrem Pass",
    otherNote: "Die Arbeitskräftesuche ist für Mitglieder von Arbeitgebern, Personalvermittlern und Zeitarbeitsunternehmen.",
    visitorNote: "Melden Sie sich mit Ihrem Unternehmenskonto an, um Arbeitskräfte zu suchen, oder sehen Sie sich die Tarife mit Arbeitskräftesuche an.",
    seePlans: "Tarife ansehen",
    cardHeading: "Was eine Karte zeigt",
    cardShows:
      "Jede Arbeitskraft erscheint als Karte: Beruf, Überschrift, Fähigkeiten, Jahre an Berufserfahrung, Sprachen, Verfügbarkeit, Wohnsitzland, bevorzugte Länder und Länder mit Arbeitserlaubnis sowie, nur wenn die Arbeitskraft es erlaubt, Weiterbildung, beruflicher Werdegang und bevorzugte Branchen.",
    cardNever:
      "Eine Karte zeigt nie Namen, Foto, E-Mail-Adresse, Telefonnummer oder Dokumente der Arbeitskraft und auch nicht die Namen früherer Arbeitgeber. Eine Arbeitskraft kann jederzeit aufhören, gefunden zu werden.",
    fairHeading: "Faire Suche",
    fairFilters:
      "Filter verwenden nie sensible Merkmale wie Geschlecht, Alter, Staatsangehörigkeit oder Religion. Die Zahl der Suchen ist begrenzt, und Karten können nicht exportiert werden.",
    fairRules:
      "Wenn die Regeln des Landes einer Arbeitskraft keine Direkteinstellung für Ihr Zielland erlauben oder einen lizenzierten Partner verlangen, sagt die Karte das und verweist auf Personalvermittler.",
  },
});
