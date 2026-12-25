import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./steps";

export default {
  journeys: {
    company: ["Įmonė", "Saugumas", "Paruošta"],
    partner: ["Įmonė", "Kur teikiate paslaugas", "Ką siūlote", "Įsipareigojimai", "Saugumas", "Paruošta"],
    worker: ["Jūsų profilis", "Paruošta"],
  },
  partnerHints: [
    "Pavadinimas, šalis ir registracija",
    "Šalys, su kuriomis dirbate",
    "Profesijos ir įdarbinimo būdas",
    "Įsipareigojimas „moka darbdavys“",
    "Dviejų veiksmų patvirtinimas",
    "Pateikimas peržiūrai",
  ],
  stepOf: (step: number, total: number) => `Žingsnis ${step} iš ${total}: `,
  done: "atlikta",
  moreInformationRequested: "Prašoma daugiau informacijos",
  moreInformationRequestedNote: "prašoma daugiau informacijos",
  settingUp: "Paskyros nustatymas",
  eachStepSaved: "Kiekvienas žingsnis išsaugomas, kai tęsiate. Prieš įtraukdama jūsų įmonę į sąrašą, mūsų komanda ją peržiūri.",
} satisfies Translation<typeof en>;
