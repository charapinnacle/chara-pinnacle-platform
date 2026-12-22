import { defineMessages } from "@/lib/i18n/messages";

// The tab labels of pages that share one sidebar item; the rest come from navigationMessages(lang).app.
export const sectionTabMessages = defineMessages({
  en: { openJobOrders: "Open job orders", invitations: "Invitations", searchWorkers: "Search workers" },
  lt: { openJobOrders: "Atviri užsakymai", invitations: "Kvietimai", searchWorkers: "Ieškoti darbuotojų" },
  ar: { openJobOrders: "طلبات التوظيف المفتوحة", invitations: "الدعوات", searchWorkers: "البحث عن عمال" },
  pl: { openJobOrders: "Otwarte zlecenia", invitations: "Zaproszenia", searchWorkers: "Szukaj pracowników" },
  cs: { openJobOrders: "Otevřené zakázky", invitations: "Pozvánky", searchWorkers: "Hledat pracovníky" },
  de: { openJobOrders: "Offene Aufträge", invitations: "Einladungen", searchWorkers: "Arbeitskräfte suchen" },
});
