import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The texts of one plan limit: its label, the counted noun, the usage, the refusal at the limit, the line of a limit of 0,
// and the comparison with the higher plans.
type LimitTexts = {
  label: string;
  noun: (count: number) => string;
  usage: (used: number, limit: number) => string;
  refused: string;
  notIncluded: string;
  notIncludedIn: (plan: string) => string;
  includes: (plan: string, value: number) => string;
  comparison: (parts: string) => string;
};

// English counts the noun ("2 of 3 countries served"); base is the noun without "this month", as a limit of 0 names it.
function english(one: string, other: string, label: string, base: string): LimitTexts {
  return {
    label,
    noun: (count) => plural("en", count, { one, other }),
    usage: (used, limit) => `${formatCount(used, "en")} of ${formatCount(limit, "en")} ${plural("en", limit, { one, other })}`,
    refused: `Your plan's limit of ${other} is reached.`,
    notIncluded: `${base} are not included in your plan.`,
    notIncludedIn: (plan) => `${base} are not included in your ${plan} plan.`,
    includes: (plan, value) => `${plan} includes ${formatCount(value, "en")} ${plural("en", value, { one, other })}`,
    comparison: (parts) => `${parts}.`,
  };
}

// The other languages name the limit as a label before the figures ("Aptarnaujamos šalys: 2 iš 3"), so that no counted
// noun changes its case inside a sentence. name is the label as it reads after a colon.
function lithuanian(label: string, base = label): LimitTexts {
  const name = label.charAt(0).toLowerCase() + label.slice(1);
  return {
    label,
    noun: (count) => plural("lt", count, { other: name }),
    usage: (used, limit) => `${label}: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}`,
    refused: `${label}: pasiektas jūsų plano limitas.`,
    notIncluded: `${base}: neįeina į jūsų planą.`,
    notIncludedIn: (plan) => `${base}: neįeina į jūsų planą „${plan}“.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "lt")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

function arabic(label: string, base = label): LimitTexts {
  return {
    label,
    noun: (count) => plural("ar", count, { other: label }),
    usage: (used, limit) => `${label}: ${formatCount(used, "ar")} من ${formatCount(limit, "ar")}`,
    refused: `${label}: بلغتَ الحد الأقصى في باقتك.`,
    notIncluded: `${base}: غير مشمولة في باقتك.`,
    notIncludedIn: (plan) => `${base}: غير مشمولة في باقتك ${plan}.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "ar")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

function polish(label: string, base = label): LimitTexts {
  const name = label.charAt(0).toLowerCase() + label.slice(1);
  return {
    label,
    noun: (count) => plural("pl", count, { other: name }),
    usage: (used, limit) => `${label}: ${formatCount(used, "pl")} z ${formatCount(limit, "pl")}`,
    refused: `${label}: osiągnięto limit twojego planu.`,
    notIncluded: `${base}: brak w twoim planie.`,
    notIncludedIn: (plan) => `${base}: brak w twoim planie ${plan}.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "pl")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

function czech(label: string, base = label): LimitTexts {
  const name = label.charAt(0).toLowerCase() + label.slice(1);
  return {
    label,
    noun: (count) => plural("cs", count, { other: name }),
    usage: (used, limit) => `${label}: ${formatCount(used, "cs")} z ${formatCount(limit, "cs")}`,
    refused: `${label}: limit vašeho tarifu je vyčerpán.`,
    notIncluded: `${base}: nejsou součástí vašeho tarifu.`,
    notIncludedIn: (plan) => `${base}: nejsou součástí vašeho tarifu ${plan}.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "cs")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

// German keeps the capital of a noun, so the name after a colon is given.
function german(label: string, name: string, base = label): LimitTexts {
  return {
    label,
    noun: (count) => plural("de", count, { other: name }),
    usage: (used, limit) => `${label}: ${formatCount(used, "de")} von ${formatCount(limit, "de")}`,
    refused: `${label}: Das Limit Ihres Tarifs ist erreicht.`,
    notIncluded: `${base}: nicht in Ihrem Tarif enthalten.`,
    notIncludedIn: (plan) => `${base}: nicht in Ihrem Tarif ${plan} enthalten.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "de")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

// The plan limits as the upgrade prompts, the refusals at a limit and the usage lines name them (FR-R1 AC12). A response
// to a job order and a response to an employer's workforce request are one limit key, named after what the partner type
// answers; items is any key the pages do not know.
export const billingLimitsMessages = defineMessages({
  en: {
    limits: {
      active_jobs: english("open vacancy", "open vacancies", "Open vacancies", "Open vacancies"),
      members: english("team member", "team members", "Team members", "Team members"),
      markets: english("country served", "countries served", "Countries served", "Countries served"),
      listed_occupations: english("occupation listed", "occupations listed", "Occupations listed", "Occupations listed"),
      workforce_listings: english("workforce listing", "workforce listings", "Workforce listings", "Workforce listings"),
      candidate_submissions_per_month: english(
        "candidate submission this month",
        "candidate submissions this month",
        "Candidate submissions this month",
        "Candidate submissions",
      ),
      messages_per_month: english("message this month", "messages this month", "Messages this month", "Messages"),
      active_requirements: english(
        "open workforce requirement",
        "open workforce requirements",
        "Open workforce requirements",
        "Open workforce requirements",
      ),
      partner_invitations_per_requirement: english("invitation", "invitations", "Invitations", "Invitations"),
    },
    responses: {
      jobOrders: english(
        "job order response this month",
        "job order responses this month",
        "Job order responses this month",
        "Job order responses",
      ),
      workforceRequests: english(
        "response to workforce requests this month",
        "responses to workforce requests this month",
        "Responses to workforce requests this month",
        "Responses to workforce requests",
      ),
    },
    items: english("items", "items", "Items", "Items"),
    genericLimit: "Your plan's limit is reached.",
    onPlan: (usage: string, plan: string) => `${usage} on your ${plan} plan.`,
    onYourPlan: (usage: string) => `${usage} on your plan.`,
    resetsOn: (date: string) => `The count starts again on ${date}.`,
    noLimit: (plan: string) => `${plan} has no limit`,
    separator: "; ",
    unlimited: "Unlimited",
    usedOf: (used: number, limit: number) => `${used} of ${limit}`,
    upgradeToAddMore: "<link>Upgrade your plan</link> to add more.",
  },
  lt: {
    limits: {
      active_jobs: lithuanian("Atviri darbo skelbimai"),
      members: lithuanian("Komandos nariai"),
      markets: lithuanian("Aptarnaujamos šalys"),
      listed_occupations: lithuanian("Nurodytos profesijos"),
      workforce_listings: lithuanian("Darbo jėgos skelbimai"),
      candidate_submissions_per_month: lithuanian("Kandidatų pateikimai šį mėnesį", "Kandidatų pateikimai"),
      messages_per_month: lithuanian("Žinutės šį mėnesį", "Žinutės"),
      active_requirements: lithuanian("Atviri darbo jėgos poreikiai"),
      partner_invitations_per_requirement: lithuanian("Kvietimai"),
    },
    responses: {
      jobOrders: lithuanian("Atsakymai į darbo užsakymus šį mėnesį", "Atsakymai į darbo užsakymus"),
      workforceRequests: lithuanian("Atsakymai į darbo jėgos užklausas šį mėnesį", "Atsakymai į darbo jėgos užklausas"),
    },
    items: lithuanian("Elementai"),
    genericLimit: "Pasiektas jūsų plano limitas.",
    onPlan: (usage: string, plan: string) => `${usage} pagal jūsų planą „${plan}“.`,
    onYourPlan: (usage: string) => `${usage} pagal jūsų planą.`,
    resetsOn: (date: string) => `Skaičiavimas prasidės iš naujo ${date}.`,
    noLimit: (plan: string) => `${plan} – be apribojimų`,
    separator: "; ",
    unlimited: "Neribota",
    usedOf: (used: number, limit: number) => `${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}`,
    upgradeToAddMore: "<link>Pasirinkite aukštesnį planą</link>, kad galėtumėte pridėti daugiau.",
  },
  ar: {
    limits: {
      active_jobs: arabic("الوظائف المفتوحة"),
      members: arabic("أعضاء الفريق"),
      markets: arabic("الدول التي تخدمها"),
      listed_occupations: arabic("المهن المدرجة"),
      workforce_listings: arabic("إعلانات القوى العاملة"),
      candidate_submissions_per_month: arabic("الترشيحات هذا الشهر", "الترشيحات"),
      messages_per_month: arabic("الرسائل هذا الشهر", "الرسائل"),
      active_requirements: arabic("طلبات الاحتياج المفتوحة"),
      partner_invitations_per_requirement: arabic("الدعوات"),
    },
    responses: {
      jobOrders: arabic("العروض على طلبات العمالة هذا الشهر", "العروض على طلبات العمالة"),
      workforceRequests: arabic("العروض على طلبات القوى العاملة هذا الشهر", "العروض على طلبات القوى العاملة"),
    },
    items: arabic("العناصر"),
    genericLimit: "بلغتَ الحد الأقصى في باقتك.",
    onPlan: (usage: string, plan: string) => `${usage} في باقتك ${plan}.`,
    onYourPlan: (usage: string) => `${usage} في باقتك.`,
    resetsOn: (date: string) => `يبدأ العد من جديد في ${date}.`,
    noLimit: (plan: string) => `${plan} – بلا حد`,
    separator: "؛ ",
    unlimited: "غير محدود",
    usedOf: (used: number, limit: number) => `${formatCount(used, "ar")} من ${formatCount(limit, "ar")}`,
    upgradeToAddMore: "<link>رقِّ باقتك</link> لإضافة المزيد.",
  },
  pl: {
    limits: {
      active_jobs: polish("Otwarte oferty pracy"),
      members: polish("Członkowie zespołu"),
      markets: polish("Obsługiwane kraje"),
      listed_occupations: polish("Wymienione zawody"),
      workforce_listings: polish("Ogłoszenia kadrowe"),
      candidate_submissions_per_month: polish("Zgłoszenia kandydatów w tym miesiącu", "Zgłoszenia kandydatów"),
      messages_per_month: polish("Wiadomości w tym miesiącu", "Wiadomości"),
      active_requirements: polish("Otwarte zapotrzebowania kadrowe"),
      partner_invitations_per_requirement: polish("Zaproszenia"),
    },
    responses: {
      jobOrders: polish("Odpowiedzi na zlecenia rekrutacyjne w tym miesiącu", "Odpowiedzi na zlecenia rekrutacyjne"),
      workforceRequests: polish("Odpowiedzi na zapytania o pracowników w tym miesiącu", "Odpowiedzi na zapytania o pracowników"),
    },
    items: polish("Elementy"),
    genericLimit: "Osiągnięto limit twojego planu.",
    onPlan: (usage: string, plan: string) => `${usage} w twoim planie ${plan}.`,
    onYourPlan: (usage: string) => `${usage} w twoim planie.`,
    resetsOn: (date: string) => `Licznik zacznie się od nowa ${date}.`,
    noLimit: (plan: string) => `${plan} – bez limitu`,
    separator: "; ",
    unlimited: "Bez limitu",
    usedOf: (used: number, limit: number) => `${formatCount(used, "pl")} z ${formatCount(limit, "pl")}`,
    upgradeToAddMore: "<link>Zmień plan na wyższy</link>, aby dodać więcej.",
  },
  cs: {
    limits: {
      active_jobs: czech("Otevřené nabídky práce"),
      members: czech("Členové týmu"),
      markets: czech("Obsluhované země"),
      listed_occupations: czech("Uvedené profese"),
      workforce_listings: czech("Nabídky pracovní síly"),
      candidate_submissions_per_month: czech("Předložení kandidátů tento měsíc", "Předložení kandidátů"),
      messages_per_month: czech("Zprávy tento měsíc", "Zprávy"),
      active_requirements: czech("Otevřené požadavky na pracovní sílu"),
      partner_invitations_per_requirement: czech("Pozvánky"),
    },
    responses: {
      jobOrders: czech("Nabídky na náborové zakázky tento měsíc", "Nabídky na náborové zakázky"),
      workforceRequests: czech("Nabídky na poptávky pracovní síly tento měsíc", "Nabídky na poptávky pracovní síly"),
    },
    items: czech("Položky"),
    genericLimit: "Limit vašeho tarifu je vyčerpán.",
    onPlan: (usage: string, plan: string) => `${usage} ve vašem tarifu ${plan}.`,
    onYourPlan: (usage: string) => `${usage} ve vašem tarifu.`,
    resetsOn: (date: string) => `Počítání začne znovu ${date}.`,
    noLimit: (plan: string) => `${plan} – bez omezení`,
    separator: "; ",
    unlimited: "Neomezeně",
    usedOf: (used: number, limit: number) => `${formatCount(used, "cs")} z ${formatCount(limit, "cs")}`,
    upgradeToAddMore: "<link>Přejděte na vyšší tarif</link> a přidejte další.",
  },
  de: {
    limits: {
      active_jobs: german("Offene Stellen", "offene Stellen"),
      members: german("Teammitglieder", "Teammitglieder"),
      markets: german("Bediente Länder", "bediente Länder"),
      listed_occupations: german("Gelistete Berufe", "gelistete Berufe"),
      workforce_listings: german("Arbeitskräfteangebote", "Arbeitskräfteangebote"),
      candidate_submissions_per_month: german(
        "Kandidatenvorschläge in diesem Monat",
        "Kandidatenvorschläge in diesem Monat",
        "Kandidatenvorschläge",
      ),
      messages_per_month: german("Nachrichten in diesem Monat", "Nachrichten in diesem Monat", "Nachrichten"),
      active_requirements: german("Offene Personalbedarfe", "offene Personalbedarfe"),
      partner_invitations_per_requirement: german("Einladungen", "Einladungen"),
    },
    responses: {
      jobOrders: german(
        "Angebote auf Personalaufträge in diesem Monat",
        "Angebote auf Personalaufträge in diesem Monat",
        "Angebote auf Personalaufträge",
      ),
      workforceRequests: german(
        "Angebote auf Personalanfragen in diesem Monat",
        "Angebote auf Personalanfragen in diesem Monat",
        "Angebote auf Personalanfragen",
      ),
    },
    items: german("Einträge", "Einträge"),
    genericLimit: "Das Limit Ihres Tarifs ist erreicht.",
    onPlan: (usage: string, plan: string) => `${usage} in Ihrem Tarif ${plan}.`,
    onYourPlan: (usage: string) => `${usage} in Ihrem Tarif.`,
    resetsOn: (date: string) => `Die Zählung beginnt am ${date} von vorn.`,
    noLimit: (plan: string) => `${plan} – ohne Limit`,
    separator: "; ",
    unlimited: "Unbegrenzt",
    usedOf: (used: number, limit: number) => `${formatCount(used, "de")} von ${formatCount(limit, "de")}`,
    upgradeToAddMore: "<link>Upgraden Sie Ihren Tarif</link>, um mehr hinzuzufügen.",
  },
});
