import { defineMessages } from "@/lib/i18n/messages";

// The public page about job orders: what they are, who sees them, and the way in for each visitor. jobOrdersFor holds an
// empty <name></name> where the page puts the company's name; employerName takes the label of an unnamed employer and
// emailText the name of the notification setting.
export const jobOrdersInfoMessages = defineMessages({
  en: {
    title: "Job orders",
    lead: "Employers publish their workforce requirements as job orders, such as “Germany, 100 welders”, for recruitment and staffing companies that can supply the workers.",
    findHeading: "Find job orders",
    jobOrdersFor: "Job orders for <name></name>",
    employerPublishes: "Your company publishes job orders from its <link>workforce requirements</link>: choose the job order marketplace when you publish one.",
    forListed: "Job orders are for recruitment and staffing companies listed in the partner directories.",
    signInToSee: "Sign in with your recruitment or staffing company to see the job orders, or register your company.",
    signUpRecruitment: "Sign up as a recruitment company",
    signUpStaffing: "Sign up as a staffing company",
    whoSeesHeading: "Who sees a job order",
    whoSees:
      "Companies listed in the partner directories see every open job order. Those on a paid partner plan that serve its destination and list one of its occupations see it in full; the others see its title, destination and number of workers, with what to add to their profile.",
    newestFirst: "Job orders are newest first. No company pays to see a job order earlier or higher in the list.",
    nameHeading: "The employer’s name",
    employerName: (notNamed: string) =>
      `The employer chooses whether its name is shown. Otherwise the job order says “${notNamed}”, with the industry and the destination, until the employer invites a company or shortlists its response.`,
    emailHeading: "New job orders by email",
    emailText: (setting: string) =>
      `Owners and administrators of a listed company can switch on “${setting}” in their notification settings: one email for each new job order their company sees in full, up to a daily limit.`,
  },
  lt: {
    title: "Darbo užsakymai",
    lead: "Darbdaviai savo darbo jėgos poreikius skelbia kaip darbo užsakymus, pavyzdžiui, „Vokietija, 100 suvirintojų“, įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms, galinčioms pasiūlyti darbuotojų.",
    findHeading: "Raskite darbo užsakymus",
    jobOrdersFor: "Darbo užsakymai: <name></name>",
    employerPublishes:
      "Jūsų įmonė darbo užsakymus skelbia iš savo <link>darbo jėgos poreikių</link>: skelbdami poreikį pasirinkite darbo užsakymų rinką.",
    forListed: "Darbo užsakymai skirti įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms, įtrauktoms į partnerių katalogus.",
    signInToSee:
      "Prisijunkite su savo įdarbinimo agentūra ar laikinojo įdarbinimo įmone, kad matytumėte darbo užsakymus, arba užregistruokite savo įmonę.",
    signUpRecruitment: "Registruotis kaip įdarbinimo agentūra",
    signUpStaffing: "Registruotis kaip laikinojo įdarbinimo įmonė",
    whoSeesHeading: "Kas mato darbo užsakymą",
    whoSees:
      "Į partnerių katalogus įtrauktos įmonės mato visus atvirus darbo užsakymus. Įmonės su mokamu partnerio planu, aptarnaujančios jo paskirties šalį ir nurodžiusios vieną iš jo profesijų, mato jį visą; kitos mato jo pavadinimą, paskirties vietą ir darbuotojų skaičių bei tai, ką reikia papildyti profilyje.",
    newestFirst: "Naujausi darbo užsakymai rodomi pirmiau. Jokia įmonė nemoka, kad matytų darbo užsakymą anksčiau ar aukščiau sąraše.",
    nameHeading: "Darbdavio pavadinimas",
    employerName: (notNamed: string) =>
      `Darbdavys pasirenka, ar rodyti savo pavadinimą. Kitu atveju darbo užsakyme rašoma „${notNamed}“, nurodant sektorių ir paskirties vietą, kol darbdavys pakvies įmonę arba įtrauks jos atsakymą į trumpąjį sąrašą.`,
    emailHeading: "Nauji darbo užsakymai el. paštu",
    emailText: (setting: string) =>
      `Į katalogus įtrauktos įmonės savininkai ir administratoriai pranešimų nustatymuose gali įjungti „${setting}“: po vieną el. laišką apie kiekvieną naują darbo užsakymą, kurį jų įmonė mato visą, neviršijant dienos ribos.`,
  },
  ar: {
    title: "طلبات العمالة",
    lead: "ينشر أصحاب العمل احتياجاتهم من القوى العاملة كطلبات عمالة، مثل «ألمانيا، 100 لحّام»، لشركات الاستقدام وشركات توريد العمالة القادرة على توفير العمال.",
    findHeading: "ابحث عن طلبات العمالة",
    jobOrdersFor: "طلبات العمالة لشركة <name></name>",
    employerPublishes: "تنشر شركتك طلبات العمالة من <link>احتياجات القوى العاملة</link> لديها: اختر سوق طلبات العمالة عند نشر أحدها.",
    forListed: "طلبات العمالة مخصصة لشركات الاستقدام وشركات توريد العمالة المدرجة في أدلة الشركاء.",
    signInToSee: "سجّل الدخول بحساب شركة الاستقدام أو شركة توريد العمالة لرؤية طلبات العمالة، أو سجّل شركتك.",
    signUpRecruitment: "إنشاء حساب كشركة استقدام",
    signUpStaffing: "إنشاء حساب كشركة توريد عمالة",
    whoSeesHeading: "من يرى طلب العمالة",
    whoSees:
      "ترى الشركات المدرجة في أدلة الشركاء كل طلب عمالة مفتوح. والشركات المشتركة في باقة شريك مدفوعة التي تخدم وجهته وتقدم إحدى مهنه تراه كاملًا، أما الأخرى فترى عنوانه ووجهته وعدد العمال، مع ما يجب إضافته إلى ملفها.",
    newestFirst: "تُعرض أحدث طلبات العمالة أولًا. لا تدفع أي شركة لترى طلب عمالة في وقت أبكر أو في مرتبة أعلى في القائمة.",
    nameHeading: "اسم صاحب العمل",
    employerName: (notNamed: string) =>
      `يختار صاحب العمل ما إذا كان اسمه يظهر. وإلا يظهر في طلب العمالة «${notNamed}» مع القطاع والوجهة، إلى أن يدعو صاحب العمل شركةً أو يضيف عرضها إلى القائمة المختصرة.`,
    emailHeading: "طلبات العمالة الجديدة عبر البريد الإلكتروني",
    emailText: (setting: string) =>
      `يمكن لمالكي الشركة المدرجة ومسؤوليها تفعيل «${setting}» في إعدادات الإشعارات: رسالة بريد إلكتروني واحدة لكل طلب عمالة جديد تراه شركتهم كاملًا، حتى حد يومي.`,
  },
  pl: {
    title: "Zlecenia rekrutacyjne",
    lead: "Pracodawcy publikują swoje zapotrzebowania kadrowe jako zlecenia rekrutacyjne, na przykład „Niemcy, 100 spawaczy”, dla agencji rekrutacyjnych i agencji pracy tymczasowej, które mogą dostarczyć pracowników.",
    findHeading: "Znajdź zlecenia rekrutacyjne",
    jobOrdersFor: "Zlecenia rekrutacyjne: <name></name>",
    employerPublishes:
      "Twoja firma publikuje zlecenia rekrutacyjne ze swoich <link>zapotrzebowań kadrowych</link>: przy publikacji wybierz giełdę zleceń rekrutacyjnych.",
    forListed: "Zlecenia rekrutacyjne są przeznaczone dla agencji rekrutacyjnych i agencji pracy tymczasowej wpisanych do katalogów partnerów.",
    signInToSee:
      "Zaloguj się kontem swojej agencji rekrutacyjnej lub agencji pracy tymczasowej, aby zobaczyć zlecenia rekrutacyjne, albo zarejestruj swoją firmę.",
    signUpRecruitment: "Zarejestruj się jako agencja rekrutacyjna",
    signUpStaffing: "Zarejestruj się jako agencja pracy tymczasowej",
    whoSeesHeading: "Kto widzi zlecenie rekrutacyjne",
    whoSees:
      "Firmy wpisane do katalogów partnerów widzą każde otwarte zlecenie rekrutacyjne. Te z płatnym planem partnera, które obsługują jego kraj docelowy i wymieniają jeden z jego zawodów, widzą je w całości; pozostałe widzą tytuł, miejsce docelowe i liczbę pracowników oraz to, co dodać do profilu.",
    newestFirst: "Najnowsze zlecenia rekrutacyjne są na początku. Żadna firma nie płaci za to, by zobaczyć zlecenie wcześniej lub wyżej na liście.",
    nameHeading: "Nazwa pracodawcy",
    employerName: (notNamed: string) =>
      `Pracodawca decyduje, czy jego nazwa jest widoczna. W przeciwnym razie w zleceniu rekrutacyjnym widnieje „${notNamed}” wraz z branżą i miejscem docelowym, dopóki pracodawca nie zaprosi firmy lub nie umieści jej odpowiedzi na krótkiej liście.`,
    emailHeading: "Nowe zlecenia rekrutacyjne e-mailem",
    emailText: (setting: string) =>
      `Właściciele i administratorzy wpisanej firmy mogą włączyć „${setting}” w ustawieniach powiadomień: jeden e-mail o każdym nowym zleceniu, które ich firma widzi w całości, do dziennego limitu.`,
  },
  cs: {
    title: "Náborové zakázky",
    lead: "Zaměstnavatelé zveřejňují své požadavky na pracovní sílu jako náborové zakázky, například „Německo, 100 svářečů“, pro náborové společnosti a agentury práce, které mohou pracovníky dodat.",
    findHeading: "Najděte náborové zakázky",
    jobOrdersFor: "Náborové zakázky: <name></name>",
    employerPublishes:
      "Vaše společnost zveřejňuje náborové zakázky ze svých <link>požadavků na pracovní sílu</link>: při zveřejnění zvolte tržiště náborových zakázek.",
    forListed: "Náborové zakázky jsou určeny náborovým společnostem a agenturám práce uvedeným v adresářích partnerů.",
    signInToSee: "Přihlaste se za svou náborovou společnost nebo agenturu práce a uvidíte náborové zakázky, nebo svou společnost zaregistrujte.",
    signUpRecruitment: "Zaregistrovat se jako náborová společnost",
    signUpStaffing: "Zaregistrovat se jako agentura práce",
    whoSeesHeading: "Kdo vidí náborovou zakázku",
    whoSees:
      "Společnosti uvedené v adresářích partnerů vidí každou otevřenou náborovou zakázku. Ty s placeným tarifem pro partnery, které obsluhují její cílovou zemi a uvádějí jednu z jejích profesí, ji vidí celou; ostatní vidí název, místo určení a počet pracovníků a také to, co si mají doplnit do profilu.",
    newestFirst: "Nejnovější náborové zakázky jsou nahoře. Žádná společnost neplatí za to, aby zakázku viděla dříve nebo výše v seznamu.",
    nameHeading: "Název zaměstnavatele",
    employerName: (notNamed: string) =>
      `Zaměstnavatel si volí, zda se jeho název zobrazí. Jinak je v náborové zakázce uvedeno „${notNamed}“ spolu s odvětvím a místem určení, dokud zaměstnavatel společnost nepozve nebo nezařadí její nabídku do užšího výběru.`,
    emailHeading: "Nové náborové zakázky e-mailem",
    emailText: (setting: string) =>
      `Vlastníci a správci uvedené společnosti si mohou v nastavení oznámení zapnout „${setting}“: jeden e-mail za každou novou náborovou zakázku, kterou jejich společnost vidí celou, až do denního limitu.`,
  },
  de: {
    title: "Personalaufträge",
    lead: "Arbeitgeber veröffentlichen ihren Personalbedarf als Personalaufträge, etwa „Deutschland, 100 Schweißer“, für Personalvermittler und Zeitarbeitsunternehmen, die die Arbeitskräfte stellen können.",
    findHeading: "Personalaufträge finden",
    jobOrdersFor: "Personalaufträge für <name></name>",
    employerPublishes:
      "Ihr Unternehmen veröffentlicht Personalaufträge aus seinen <link>Personalbedarfen</link>: Wählen Sie beim Veröffentlichen den Marktplatz für Personalaufträge.",
    forListed: "Personalaufträge sind für Personalvermittler und Zeitarbeitsunternehmen, die in den Partnerverzeichnissen gelistet sind.",
    signInToSee:
      "Melden Sie sich mit Ihrem Personalvermittler oder Zeitarbeitsunternehmen an, um die Personalaufträge zu sehen, oder registrieren Sie Ihr Unternehmen.",
    signUpRecruitment: "Als Personalvermittler registrieren",
    signUpStaffing: "Als Zeitarbeitsunternehmen registrieren",
    whoSeesHeading: "Wer einen Personalauftrag sieht",
    whoSees:
      "Unternehmen, die in den Partnerverzeichnissen gelistet sind, sehen jeden offenen Personalauftrag. Unternehmen mit einem kostenpflichtigen Partner-Tarif, die sein Ziel bedienen und einen seiner Berufe angeben, sehen ihn vollständig; die anderen sehen Titel, Ziel und Anzahl der Arbeitskräfte sowie, was sie ihrem Profil hinzufügen müssen.",
    newestFirst: "Die neuesten Personalaufträge stehen oben. Kein Unternehmen zahlt dafür, einen Personalauftrag früher oder weiter oben in der Liste zu sehen.",
    nameHeading: "Der Name des Arbeitgebers",
    employerName: (notNamed: string) =>
      `Der Arbeitgeber entscheidet, ob sein Name angezeigt wird. Andernfalls steht im Personalauftrag „${notNamed}“ mit Branche und Ziel, bis der Arbeitgeber ein Unternehmen einlädt oder dessen Angebot in die engere Wahl nimmt.`,
    emailHeading: "Neue Personalaufträge per E-Mail",
    emailText: (setting: string) =>
      `Inhaber und Administratoren eines gelisteten Unternehmens können in ihren Benachrichtigungseinstellungen „${setting}“ einschalten: eine E-Mail für jeden neuen Personalauftrag, den ihr Unternehmen vollständig sieht, bis zu einem Tageslimit.`,
  },
});
