import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The connection blocks of the employer and partner dashboards: the matching workers of Find Workers, the unread
// messages, and the employer's inquiries and workforce requests.
export const dashboardConnectionMessages = defineMessages({
  en: {
    matching: {
      fewerThan: {
        employer: (count: number) => `Fewer than ${formatCount(count, "en")} workers match your requirements.`,
        partner: (count: number) => `Fewer than ${formatCount(count, "en")} workers match the occupations and countries you serve.`,
      },
      none: {
        employer: "No visible worker matches your open requirements and vacancies yet. Search Find Workers with other filters.",
        partner: "No visible worker matches the occupations and countries you serve yet. Search Find Workers with other filters.",
      },
      count: {
        employer: (count: number) =>
          plural("en", count, {
            one: `${formatCount(count, "en")} worker who chose to be visible matches your requirements.`,
            other: `${formatCount(count, "en")} workers who chose to be visible match your requirements.`,
          }),
        partner: (count: number) =>
          plural("en", count, {
            one: `${formatCount(count, "en")} worker who chose to be visible matches the occupations and countries you serve.`,
            other: `${formatCount(count, "en")} workers who chose to be visible match the occupations and countries you serve.`,
          }),
      },
    },
    unavailable: {
      feature_not_in_plan: "Find Workers is included in paid plans.",
      not_listed: "Find Workers opens once your company is approved and listed.",
      profile_hidden: "Find Workers is closed while your profile is hidden by our team.",
      organization_suspended: "Find Workers is closed while your organisation is suspended.",
    },
    matchingWorkers: "Matching workers",
    upgradeYourPlan: "Upgrade your plan",
    askOwnerToUpgrade: "Ask an owner or admin of your company to upgrade.",
    visibleWorkersWhoMatch: "Visible workers who match",
    findWorkers: "Find workers",
    unreadMessages: "Unread messages",
    ownersReadAfterCheck: "Owners and admins read the messages of the company after the two-step check.",
    noUnread: "No unread messages. Conversations start from applications, invitations, responses and inquiries.",
    openMessages: "Open your messages",
    readUnreadOne: "Read the unread message",
    readUnreadMany: "Read the unread messages",
    inquiriesAndRequests: "Inquiries and workforce requests",
    sendInquiry: "Send an inquiry or request workforce from a partner's profile.",
    findPartners: "Find partners",
    waitingForPartner: "Waiting for the partner's answer",
    answeredByPartner: "Answered by the partner",
    readPartnersAnswers: "Read the partners' answers",
    seeConversations: "See your conversations",
  },
  lt: {
    matching: {
      fewerThan: {
        employer: (count: number) => `Jūsų poreikius atitinkančių darbuotojų: mažiau nei ${formatCount(count, "lt")}.`,
        partner: (count: number) => `Jūsų aptarnaujamas profesijas ir šalis atitinkančių darbuotojų: mažiau nei ${formatCount(count, "lt")}.`,
      },
      none: {
        employer:
          "Kol kas nė vienas matomas darbuotojas neatitinka jūsų atvirų poreikių ir darbo skelbimų. Darbuotojų paieškoje pabandykite kitus filtrus.",
        partner:
          "Kol kas nė vienas matomas darbuotojas neatitinka jūsų aptarnaujamų profesijų ir šalių. Darbuotojų paieškoje pabandykite kitus filtrus.",
      },
      count: {
        employer: (count: number) => `Darbuotojų, kurie pasirinko būti matomi ir atitinka jūsų poreikius: ${formatCount(count, "lt")}.`,
        partner: (count: number) =>
          `Darbuotojų, kurie pasirinko būti matomi ir atitinka jūsų aptarnaujamas profesijas ir šalis: ${formatCount(count, "lt")}.`,
      },
    },
    unavailable: {
      feature_not_in_plan: "Darbuotojų paieška įtraukta į mokamus planus.",
      not_listed: "Darbuotojų paieška atsivers, kai jūsų įmonė bus patvirtinta ir įtraukta į sąrašą.",
      profile_hidden: "Darbuotojų paieška neprieinama, kol mūsų komanda slepia jūsų profilį.",
      organization_suspended: "Darbuotojų paieška neprieinama, kol jūsų organizacija sustabdyta.",
    },
    matchingWorkers: "Tinkami darbuotojai",
    upgradeYourPlan: "Pasirinkite aukštesnį planą",
    askOwnerToUpgrade: "Paprašykite savo įmonės savininko arba administratoriaus pasirinkti aukštesnį planą.",
    visibleWorkersWhoMatch: "Matomi tinkami darbuotojai",
    findWorkers: "Rasti darbuotojų",
    unreadMessages: "Neskaitytos žinutės",
    ownersReadAfterCheck: "Savininkai ir administratoriai įmonės žinutes skaito po dviejų veiksmų patvirtinimo.",
    noUnread: "Neskaitytų žinučių nėra. Pokalbiai prasideda nuo paraiškų, kvietimų, atsakymų ir užklausų.",
    openMessages: "Atidaryti žinutes",
    readUnreadOne: "Perskaityti neskaitytą žinutę",
    readUnreadMany: "Perskaityti neskaitytas žinutes",
    inquiriesAndRequests: "Užklausos ir darbo jėgos prašymai",
    sendInquiry: "Užklausą arba darbo jėgos prašymą išsiųskite iš partnerio profilio.",
    findPartners: "Rasti partnerių",
    waitingForPartner: "Laukia partnerio atsakymo",
    answeredByPartner: "Partneris atsakė",
    readPartnersAnswers: "Skaityti partnerių atsakymus",
    seeConversations: "Peržiūrėti pokalbius",
  },
  ar: {
    matching: {
      fewerThan: {
        employer: (count: number) => `عدد العمال المطابقين لمتطلباتك أقل من ${formatCount(count, "ar")}.`,
        partner: (count: number) => `عدد العمال المطابقين للمهن والدول التي تخدمها أقل من ${formatCount(count, "ar")}.`,
      },
      none: {
        employer: "لا يوجد بعد عامل ظاهر يطابق متطلباتك ووظائفك المفتوحة. جرّب عوامل تصفية أخرى في البحث عن عمال.",
        partner: "لا يوجد بعد عامل ظاهر يطابق المهن والدول التي تخدمها. جرّب عوامل تصفية أخرى في البحث عن عمال.",
      },
      count: {
        employer: (count: number) => `عدد العمال الذين اختاروا الظهور ويطابقون متطلباتك: ${formatCount(count, "ar")}.`,
        partner: (count: number) => `عدد العمال الذين اختاروا الظهور ويطابقون المهن والدول التي تخدمها: ${formatCount(count, "ar")}.`,
      },
    },
    unavailable: {
      feature_not_in_plan: "البحث عن عمال متاح في الباقات المدفوعة.",
      not_listed: "يُتاح البحث عن عمال بعد الموافقة على شركتك وإدراجها.",
      profile_hidden: "البحث عن عمال مغلق ما دام فريقنا يخفي ملفك.",
      organization_suspended: "البحث عن عمال مغلق ما دامت مؤسستك معلّقة.",
    },
    matchingWorkers: "العمال المطابقون",
    upgradeYourPlan: "رقِّ باقتك",
    askOwnerToUpgrade: "اطلب من مالك شركتك أو أحد مسؤوليها ترقية الباقة.",
    visibleWorkersWhoMatch: "العمال الظاهرون المطابقون",
    findWorkers: "ابحث عن عمال",
    unreadMessages: "الرسائل غير المقروءة",
    ownersReadAfterCheck: "يقرأ المالكون والمسؤولون رسائل الشركة بعد التحقق بخطوتين.",
    noUnread: "لا توجد رسائل غير مقروءة. تبدأ المحادثات من الطلبات والدعوات والعروض والاستفسارات.",
    openMessages: "افتح رسائلك",
    readUnreadOne: "اقرأ الرسالة غير المقروءة",
    readUnreadMany: "اقرأ الرسائل غير المقروءة",
    inquiriesAndRequests: "الاستفسارات وطلبات العمالة",
    sendInquiry: "أرسل استفسارًا أو اطلب عمالة من الملف التعريفي لأحد الشركاء.",
    findPartners: "ابحث عن شركاء",
    waitingForPartner: "بانتظار رد الشريك",
    answeredByPartner: "ردّ عليها الشريك",
    readPartnersAnswers: "اقرأ ردود الشركاء",
    seeConversations: "اعرض محادثاتك",
  },
  pl: {
    matching: {
      fewerThan: {
        employer: (count: number) => `Pracownicy pasujący do twoich zapotrzebowań: mniej niż ${formatCount(count, "pl")}.`,
        partner: (count: number) => `Pracownicy pasujący do obsługiwanych przez ciebie zawodów i krajów: mniej niż ${formatCount(count, "pl")}.`,
      },
      none: {
        employer:
          "Żaden widoczny pracownik nie pasuje jeszcze do twoich otwartych zapotrzebowań i ofert pracy. Spróbuj innych filtrów w wyszukiwarce pracowników.",
        partner:
          "Żaden widoczny pracownik nie pasuje jeszcze do obsługiwanych przez ciebie zawodów i krajów. Spróbuj innych filtrów w wyszukiwarce pracowników.",
      },
      count: {
        employer: (count: number) =>
          `Pracownicy, którzy zdecydowali się być widoczni i pasują do twoich zapotrzebowań: ${formatCount(count, "pl")}.`,
        partner: (count: number) =>
          `Pracownicy, którzy zdecydowali się być widoczni i pasują do obsługiwanych przez ciebie zawodów i krajów: ${formatCount(count, "pl")}.`,
      },
    },
    unavailable: {
      feature_not_in_plan: "Wyszukiwarka pracowników jest dostępna w planach płatnych.",
      not_listed: "Wyszukiwarka pracowników będzie dostępna, gdy twoja firma zostanie zatwierdzona i umieszczona w katalogu.",
      profile_hidden: "Wyszukiwarka pracowników jest niedostępna, dopóki nasz zespół ukrywa twój profil.",
      organization_suspended: "Wyszukiwarka pracowników jest niedostępna, dopóki twoja organizacja jest zawieszona.",
    },
    matchingWorkers: "Pasujący pracownicy",
    upgradeYourPlan: "Zmień plan na wyższy",
    askOwnerToUpgrade: "Poproś właściciela lub administratora firmy o zmianę planu na wyższy.",
    visibleWorkersWhoMatch: "Widoczni pasujący pracownicy",
    findWorkers: "Znajdź pracowników",
    unreadMessages: "Nieprzeczytane wiadomości",
    ownersReadAfterCheck: "Właściciele i administratorzy czytają wiadomości firmy po weryfikacji dwuetapowej.",
    noUnread: "Brak nieprzeczytanych wiadomości. Rozmowy zaczynają się od aplikacji, zaproszeń, odpowiedzi i zapytań.",
    openMessages: "Otwórz wiadomości",
    readUnreadOne: "Przeczytaj nieprzeczytaną wiadomość",
    readUnreadMany: "Przeczytaj nieprzeczytane wiadomości",
    inquiriesAndRequests: "Zapytania i prośby o pracowników",
    sendInquiry: "Wyślij zapytanie lub poproś o pracowników z profilu partnera.",
    findPartners: "Znajdź partnerów",
    waitingForPartner: "Czeka na odpowiedź partnera",
    answeredByPartner: "Partner odpowiedział",
    readPartnersAnswers: "Przeczytaj odpowiedzi partnerów",
    seeConversations: "Zobacz swoje rozmowy",
  },
  cs: {
    matching: {
      fewerThan: {
        employer: (count: number) => `Pracovníci odpovídající vašim požadavkům: méně než ${formatCount(count, "cs")}.`,
        partner: (count: number) => `Pracovníci odpovídající profesím a zemím, které obsluhujete: méně než ${formatCount(count, "cs")}.`,
      },
      none: {
        employer:
          "Vašim otevřeným požadavkům a nabídkám práce zatím neodpovídá žádný viditelný pracovník. Zkuste ve vyhledávání pracovníků jiné filtry.",
        partner: "Profesím a zemím, které obsluhujete, zatím neodpovídá žádný viditelný pracovník. Zkuste ve vyhledávání pracovníků jiné filtry.",
      },
      count: {
        employer: (count: number) => `Pracovníci, kteří se rozhodli být viditelní a odpovídají vašim požadavkům: ${formatCount(count, "cs")}.`,
        partner: (count: number) =>
          `Pracovníci, kteří se rozhodli být viditelní a odpovídají profesím a zemím, které obsluhujete: ${formatCount(count, "cs")}.`,
      },
    },
    unavailable: {
      feature_not_in_plan: "Vyhledávání pracovníků je součástí placených tarifů.",
      not_listed: "Vyhledávání pracovníků se zpřístupní, jakmile bude vaše společnost schválena a zařazena do adresáře.",
      profile_hidden: "Vyhledávání pracovníků je nedostupné, dokud náš tým skrývá váš profil.",
      organization_suspended: "Vyhledávání pracovníků je nedostupné, dokud je vaše organizace pozastavena.",
    },
    matchingWorkers: "Odpovídající pracovníci",
    upgradeYourPlan: "Přejděte na vyšší tarif",
    askOwnerToUpgrade: "Požádejte vlastníka nebo správce vaší společnosti o přechod na vyšší tarif.",
    visibleWorkersWhoMatch: "Viditelní odpovídající pracovníci",
    findWorkers: "Najít pracovníky",
    unreadMessages: "Nepřečtené zprávy",
    ownersReadAfterCheck: "Vlastníci a správci čtou zprávy společnosti po dvoufázovém ověření.",
    noUnread: "Žádné nepřečtené zprávy. Konverzace začínají u žádostí, pozvánek, nabídek a dotazů.",
    openMessages: "Otevřít zprávy",
    readUnreadOne: "Přečíst nepřečtenou zprávu",
    readUnreadMany: "Přečíst nepřečtené zprávy",
    inquiriesAndRequests: "Dotazy a žádosti o pracovní sílu",
    sendInquiry: "Dotaz nebo žádost o pracovní sílu pošlete z profilu partnera.",
    findPartners: "Najít partnery",
    waitingForPartner: "Čeká na odpověď partnera",
    answeredByPartner: "Partner odpověděl",
    readPartnersAnswers: "Přečíst odpovědi partnerů",
    seeConversations: "Zobrazit konverzace",
  },
  de: {
    matching: {
      fewerThan: {
        employer: (count: number) => `Weniger als ${formatCount(count, "de")} Arbeitskräfte passen zu Ihrem Bedarf.`,
        partner: (count: number) => `Weniger als ${formatCount(count, "de")} Arbeitskräfte passen zu den Berufen und Ländern, die Sie bedienen.`,
      },
      none: {
        employer:
          "Noch passt keine sichtbare Arbeitskraft zu Ihrem offenen Bedarf und Ihren Stellen. Versuchen Sie in der Arbeitskräftesuche andere Filter.",
        partner:
          "Noch passt keine sichtbare Arbeitskraft zu den Berufen und Ländern, die Sie bedienen. Versuchen Sie in der Arbeitskräftesuche andere Filter.",
      },
      count: {
        employer: (count: number) =>
          plural("de", count, {
            one: `${formatCount(count, "de")} Arbeitskraft, die sichtbar sein möchte, passt zu Ihrem Bedarf.`,
            other: `${formatCount(count, "de")} Arbeitskräfte, die sichtbar sein möchten, passen zu Ihrem Bedarf.`,
          }),
        partner: (count: number) =>
          plural("de", count, {
            one: `${formatCount(count, "de")} Arbeitskraft, die sichtbar sein möchte, passt zu den Berufen und Ländern, die Sie bedienen.`,
            other: `${formatCount(count, "de")} Arbeitskräfte, die sichtbar sein möchten, passen zu den Berufen und Ländern, die Sie bedienen.`,
          }),
      },
    },
    unavailable: {
      feature_not_in_plan: "Die Arbeitskräftesuche ist in den kostenpflichtigen Tarifen enthalten.",
      not_listed: "Die Arbeitskräftesuche steht bereit, sobald Ihr Unternehmen geprüft und gelistet ist.",
      profile_hidden: "Die Arbeitskräftesuche ist nicht verfügbar, solange unser Team Ihr Profil ausblendet.",
      organization_suspended: "Die Arbeitskräftesuche ist nicht verfügbar, solange Ihre Organisation gesperrt ist.",
    },
    matchingWorkers: "Passende Arbeitskräfte",
    upgradeYourPlan: "Tarif upgraden",
    askOwnerToUpgrade: "Bitten Sie einen Inhaber oder Administrator Ihres Unternehmens um ein Tarif-Upgrade.",
    visibleWorkersWhoMatch: "Sichtbare passende Arbeitskräfte",
    findWorkers: "Arbeitskräfte finden",
    unreadMessages: "Ungelesene Nachrichten",
    ownersReadAfterCheck: "Inhaber und Administratoren lesen die Nachrichten des Unternehmens nach der Bestätigung in zwei Schritten.",
    noUnread: "Keine ungelesenen Nachrichten. Unterhaltungen beginnen bei Bewerbungen, Einladungen, Angeboten und Anfragen.",
    openMessages: "Nachrichten öffnen",
    readUnreadOne: "Ungelesene Nachricht lesen",
    readUnreadMany: "Ungelesene Nachrichten lesen",
    inquiriesAndRequests: "Anfragen und Personalanfragen",
    sendInquiry: "Senden Sie eine Anfrage oder fordern Sie Personal über das Profil eines Partners an.",
    findPartners: "Partner finden",
    waitingForPartner: "Wartet auf Antwort des Partners",
    answeredByPartner: "Vom Partner beantwortet",
    readPartnersAnswers: "Antworten der Partner lesen",
    seeConversations: "Ihre Unterhaltungen ansehen",
  },
});
