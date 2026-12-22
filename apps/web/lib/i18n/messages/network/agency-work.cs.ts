import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./agency-work";

export default {
  heading: "Než zde využijete agenturu práce",
  source: "Zdroj",
  sourceFor: (title: string) => `: ${title} (otevře se na nové kartě)`,
  checked: (date: string) => `, ověřeno ${date}`,
  disclaimer: "Obecné informace, nikoli právní rada. Než se rozhodnete, ověřte si vše u příslušného úřadu nebo u právníka.",
} satisfies Translation<typeof en>;
