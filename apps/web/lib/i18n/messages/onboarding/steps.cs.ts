import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./steps";

export default {
  journeys: {
    company: ["Společnost", "Zabezpečení", "Hotovo"],
    partner: ["Společnost", "Kde působíte", "Co nabízíte", "Závazky", "Zabezpečení", "Hotovo"],
    worker: ["Váš profil", "Hotovo"],
  },
  partnerHints: [
    "Název, země a registrace",
    "Země, se kterými spolupracujete",
    "Profese a způsob náboru",
    "Závazek „platí zaměstnavatel“",
    "Dvoufázové ověření",
    "Odeslání ke kontrole",
  ],
  stepOf: (step: number, total: number) => `Krok ${step} z ${total}: `,
  done: "hotovo",
  moreInformationRequested: "Vyžádány další informace",
  moreInformationRequestedNote: "vyžádány další informace",
  settingUp: "Nastavení účtu",
  eachStepSaved: "Každý krok se uloží, když budete pokračovat. Náš tým společnost zkontroluje, než ji zveřejní.",
} satisfies Translation<typeof en>;
