import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-lifecycle";

export default {
  publish: { label: "Veröffentlichen", done: "Die Stelle ist veröffentlicht" },
  reopen: { label: "Wieder öffnen", done: "Die Stelle ist wieder offen" },
  pause: { label: "Pausieren", done: "Die Stelle ist pausiert" },
  close: {
    label: "Schließen",
    done: "Die Stelle ist geschlossen",
    confirm: {
      title: "Diese Stelle schließen?",
      body: "Sie verschwindet sofort von den öffentlichen Seiten und nimmt keine neuen Bewerbungen an. Sie können sie später wieder öffnen.",
      button: "Stelle schließen",
    },
  },
  fill: {
    label: "Als besetzt markieren",
    done: "Die Stelle ist als besetzt markiert",
    confirm: {
      title: "Diese Stelle als besetzt markieren?",
      body: "Das ist endgültig. Eine besetzte Stelle kann nicht mehr geändert werden und verschwindet sofort von den öffentlichen Seiten.",
      button: "Als besetzt markieren",
    },
  },
  staleOpen: (days: number) => `Seit mehr als ${days} ${plural("de", days, { one: "Tag", other: "Tagen" })} offen`,
  inProgress: (count: number) =>
    plural("de", count, { one: `${count} Bewerbung ist noch in Bearbeitung`, other: `${count} Bewerbungen sind noch in Bearbeitung` }),
  cityBeforePublishing: "Geben Sie vor dem Veröffentlichen die Stadt ein.",
  cityOfVacancy: "Geben Sie die Stadt der Stelle ein.",
} satisfies Translation<typeof en>;
