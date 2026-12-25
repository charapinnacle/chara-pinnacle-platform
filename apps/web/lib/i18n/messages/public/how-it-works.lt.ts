import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./how-it-works";

const B = BRAND_NAME;

export default {
  title: `Kaip veikia ${B}`,
  lead: "Viena vieta, kur darbuotojai randa darbo skelbimus, o darbdaviai – kandidatus.",
  forWorkers: "Darbuotojams",
  forEmployers: "Darbdaviams",
  workerSteps: [
    {
      title: "Sukurkite profilį",
      text: "Susikurkite paskyrą ir užpildykite profilį: profesija, įgūdžiai, kalbos, patirtis ir dokumentai.",
    },
    { title: "Ieškokite darbo skelbimų", text: "Ieškokite laisvų darbo vietų pagal šalį, profesiją, sektorių, atlyginimą ir kitus kriterijus." },
    { title: "Pateikite paraišką", text: "Pateikite paraišką į darbo skelbimą ir pasirinkite, kuriuos dokumentus darbdavys galės matyti." },
    { title: "Stebėkite paraišką", text: "Stebėkite kiekvieną paraišką eigos sekiklyje, kol darbdavys priims sprendimą." },
  ],
  employerSteps: [
    { title: "Užsiregistruokite", text: "Užregistruokite savo organizaciją ir pakvieskite komandą." },
    { title: "Paskelbkite", text: "Paskelbkite darbo skelbimą su vieta, atlyginimu ir sąlygomis." },
    {
      title: "Vertinkite kandidatus",
      text: "Peržiūrėkite kandidatus, perkelkite juos per atrankos etapus ir atrinkite geriausius į trumpąjį sąrašą.",
    },
    {
      title: "Pasirinkite planą",
      text: "Pasirinkite planą savo organizacijos atsiskaitymų puslapyje, kai jums reikės daugiau darbo skelbimų ar komandos narių.",
    },
  ],
} satisfies Translation<typeof en>;
