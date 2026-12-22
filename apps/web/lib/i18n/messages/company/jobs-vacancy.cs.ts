import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-vacancy";

export default {
  occupation: "Povolání",
  industry: "Odvětví",
  location: "Místo",
  employmentType: "Typ zaměstnání",
  experience: "Praxe",
  salary: "Mzda",
  notStated: "Neuvedeno",
  accommodation: "Ubytování",
  visaSupport: "Podpora s vízem",
  recruitment: "Preferovaní uchazeči",
  published: "Zveřejněno",
  yes: "Ano",
  no: "Ne",
  description: "Popis",
  basedIn: (country: string) => `Sídlo: ${country}`,
  industryOf: (industry: string) => `Odvětví: ${industry}`,
  previewNote: "Tlačítka Podat žádost a Uložit nabídku budou fungovat po zveřejnění nabídky.",
  appliedOn: (date: string, stage: string) => `Žádost jste podali ${date}, fáze: ${stage}`,
  viewApplication: "Zobrazit vaši žádost",
  withdrew: "Svou žádost jste stáhli",
  applyAgain: "Podat žádost znovu",
  onlyCandidates: "Podávat žádosti o nabídky nebo je ukládat mohou jen uchazeči.",
  visitorNote: "Chcete-li podat žádost nebo nabídku uložit, přihlaste se jako uchazeč a pak se vrátíte k této nabídce.",
} satisfies Translation<typeof en>;
