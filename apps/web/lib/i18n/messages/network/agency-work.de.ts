import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./agency-work";

export default {
  heading: "Bevor Sie hier ein Zeitarbeitsunternehmen beauftragen",
  source: "Quelle",
  sourceFor: (title: string) => ` für ${title} (öffnet in neuem Tab)`,
  checked: (date: string) => `, geprüft am ${date}`,
  disclaimer: "Allgemeine Informationen, keine Rechtsberatung. Klären Sie dies vor Ihrer Entscheidung mit der zuständigen Behörde oder einem Anwalt.",
} satisfies Translation<typeof en>;
