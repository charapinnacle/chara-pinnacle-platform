import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved";

export default {
  title: "Išsaugoti darbo skelbimai",
  description:
    "Jūsų atrinkti skelbimai, naujausi viršuje. Nebegaliojantis darbo skelbimas čia pažymimas ir praėjus kuriam laikui po uždarymo pašalinamas iš sąrašo.",
  notRemoved: "Darbo skelbimas nepašalintas",
  removed: "Darbo skelbimas pašalintas iš išsaugotų",
  open: "Galioja",
  noLongerOpen: "Nebegalioja",
  applied: "Paraiška pateikta",
  unavailable: "Šis darbo skelbimas nebepasiekiamas",
  savedOn: (date: string) => `Išsaugota <time>${date}</time>`,
  viewApplication: (title: string) => `Peržiūrėti savo paraišką<sr>: ${title}</sr>`,
  quickApply: (title: string) => `Greitai pateikti paraišką<sr>: ${title}</sr>`,
  unsave: (title: string) => `Pašalinti iš išsaugotų<sr>, darbo skelbimas: ${title}</sr>`,
  noLongerAvailable: "nebepasiekiamas",
  noMoreOnPage: "Šiame puslapyje daugiau išsaugotų skelbimų nėra",
  backToFirstPage: "Grįžti į pirmą puslapį",
  emptyTitle: "Išsaugotų darbo skelbimų dar nėra",
  emptyDescription: "Išsaugokite darbo skelbimą, kad jis būtų čia.",
  findJobs: "Ieškoti darbo",
  nextPage: "Kitas puslapis",
} satisfies Translation<typeof en>;
