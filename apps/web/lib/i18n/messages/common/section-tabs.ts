import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/common/section-tabs.lt";
import ar from "#translations/common/section-tabs.ar";
import pl from "#translations/common/section-tabs.pl";
import cs from "#translations/common/section-tabs.cs";
import de from "#translations/common/section-tabs.de";

// The tab labels of pages that share one sidebar item; the rest come from navigationMessages(lang).app.
export const en = { openJobOrders: "Open job orders", invitations: "Invitations", searchWorkers: "Search workers" };

export const sectionTabMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./section-tabs.lt"),
  ar: () => import("./section-tabs.ar"),
  pl: () => import("./section-tabs.pl"),
  cs: () => import("./section-tabs.cs"),
  de: () => import("./section-tabs.de"),
});
