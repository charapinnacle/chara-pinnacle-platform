import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./apply-form";

export default {
  failureTitle: "Žádost se nepodařilo odeslat",
  coverNote: "Motivační dopis (nepovinné)",
  documents: "Dokumenty ke sdílení",
  noDocuments: "Zatím nemáte žádné dokumenty. Přesto se můžete ucházet, nebo <link>nejprve přidat dokumenty</link>.",
  consent: (employer: string) => `Souhlasím se sdílením vybraných dokumentů se společností ${employer} pro tuto žádost`,
  submitting: "Odesílání",
  submit: "Odeslat žádost",
  crossBorder:
    "Zaměstnání v zahraničí může podléhat právním požadavkům, například pracovním povolením a vízům. Než přijmete nabídku, ověřte si, co platí pro vás a pro zemi zaměstnavatele.",
  errors: {
    coverNoteTooLong: (max: number) =>
      `Motivační dopis může mít nejvýše ${max} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
    tooManyDocuments: (max: number) =>
      `Vyberte nejvýše ${max} ${plural("cs", max, { one: "dokument", few: "dokumenty", many: "dokumentu", other: "dokumentů" })}`,
    consentRequired: "Potvrďte, že souhlasíte se sdílením vybraných dokumentů.",
  },
  hiringRules: {
    region: "Pravidla zaměstnávání pro vaši zemi",
    headings: {
      licensed_partner_required: "Ucházejte se přes licencovaného náborového partnera",
      blocked: "Přímé žádosti z vaší země nejsou možné",
    },
    findLicensedPartners: "Najít licencované náborové partnery",
  },
  notAccepting: "Tato nabídka už nepřijímá žádosti",
  findVacancies: "Najít nabídky práce",
} satisfies Translation<typeof en>;
