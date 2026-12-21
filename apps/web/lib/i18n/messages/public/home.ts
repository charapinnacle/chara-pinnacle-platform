import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";

const B = BRAND_NAME;

// The home page: the hero, the CHARA Passport, the live figures and the closing call. The passport facts say only what the
// code enforces: one profile (FR-B1), documents private and shared per application (FR-B3, FR-D1), the access log (FR-B5;
// repeated openings within seconds share one entry, so it does not say "every"), and that workers never pay (FR-G6).
export const homeMessages = defineMessages({
  en: {
    heading: "The Global Workforce Network",
    lead: "Connect with the people and companies that can build your workforce.",
    passport: {
      eyebrow: "CHARA Passport",
      title: "One professional profile. Multiple opportunities.",
      factsLabel: "What your CHARA Passport gives you",
      facts: [
        { title: "One profile for every application", text: "Describe your work once, then apply to any open vacancy without retyping it." },
        {
          title: "You decide who sees your documents",
          text: "Documents are private by default and shared only with the employer of an application you send.",
        },
        { title: "You see who opened them", text: "Your access log shows which organisation opened which document, and when." },
        { title: "Workers never pay", text: "Creating a profile, searching and applying are free." },
      ],
    },
    statistics: {
      heading: "Global Workforce Network",
      workers: "Workers",
      employers: "Employers",
      activeJobs: "Active jobs",
      countries: "Countries",
    },
    closing: {
      title: "Your Workforce. Your Network. One Platform.",
      join: `Join ${B}`,
      startHiring: "Start hiring",
    },
  },
  lt: {
    heading: "Pasaulinis darbo jėgos tinklas",
    lead: "Susisiekite su žmonėmis ir įmonėmis, kurie padės suburti jūsų darbuotojų komandą.",
    passport: {
      eyebrow: "CHARA Passport",
      title: "Vienas profesinis profilis. Daug galimybių.",
      factsLabel: "Ką jums suteikia CHARA Passport",
      facts: [
        {
          title: "Vienas profilis visoms paraiškoms",
          text: "Aprašykite savo darbo patirtį vieną kartą ir teikite paraiškas į bet kurį darbo skelbimą nieko neperrašydami.",
        },
        {
          title: "Jūs sprendžiate, kas mato jūsų dokumentus",
          text: "Dokumentai pagal numatytuosius nustatymus yra privatūs ir bendrinami tik su darbdaviu, kuriam pateikiate paraišką.",
        },
        { title: "Matote, kas juos atvėrė", text: "Prieigos žurnale matyti, kuri organizacija kurį dokumentą atvėrė ir kada." },
        { title: "Darbuotojai niekada nemoka", text: "Profilio sukūrimas, paieška ir paraiškų teikimas yra nemokami." },
      ],
    },
    statistics: {
      heading: "Pasaulinis darbo jėgos tinklas",
      workers: "Darbuotojai",
      employers: "Darbdaviai",
      activeJobs: "Aktyvūs darbo skelbimai",
      countries: "Šalys",
    },
    closing: {
      title: "Jūsų darbuotojai. Jūsų tinklas. Viena platforma.",
      join: `Junkitės prie ${B}`,
      startHiring: "Pradėti samdyti",
    },
  },
  ar: {
    heading: "شبكة القوى العاملة العالمية",
    lead: "تواصل مع الأشخاص والشركات القادرين على بناء قوتك العاملة.",
    passport: {
      eyebrow: "CHARA Passport",
      title: "ملف مهني واحد. فرص متعددة.",
      factsLabel: "ما يمنحك إياه CHARA Passport",
      facts: [
        { title: "ملف واحد لكل الطلبات", text: "صِف عملك مرة واحدة، ثم قدّم على أي وظيفة شاغرة دون إعادة كتابته." },
        { title: "أنت تقرر من يرى مستنداتك", text: "المستندات خاصة افتراضيًا، ولا تُشارك إلا مع صاحب العمل الذي ترسل إليه طلبك." },
        { title: "ترى من فتحها", text: "يُظهر سجل الوصول الخاص بك أي مؤسسة فتحت أي مستند ومتى." },
        { title: "العمال لا يدفعون أبدًا", text: "إنشاء الملف والبحث والتقديم مجانية." },
      ],
    },
    statistics: {
      heading: "شبكة القوى العاملة العالمية",
      workers: "العمال",
      employers: "أصحاب العمل",
      activeJobs: "الوظائف النشطة",
      countries: "البلدان",
    },
    closing: {
      title: "قوتك العاملة. شبكتك. منصة واحدة.",
      join: `انضم إلى ${B}`,
      startHiring: "ابدأ التوظيف",
    },
  },
  pl: {
    heading: "Globalna sieć pracy",
    lead: "Poznaj ludzi i firmy, które pomogą ci zbudować zespół.",
    passport: {
      eyebrow: "CHARA Passport",
      title: "Jeden profil zawodowy. Wiele możliwości.",
      factsLabel: "Co daje ci CHARA Passport",
      facts: [
        { title: "Jeden profil do każdej aplikacji", text: "Opisz swoją pracę raz, a potem aplikuj na dowolną ofertę bez ponownego wpisywania danych." },
        {
          title: "Ty decydujesz, kto widzi twoje dokumenty",
          text: "Dokumenty są domyślnie prywatne i udostępniane tylko pracodawcy, do którego wysyłasz aplikację.",
        },
        { title: "Widzisz, kto je otworzył", text: "Dziennik dostępu pokazuje, która organizacja otworzyła który dokument i kiedy." },
        { title: "Pracownicy nigdy nie płacą", text: "Tworzenie profilu, wyszukiwanie i aplikowanie są bezpłatne." },
      ],
    },
    statistics: {
      heading: "Globalna sieć pracy",
      workers: "Pracownicy",
      employers: "Pracodawcy",
      activeJobs: "Aktywne oferty pracy",
      countries: "Kraje",
    },
    closing: {
      title: "Twoi pracownicy. Twoja sieć. Jedna platforma.",
      join: `Dołącz do ${B}`,
      startHiring: "Zacznij zatrudniać",
    },
  },
  cs: {
    heading: "Globální síť pracovní síly",
    lead: "Spojte se s lidmi a společnostmi, které vám pomohou vybudovat tým.",
    passport: {
      eyebrow: "CHARA Passport",
      title: "Jeden profesní profil. Mnoho příležitostí.",
      factsLabel: "Co vám dává CHARA Passport",
      facts: [
        {
          title: "Jeden profil pro každou žádost",
          text: "Popište svou práci jednou a pak se ucházejte o jakoukoli volnou nabídku, aniž byste cokoli přepisovali.",
        },
        {
          title: "Vy rozhodujete, kdo uvidí vaše dokumenty",
          text: "Dokumenty jsou ve výchozím nastavení soukromé a sdílejí se jen se zaměstnavatelem, kterému pošlete žádost.",
        },
        { title: "Vidíte, kdo je otevřel", text: "Protokol přístupů ukazuje, která organizace otevřela který dokument a kdy." },
        { title: "Pracovníci nikdy neplatí", text: "Vytvoření profilu, hledání i podávání žádostí jsou zdarma." },
      ],
    },
    statistics: {
      heading: "Globální síť pracovní síly",
      workers: "Pracovníci",
      employers: "Zaměstnavatelé",
      activeJobs: "Aktivní nabídky práce",
      countries: "Země",
    },
    closing: {
      title: "Vaše pracovní síla. Vaše síť. Jedna platforma.",
      join: `Připojte se k ${B}`,
      startHiring: "Začněte nabírat",
    },
  },
  de: {
    heading: "Das globale Arbeitskräftenetzwerk",
    lead: "Vernetzen Sie sich mit den Menschen und Unternehmen, die Ihre Belegschaft aufbauen können.",
    passport: {
      eyebrow: "CHARA Passport",
      title: "Ein Berufsprofil. Viele Möglichkeiten.",
      factsLabel: "Was Ihnen Ihr CHARA Passport bietet",
      facts: [
        {
          title: "Ein Profil für jede Bewerbung",
          text: "Beschreiben Sie Ihre Arbeit einmal und bewerben Sie sich dann auf jede offene Stelle, ohne alles neu einzugeben.",
        },
        {
          title: "Sie entscheiden, wer Ihre Dokumente sieht",
          text: "Dokumente sind standardmäßig privat und werden nur mit dem Arbeitgeber geteilt, bei dem Sie sich bewerben.",
        },
        { title: "Sie sehen, wer sie geöffnet hat", text: "Ihr Zugriffsprotokoll zeigt, welche Organisation welches Dokument wann geöffnet hat." },
        { title: "Arbeitskräfte zahlen nie", text: "Profil anlegen, suchen und bewerben ist kostenlos." },
      ],
    },
    statistics: {
      heading: "Globales Arbeitskräftenetzwerk",
      workers: "Arbeitskräfte",
      employers: "Arbeitgeber",
      activeJobs: "Aktive Stellen",
      countries: "Länder",
    },
    closing: {
      title: "Ihre Belegschaft. Ihr Netzwerk. Eine Plattform.",
      join: `${B} beitreten`,
      startHiring: "Jetzt einstellen",
    },
  },
});
