import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-network";

export default {
  eyebrow: "Partnerių tinklas",
  heading: "Įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms",
  forPartnersLink: "Kaip tai veikia partneriams",
  forPartnersLead: "Įtraukite savo įmonę į partnerių katalogus, kuriuose darbdaviai ieško įdarbinimo ir laikinojo įdarbinimo partnerių.",
  howItWorks: "Kaip tai veikia",
  getStarted: "Pradėkite",
  recruitmentHeading: "Įdarbinimo agentūros",
  recruitmentText: "Įtraukite savo įmonę ten, kur darbdaviai ieško įdarbinimo partnerių pagal šalį, profesiją ir sektorių.",
  staffingHeading: "Laikinojo įdarbinimo įmonės",
  staffingText: "Parodykite, kokių darbuotojų ir kur galite pasiūlyti, kad darbdaviai jus rastų, kai jiems reikia personalo.",
  employersHeading: "Raskite įdarbinimo ir laikinojo įdarbinimo partnerių.",
  employersText:
    "Ieškokite įdarbinimo agentūrų ir laikinojo įdarbinimo įmonių kataloguose pagal šalį, profesiją, sektorių ir kalbą. Rezultatai rikiuojami pagal atitinkamus filtrus; jokia įmonė nemoka už aukštesnę vietą.",
  directories: (recruitment: string, staffing: string) =>
    `Darbdaviai įtrauktas įmones randa partnerių kataloguose: <recruitment>${recruitment}</recruitment> ir <staffing>${staffing}</staffing>.`,
  laterPhase: "Darbo jėgos poreikiai ir darbo užsakymai atsiras vėlesniame etape.",
  jobOrders: "Darbdaviai skelbia darbo jėgos poreikius, o įtrauktos įmonės juos randa kaip <link>darbo užsakymus</link>.",
  recruitmentSignUp: "Registruotis kaip įdarbinimo agentūra",
  staffingSignUp: "Registruotis kaip laikinojo įdarbinimo įmonė",
  recruitmentBrowse: "Žiūrėti įdarbinimo agentūras",
  staffingBrowse: "Žiūrėti laikinojo įdarbinimo įmones",
  steps: [
    { title: "Užsiregistruokite", text: "Sukurkite įmonės paskyrą kaip įdarbinimo agentūra arba laikinojo įdarbinimo įmonė." },
    {
      title: "Aprašykite savo įmonę",
      text: "Nurodykite įmonės duomenis, šalis, kurias aptarnaujate, ir profesijas bei sektorius, kuriuose dirbate.",
    },
    {
      title: "Patekite į katalogą",
      text: "Peržiūrėjus jūsų įmonės duomenis, jūsų profilis atsiras partnerių kataloguose, kuriuose ieško darbdaviai.",
    },
  ],
} satisfies Translation<typeof en>;
