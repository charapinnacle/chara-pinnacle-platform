import { defineMessages } from "@/lib/i18n/messages";

// The tab labels of pages that share one sidebar item; the rest come from navigationMessages(lang).app.
export const en = { openJobOrders: "Open job orders", invitations: "Invitations", searchWorkers: "Search workers" };

export const sectionTabMessages = await defineMessages(en, {
  lt: () => import("./section-tabs.lt"),
  ar: () => import("./section-tabs.ar"),
  pl: () => import("./section-tabs.pl"),
  cs: () => import("./section-tabs.cs"),
  de: () => import("./section-tabs.de"),
});
