import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  title: "Teisiniai dokumentai",
  filter: "Filtruoti teisinius dokumentus",
  documents: "Dokumentai",
  applyFilter: "Taikyti filtrą",
  groups: { all: "Visi dokumentai", partner: "Partnerių tinklas" },
  currentTitle: "Galiojančios versijos",
  currentDescription: "0 versija yra juodraščio vietos rezervas, kol bus paskelbtas pirmasis patvirtintas tekstas.",
  caption: "Galiojančios teisinių dokumentų versijos",
  columns: ["Dokumentas", "Pavadinimas", "Versija", "Būsena", "Paskelbta", "Priėmė galiojančią versiją", "Nauja versija"],
  draft: "Juodraštis",
  approved: "Patvirtinta",
  published: "Paskelbta",
  notInSignUp: "Nėra registracijos sąraše",
  publish: (slug: string) => `Paskelbti<sr> naują dokumento ${slug} versiją</sr>`,
  publishTitle: "Paskelbti naują versiją",
  publishDescription:
    "Nauja versija iš karto tampa vieša. Visi, priėmę dokumentą, gauna el. laišką; naują sutarties versiją taip pat reikia dar kartą priimti kito prisijungimo metu, apie Privatumo politiką tik pranešama.",
  audiences: {
    worker: "Darbuotojai",
    company: "Darbdaviai",
    recruitment_company: "Įdarbinimo agentūros",
    staffing_company: "Laikinojo įdarbinimo įmonės",
    "org:recruitment_company": "Įdarbinimo agentūrų organizacijos",
    "org:staffing_company": "Laikinojo įdarbinimo įmonių organizacijos",
  },
  acceptance: (audience: string, accepted: number, total: number) => `${audience}: ${formatCount(accepted, "lt")} iš ${formatCount(total, "lt")}`,
  exportAll: "Eksportuoti visas versijas",
  exportFailed: "Eksportuoti nepavyko",
  exported: "Eksporto failas atsisiųstas",
  form: {
    failure: "Dokumentas nepaskelbtas",
    publishedVersion: (version: number) => `Paskelbta ${version} versija`,
    document: (slug: string) => `Dokumentas: ${slug}`,
    slug: "Dokumento vardas",
    slugHint: "Mažosios raidės, skaitmenys ir brūkšneliai, pavyzdžiui, privacy-policy. Naujas vardas pradedamas nuo 1 versijos.",
    title: "Pavadinimas",
    body: "Dokumento tekstas",
    changeSummary: "Pakeitimų santrauka",
    changeSummaryHint:
      "Privaloma, nuo 10 iki 1000 simbolių. Ji el. paštu išsiunčiama visiems, priėmusiems dokumentą. Sutartis reikia dar kartą priimti kito prisijungimo metu; apie Privatumo politiką tik pranešama.",
    isDraft:
      "Šis tekstas yra juodraštis: teisininkai jo dar nepatvirtino. Puslapyje rodoma juodraščio juosta. Juodraštis iš karto tampa galiojančia versija ir visų, priėmusių dokumentą, prašoma jį priimti dar kartą, todėl juodraščius skelbkite tik dokumentams, kurių dar niekas nepriėmė.",
    submit: "Paskelbti naują versiją",
  },
  overview: {
    manage: "Tvarkyti teisinius dokumentus",
    version: (version: number) => `${version} versija`,
  },
} satisfies Translation<typeof en>;
