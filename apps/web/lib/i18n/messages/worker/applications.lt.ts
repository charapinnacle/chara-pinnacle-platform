import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applications";

export default {
  list: {
    title: "Mano paraiškos",
    description: "Darbo skelbimai, į kuriuos pateikėte paraiškas; naujausi pakeitimai viršuje.",
    emptyTitle: "Dar nepateikėte nė vienos paraiškos",
    emptyDescription: "Čia matysite pateiktas paraiškas ir jų etapą.",
    findVacancies: "Rasti darbo skelbimų",
    noMoreOnPage: "Šiame puslapyje daugiau paraiškų nėra",
    backToFirstPage: "Grįžti į pirmą puslapį",
    noneInStage: "Šiame etape paraiškų nėra",
    clearFilter: "Išvalyti filtrą",
    appliedOn: (date: string) => `Pateikta <time>${date}</time>`,
    lastUpdate: (date: string) => `Paskutinis pakeitimas <time>${date}</time>`,
    pagination: "Puslapiai",
    previousPage: "Ankstesnis puslapis",
    page: (page: number) => `Puslapis ${page}`,
    nextPage: "Kitas puslapis",
  },
  detail: {
    title: "Paraiška",
    alreadyApplied: "Į šį darbo skelbimą jau pateikėte paraišką. Štai ji.",
    stage: "Etapas",
    applied: "Pateikta",
    nextHeading: "Kas paprastai vyksta toliau",
    viewVacancy: "Peržiūrėti darbo skelbimą",
    coverNote: "Jūsų motyvacinis laiškas",
    timeline: "Eiga",
    nextSteps: {
      applied: "Darbdavys gavo jūsų paraišką. Darbdaviai paprastai pirmiausia atidaro naujas paraiškas, todėl jūsiškė turėtų būti peržiūrėta netrukus.",
      viewed: "Darbdavys atidarė jūsų paraišką. Jis gali įtraukti jus į trumpąjį sąrašą, pakviesti į pokalbį arba nuspręsti nebetęsti.",
      shortlisted: "Darbdavys įtraukė jus į trumpąjį sąrašą. Paprastai jis susisiekia, kad suderintų pokalbį arba paprašytų daugiau informacijos.",
      interview: "Darbdavys nori su jumis pasikalbėti. Sekite el. paštą, kuriame gausite datą ir laiką, ir pasiruoškite savo klausimus.",
      offer: "Darbdavys pateikė jums pasiūlymą. Atidžiai jį perskaitykite ir prieš sutikdami paklauskite apie viską, kas neaišku.",
      hired: "Jus įdarbino į šią darbo vietą. Darbdavys papasakos apie tolesnius žingsnius, pavyzdžiui, dokumentus ir darbo pradžios datą.",
      rejected: "Jūsų neatrinko į šią darbo vietą. Tai neturi įtakos kitoms jūsų paraiškoms, ir vis dar galite teikti paraiškas į kitas darbo vietas.",
      withdrawn: "Šią paraišką atsiėmėte. Darbdavys nebeturi prieigos prie bendrintų dokumentų.",
    },
    actors: { you: "Jūs", employer: "Darbdavys", system: "Automatiškai" },
    notes: { you: "Jūsų pastaba", employer: "Darbdavio žinutė", system: "Pastaba" },
  },
  apply: {
    title: "Pateikti paraišką",
    applyFor: (title: string) => `Paraiška: ${title}`,
    completePassport: "Prieš teikdami paraišką, užpildykite savo CHARA Passport",
  },
} satisfies Translation<typeof en>;
