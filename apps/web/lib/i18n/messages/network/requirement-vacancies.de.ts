import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-vacancies";

export default {
  button: "Stellen für Direktbewerbungen erstellen",
  failure: "Die Stellen wurden nicht erstellt",
  created: (count: number) =>
    `${formatCount(count, "de")} ${plural("de", count, { one: "Stellenentwurf", other: "Stellenentwürfe" })} erstellt. Prüfen und veröffentlichen Sie jeden einzeln.`,
  askTitle: "Weitere Stellen erstellen?",
  more: (linked: number, occupations: number) =>
    `Dieser Bedarf hat bereits ${formatCount(linked, "de")} verknüpfte ${plural("de", linked, { one: "Stelle", other: "Stellen" })}. ${plural("de", occupations, { one: `${formatCount(occupations, "de")} Stellenentwurf wird`, other: `${formatCount(occupations, "de")} Stellenentwürfe werden` })} hinzugefügt, einer pro Beruf.`,
  cancel: "Abbrechen",
  create: "Stellen erstellen",
} satisfies Translation<typeof en>;
