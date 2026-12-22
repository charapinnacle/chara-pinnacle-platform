import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-list";

export default {
  visitorFollow: "Folgen",
  visitorLogInToFollow: "Anmelden, um zu folgen",
  toggle: {
    save: {
      on: "Gespeichert",
      off: "Partner speichern",
      failure: "Ihre gespeicherten Partner wurden nicht geändert",
      added: (name: string) => `${name} gespeichert`,
      removed: (name: string) => `${name} aus Ihren gespeicherten Partnern entfernt`,
    },
    follow: {
      on: "Sie folgen",
      off: "Folgen",
      failure: "Ihre gefolgten Unternehmen wurden nicht geändert",
      added: (name: string) => `Sie folgen ${name}`,
      removed: (name: string) => `Sie folgen ${name} nicht mehr`,
    },
  },
  rows: {
    saved: {
      remove: "Entfernen",
      at: "Gespeichert am",
      failure: "Der Partner wurde nicht entfernt",
      removed: (name: string) => `${name} aus Ihren gespeicherten Partnern entfernt`,
    },
    following: {
      remove: "Nicht mehr folgen",
      at: "Gefolgt seit",
      failure: "Sie folgen dem Unternehmen weiterhin",
      removed: (name: string) => `Sie folgen ${name} nicht mehr`,
    },
  },
  nothingMore: "Auf dieser Seite gibt es nichts mehr",
  backToFirst: "Zurück zur ersten Seite",
  nextPage: "Nächste Seite",
} satisfies Translation<typeof en>;
