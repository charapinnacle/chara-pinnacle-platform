import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notification-settings";

export default {
  title: "Nastavení oznámení",
  description: "Všechna oznámení se zobrazují na platformě. Vyberte, která vám mají chodit také e-mailem.",
  newApplications: {
    title: "Nové žádosti",
    description: "Vyberte, jak se dozvíte o žádostech na vaše nabídky práce. Platí to pouze pro vás.",
    onlyWhileOn: "Tato volba platí pouze tehdy, když jsou e-maily „Nové žádosti“ zapnuté v sekci E-mailová oznámení.",
  },
  applicationUpdates: {
    title: "Aktualizace žádostí",
    description: "Pošleme vám e-mail pokaždé, když se změní fáze žádosti, kromě případu, kdy ji zaměstnavatel otevře.",
    alwaysSent: "E-maily o stavu žádostí se odesílají vždy. Nelze je vypnout.",
  },
  emailNotifications: {
    title: "E-mailová oznámení",
    description: "Všechna oznámení se zobrazují na platformě. Vyberte, která vám mají být zasílána také e-mailem.",
  },
  alwaysSent: "Odesílá se vždy",
  alwaysSentDescription: "Tyto e-maily se týkají vašeho účtu nebo vašich povinností a nelze je vypnout.",
  delivery: {
    legend: "E-maily o nových žádostech",
    immediate: { label: "Okamžitě", description: "Jeden e-mail za každou novou žádost, jakmile dorazí." },
    daily_summary: { label: "Denní souhrn", description: "Jeden e-mail denně v 08:00 středoevropského času, pouze pokud jsou nové žádosti." },
  },
  save: "Uložit",
  notSaved: "Nastavení se neuložilo",
  saved: "Nastavení oznámení uloženo",
  errors: {
    chooseDelivery: "Vyberte, jak chcete dostávat e-maily o nových žádostech.",
    chooseKind: "Vyberte alespoň jeden druh.",
    onlyEmployers: "Způsob zasílání e-mailů o nových žádostech mohou volit pouze účty zaměstnavatelů.",
    mandatoryKind: "E-maily, které se odesílají vždy, nelze vypnout.",
  },
} satisfies Translation<typeof en>;
