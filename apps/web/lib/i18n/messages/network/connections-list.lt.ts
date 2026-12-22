import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-list";

export default {
  visitorFollow: "Sekti",
  visitorLogInToFollow: "Prisijunkite, kad galėtumėte sekti",
  toggle: {
    save: {
      on: "Išsaugota",
      off: "Išsaugoti partnerį",
      failure: "Jūsų išsaugoti partneriai nepakeisti",
      added: (name: string) => `Išsaugota: ${name}`,
      removed: (name: string) => `Pašalinta iš išsaugotų partnerių: ${name}`,
    },
    follow: {
      on: "Sekama",
      off: "Sekti",
      failure: "Jūsų sekamos įmonės nepakeistos",
      added: (name: string) => `Sekate: ${name}`,
      removed: (name: string) => `Nebesekate: ${name}`,
    },
  },
  rows: {
    saved: {
      remove: "Pašalinti",
      at: "Išsaugota",
      failure: "Partnerio pašalinti nepavyko",
      removed: (name: string) => `Pašalinta iš išsaugotų partnerių: ${name}`,
    },
    following: {
      remove: "Nebesekti",
      at: "Sekama nuo",
      failure: "Nepavyko nustoti sekti įmonės",
      removed: (name: string) => `Nebesekama: ${name}`,
    },
  },
  nothingMore: "Šiame puslapyje daugiau nieko nėra",
  backToFirst: "Grįžti į pirmą puslapį",
  nextPage: "Kitas puslapis",
} satisfies Translation<typeof en>;
