import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-analytics";

export default {
  title: "Analitika",
  description: {
    employer: "Kaip jūsų įmonė dirba su partneriais tinkle: tik skaičiai, niekada nerodoma, kuris partneris ką atliko.",
    partner: "Kaip jūsų įmonei sekasi partnerių tinkle: tik skaičiai, niekada nerodoma, kas peržiūrėjo jūsų profilį ar ką atliko.",
  },
  periodLabel: "Laikotarpis",
  periods: { "7d": "Paskutinės 7 dienos", "30d": "Paskutinės 30 dienų", "90d": "Paskutinės 90 dienų", "12m": "Paskutiniai 12 mėnesių" },
  metrics: {
    partner: {
      profile_views: "Profilio peržiūros",
      inquiries: "Gautos užklausos",
      invitations: "Gauti kvietimai",
      responses: "Išsiųsti atsakymai",
      selections: "Kiek kartų pasirinkta",
      submissions: "Pateikti kandidatai",
      hires: "Įdarbinimai",
    },
    employer: {
      profile_views: "Profilio peržiūros",
      inquiries: "Išsiųstos užklausos",
      invitations: "Išsiųsti kvietimai",
      responses: "Gauti atsakymai",
      selections: "Pasirinkti partneriai",
      submissions: "Gauti kandidatai",
      hires: "Įdarbinimai",
    },
  },
  fewerThan: (threshold: number) => `mažiau nei ${threshold}`,
  comparePlans: "Palyginti planus",
  notInPlan: {
    title: "Jūsų planas neapima analitikos",
    partner: "Mokami planai skaičiuoja profilio peržiūras, kvietimus ir atsakymus.",
    employer: "Mokami planai skaičiuoja jūsų siunčiamus kvietimus, gaunamus atsakymus ir partnerių pateikiamus kandidatus.",
    ownerCanChange: "Planą gali pakeisti jūsų įmonės savininkas arba administratorius.",
  },
  noActivity: {
    title: "Veiklos dar nėra",
    partner: "Skaičiai atsiranda kitą dieną po to, kai darbdaviai ar partneriai susidomi jūsų profiliu.",
    employer: "Skaičiai atsiranda kitą dieną po to, kai pakviečiate partnerius arba partneriai atsako į jūsų poreikius.",
    updateProfile: "Atnaujinti profilį",
  },
  downloadCsv: "Atsisiųsti CSV",
  breakdownsInProfessional: "Suskirstymas pagal šalį ir profesiją įtrauktas į Professional planą.",
  byCountry: {
    title: "Pagal šalį",
    partner: "Įmonės, kuri peržiūrėjo jūsų profilį ar su jumis bendradarbiavo, šalis.",
    employer: "Partnerio, kuris su jumis bendradarbiavo, šalis.",
    rowHeader: "Šalis",
  },
  byOccupation: {
    title: "Pagal profesiją",
    description: "Darbo jėgos poreikio profesijos. Poreikis kelioms profesijoms įskaičiuojamas prie kiekvienos iš jų.",
    rowHeader: "Profesija",
  },
  profileViewNote: "Profilio peržiūra skaičiuojama kartą per dieną kiekvienai įmonei. Niekas nemato, kas peržiūrėjo jūsų profilį.",
  thresholdNote: (threshold: number, fewerThan: string) =>
    `Mažesnis nei ${threshold} skaičius rodomas kaip „${fewerThan}“, todėl pagal jį neįmanoma atpažinti jokios įmonės.`,
  totals: "Bendri skaičiai",
  periodRange: (from: string, to: string) => `${from} – ${to}`,
  metric: "Rodiklis",
  count: "Skaičius",
  nothingToBreakDown: "Šiuo laikotarpiu nėra ką suskirstyti.",
  exportRefusals: {
    notFound: "Nerasta",
    notInPlan: "Jūsų planas neapima analitikos eksporto. Jį apima Enterprise planas.",
  },
} satisfies Translation<typeof en>;
