import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-eligibility";

export default {
  heading: "Ihre Berechtigung für ein Angebot",
  responded: "Ihr Unternehmen hat zu diesem Personalauftrag ein Angebot abgegeben.",
  seeResponse: "Ihr Angebot ansehen",
  canRespondUsage: (used: number, limit: number) =>
    `Sie können ein Angebot abgeben: ${formatCount(used, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "Angebot", other: "Angeboten" })} in diesem Monat genutzt`,
  canRespond: "Sie können zu diesem Personalauftrag ein Angebot abgeben.",
  offerUpTo: (count: number) =>
    `Sie können bis zu ${formatCount(count, "de")} ${plural("de", count, { one: "Arbeitskraft", other: "Arbeitskräfte" })} anbieten.`,
  respond: "Angebot abgeben",
  usedThisMonth: (used: number, limit: number) =>
    `Sie haben in diesem Monat ${formatCount(used, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "Angebot", other: "Angeboten" })} genutzt.`,
  countRestarts: (date: string) => `Die Zählung beginnt am ${date} neu.`,
  commitmentOwner: "Der Inhaber Ihres Unternehmens muss die Verpflichtung „Arbeitgeber zahlt“ akzeptieren, bevor Ihr Unternehmen Angebote abgeben kann.",
  plan: "Für Angebote zu Personalaufträgen ist ein kostenpflichtiger Partner-Tarif erforderlich.",
  choosePlan: "Tarif wählen",
  ownersChoosePlan: "Die Inhaber und Administratoren Ihres Unternehmens wählen den Tarif.",
  licence: (country: string) => `Für ein Angebot zu diesem Personalauftrag ist eine Lizenz für ${country} erforderlich.`,
  addLicence: "Lizenz hinzufügen",
  ownersAddLicences: "Die Inhaber und Administratoren Ihres Unternehmens fügen Lizenzen im Personalprofil hinzu.",
  cannotRespond: "Ihr Unternehmen kann derzeit kein Angebot zu diesem Personalauftrag abgeben.",
  notOpen: "Für diesen Personalauftrag können derzeit keine Angebote abgegeben werden.",
} satisfies Translation<typeof en>;
