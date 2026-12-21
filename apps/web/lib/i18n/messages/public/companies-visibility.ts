import { defineMessages } from "@/lib/i18n/messages";

// What the visibility switch of the company page says it does (FR-K5 AC9); the switch is a Client Component, so the text
// has a module of its own.
export const companyVisibilityMessages = defineMessages({
  en: { description: "Shows your company details, open vacancies and named job orders to everyone. Anonymous job orders are never shown." },
  lt: { description: "Rodo visiems jūsų įmonės duomenis, laisvas darbo vietas ir įvardytus darbo užsakymus. Anoniminiai darbo užsakymai niekada nerodomi." },
  ar: { description: "يعرض بيانات شركتك ووظائفها الشاغرة وطلبات العمالة التي تحمل اسمها للجميع. لا تُعرض طلبات العمالة المجهولة أبدًا." },
  pl: { description: "Pokazuje wszystkim dane Twojej firmy, aktualne oferty pracy i zlecenia rekrutacyjne z nazwą firmy. Anonimowe zlecenia nigdy nie są pokazywane." },
  cs: { description: "Zobrazuje všem údaje o vaší společnosti, volná místa a náborové zakázky s uvedeným jménem. Anonymní náborové zakázky se nikdy nezobrazují." },
  de: { description: "Zeigt allen Ihre Unternehmensdaten, offenen Stellen und Personalaufträge mit Namen. Anonyme Personalaufträge werden nie angezeigt." },
});
