import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers-search";

export default {
  filterEmployers: "Filtrovat zaměstnavatele",
  destination: "Cílová země",
  anyDestination: "Jakákoli cílová země",
  noCountry: "Žádná odpovídající země",
  industry: "Odvětví",
  anyIndustry: "Jakékoli odvětví",
  occupation: "Povolání",
  anyOccupation: "Jakékoli povolání",
  noOccupation: "Žádné odpovídající povolání",
  minWorkers: "Potřebný počet pracovníků, alespoň",
  availableOnProfessional: "Dostupné v tarifu Professional.",
  seePlans: "Zobrazit tarify",
  searching: "Hledání...",
  showEmployers: "Zobrazit zaměstnavatele",
  saveSearch: "Uložit hledání",
  notSaved: "Hledání nebylo uloženo",
  saved: "Hledání uloženo",
  notDeleted: "Uložené hledání nebylo smazáno",
  deleteLabel: (label: string) => `Smazat uložené hledání: ${label}`,
  deleted: "Uložené hledání smazáno",
  delete: "Smazat",
  errors: {
    destination: "Vyberte cílovou zemi ze seznamu.",
    industry: "Vyberte odvětví ze seznamu.",
    occupation: "Vyberte povolání ze seznamu.",
    workers: "Zadejte počet pracovníků od 1 do 100 000.",
    cursor: "Odkaz na stránku není platný, proto se zobrazuje první stránka.",
  },
} satisfies Translation<typeof en>;
