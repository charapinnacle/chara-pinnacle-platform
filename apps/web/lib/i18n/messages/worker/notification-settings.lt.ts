import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notification-settings";

export default {
  title: "Pranešimų nustatymai",
  description: "Visi pranešimai rodomi platformoje. Pasirinkite, kuriuos iš jų gausite ir el. paštu.",
  newApplications: {
    title: "Naujos paraiškos",
    description: "Pasirinkite, kaip sužinosite apie paraiškas į jūsų darbo skelbimus. Tai taikoma tik jums.",
    onlyWhileOn: "Šis pasirinkimas galioja tik tada, kai skiltyje „El. pašto pranešimai“ įjungti laiškai „Naujos paraiškos“.",
  },
  applicationUpdates: {
    title: "Paraiškų naujienos",
    description: "Siunčiame jums el. laišką kaskart, kai pasikeičia paraiškos etapas, išskyrus atvejus, kai darbdavys ją atidaro.",
    alwaysSent: "El. laiškai apie paraiškų būseną siunčiami visada. Jų išjungti negalima.",
  },
  emailNotifications: {
    title: "El. pašto pranešimai",
    description: "Visi pranešimai rodomi platformoje. Pasirinkite, kuriuos iš jų jums siųsti ir el. paštu.",
  },
  alwaysSent: "Siunčiama visada",
  alwaysSentDescription: "Šie laiškai susiję su jūsų paskyra arba jūsų įsipareigojimais, todėl jų išjungti negalima.",
  delivery: {
    legend: "El. laiškai apie naujas paraiškas",
    immediate: { label: "Iš karto", description: "Po vieną laišką apie kiekvieną naują paraišką, vos ji gaunama." },
    daily_summary: { label: "Dienos suvestinė", description: "Vienas laiškas per dieną 08:00 Vidurio Europos laiku, tik kai yra naujų paraiškų." },
  },
  save: "Išsaugoti",
  notSaved: "Nustatymai neišsaugoti",
  saved: "Pranešimų nustatymai išsaugoti",
  errors: {
    chooseDelivery: "Pasirinkite, kaip gauti laiškus apie naujas paraiškas.",
    chooseKind: "Pasirinkite bent vieną rūšį.",
    onlyEmployers: "Tik darbdavių paskyros gali pasirinkti, kaip siunčiami laiškai apie naujas paraiškas.",
    mandatoryKind: "Visada siunčiamų laiškų išjungti negalima.",
  },
} satisfies Translation<typeof en>;
