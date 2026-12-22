import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  title: "Právní dokumenty",
  filter: "Filtrovat právní dokumenty",
  documents: "Dokumenty",
  applyFilter: "Použít filtr",
  groups: { all: "Všechny dokumenty", partner: "Síť partnerů" },
  currentTitle: "Aktuální verze",
  currentDescription: "Verze 0 je zástupný koncept, dokud se nezveřejní první schválený text.",
  caption: "Aktuální verze právních dokumentů",
  columns: ["Dokument", "Název", "Verze", "Stav", "Zveřejněno", "Na aktuální verzi", "Nová verze"],
  draft: "Koncept",
  approved: "Schváleno",
  published: "Zveřejněno",
  notInSignUp: "Není v registračním seznamu",
  publish: (slug: string) => `Zveřejnit<sr> novou verzi dokumentu ${slug}</sr>`,
  publishTitle: "Zveřejnit novou verzi",
  publishDescription:
    "Nová verze je ihned veřejná. Každý, kdo dokument přijal, dostane e-mail; novou verzi smlouvy je navíc nutné znovu přijmout při příštím přihlášení, o Zásadách ochrany osobních údajů se jen informuje.",
  audiences: {
    worker: "Pracovníci",
    company: "Zaměstnavatelé",
    recruitment_company: "Náborové společnosti",
    staffing_company: "Agentury práce",
    "org:recruitment_company": "Organizace náborových společností",
    "org:staffing_company": "Organizace agentur práce",
  },
  acceptance: (audience: string, accepted: number, total: number) => `${audience}: ${formatCount(accepted, "cs")} z ${formatCount(total, "cs")}`,
  exportAll: "Exportovat všechny verze",
  exportFailed: "Export se nezdařil",
  exported: "Export byl stažen",
  form: {
    failure: "Dokument nebyl zveřejněn",
    publishedVersion: (version: number) => `Zveřejněna verze ${version}`,
    document: (slug: string) => `Dokument ${slug}`,
    slug: "Identifikátor dokumentu",
    slugHint: "Malá písmena, číslice a spojovníky, například privacy-policy. Nový identifikátor začíná verzí 1.",
    title: "Název",
    body: "Text dokumentu",
    changeSummary: "Shrnutí změn",
    changeSummaryHint:
      "Povinné, 10 až 1000 znaků. Pošle se e-mailem každému, kdo dokument přijal. Smlouvy je nutné znovu přijmout při příštím přihlášení; o Zásadách ochrany osobních údajů se jen informuje.",
    isDraft:
      "Tento text je koncept: právník ho zatím neschválil. Stránka zobrazuje pruh konceptu. Koncept se ihned stane aktuální verzí a požádá každého, kdo dokument přijal, aby ho přijal znovu, proto koncepty zveřejňujte jen u dokumentů, které ještě nikdo nepřijal.",
    submit: "Zveřejnit novou verzi",
  },
  overview: {
    manage: "Spravovat právní dokumenty",
    version: (version: number) => `Verze ${version}`,
  },
} satisfies Translation<typeof en>;
