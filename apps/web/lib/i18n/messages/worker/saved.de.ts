import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved";

export default {
  title: "Gespeicherte Stellen",
  description:
    "Ihre Merkliste, die neuesten zuerst. Eine Stelle, die nicht mehr offen ist, wird hier markiert und einige Zeit nach ihrer Schließung aus der Liste entfernt.",
  notRemoved: "Die Stelle wurde nicht entfernt",
  removed: "Stelle aus Ihrer Merkliste entfernt",
  open: "Offen",
  noLongerOpen: "Nicht mehr offen",
  applied: "Beworben",
  unavailable: "Diese Stelle ist nicht mehr verfügbar",
  savedOn: (date: string) => `Gespeichert am <time>${date}</time>`,
  viewApplication: (title: string) => `Ihre Bewerbung ansehen<sr>: ${title}</sr>`,
  quickApply: (title: string) => `Schnell bewerben<sr>: ${title}</sr>`,
  unsave: (title: string) => `Nicht mehr merken<sr>, Stelle: ${title}</sr>`,
  noLongerAvailable: "nicht mehr verfügbar",
  noMoreOnPage: "Keine weiteren gespeicherten Stellen auf dieser Seite",
  backToFirstPage: "Zurück zur ersten Seite",
  emptyTitle: "Noch keine gespeicherten Stellen",
  emptyDescription: "Speichern Sie eine Stelle, um sie hier zu behalten.",
  findJobs: "Jobs finden",
  nextPage: "Nächste Seite",
} satisfies Translation<typeof en>;
