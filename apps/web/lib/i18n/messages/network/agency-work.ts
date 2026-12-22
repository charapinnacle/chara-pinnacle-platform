import { defineMessages } from "@/lib/i18n/messages";

// The notice of a destination's agency-work rules, where an employer asks a staffing company for workers. The rules
// themselves (title, notice) stay as the database holds them.
export const agencyWorkMessages = defineMessages({
  en: {
    heading: "Before you use a staffing company here",
    source: "Source",
    sourceFor: (title: string) => ` for ${title} (opens in a new tab)`,
    checked: (date: string) => `, checked ${date}`,
    disclaimer: "General information, not legal advice. Check with the authority or a lawyer before you decide.",
  },
  lt: {
    heading: "Prieš kreipdamiesi į laikinojo įdarbinimo įmonę šioje šalyje",
    source: "Šaltinis",
    sourceFor: (title: string) => `: ${title} (atsidaro naujame skirtuke)`,
    checked: (date: string) => `, patikrinta ${date}`,
    disclaimer: "Bendro pobūdžio informacija, o ne teisinė konsultacija. Prieš priimdami sprendimą pasitarkite su atsakinga institucija arba teisininku.",
  },
  ar: {
    heading: "قبل أن تستعين بشركة توريد عمالة هنا",
    source: "المصدر",
    sourceFor: (title: string) => ` حول ${title} (يفتح في علامة تبويب جديدة)`,
    checked: (date: string) => `، رُوجع في ${date}`,
    disclaimer: "معلومات عامة وليست استشارة قانونية. راجع الجهة المختصة أو محاميًا قبل أن تقرر.",
  },
  pl: {
    heading: "Zanim skorzystasz tu z agencji pracy tymczasowej",
    source: "Źródło",
    sourceFor: (title: string) => `: ${title} (otwiera się w nowej karcie)`,
    checked: (date: string) => `, sprawdzono ${date}`,
    disclaimer: "Informacje ogólne, nie porada prawna. Zanim podejmiesz decyzję, skonsultuj się z właściwym urzędem lub prawnikiem.",
  },
  cs: {
    heading: "Než zde využijete agenturu práce",
    source: "Zdroj",
    sourceFor: (title: string) => `: ${title} (otevře se na nové kartě)`,
    checked: (date: string) => `, ověřeno ${date}`,
    disclaimer: "Obecné informace, nikoli právní rada. Než se rozhodnete, ověřte si vše u příslušného úřadu nebo u právníka.",
  },
  de: {
    heading: "Bevor Sie hier ein Zeitarbeitsunternehmen beauftragen",
    source: "Quelle",
    sourceFor: (title: string) => ` für ${title} (öffnet in neuem Tab)`,
    checked: (date: string) => `, geprüft am ${date}`,
    disclaimer: "Allgemeine Informationen, keine Rechtsberatung. Klären Sie dies vor Ihrer Entscheidung mit der zuständigen Behörde oder einem Anwalt.",
  },
});
