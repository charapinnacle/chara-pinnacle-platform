import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./settings-forms";

export default {
  displayName: {
    notSaved: "Nie zapisano imienia i nazwiska",
    saved: "Zapisano imię i nazwisko",
    label: "Twoje imię i nazwisko",
    saving: "Zapisywanie...",
    save: "Zapisz",
    tooLong: "Użyj maksymalnie 100 znaków.",
  },
  emailKinds: {
    notSaved: "Nie zapisano ustawień e-maili",
    saved: "Zapisano ustawienia e-maili",
    legend: "E-maile, które chcesz otrzymywać",
    save: "Zapisz ustawienia e-maili",
  },
} satisfies Translation<typeof en>;
