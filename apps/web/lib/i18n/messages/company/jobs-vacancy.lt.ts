import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-vacancy";

export default {
  occupation: "Profesija",
  industry: "Sektorius",
  location: "Vieta",
  employmentType: "Įdarbinimo tipas",
  experience: "Patirtis",
  salary: "Atlyginimas",
  notStated: "Nenurodyta",
  accommodation: "Apgyvendinimas",
  visaSupport: "Pagalba dėl vizos",
  recruitment: "Pageidaujami kandidatai",
  published: "Paskelbta",
  yes: "Taip",
  no: "Ne",
  description: "Aprašymas",
  basedIn: (country: string) => `Būstinė: ${country}`,
  industryOf: (industry: string) => `Sektorius: ${industry}`,
  previewNote: "Mygtukai „Pateikti paraišką“ ir „Išsaugoti“ veiks, kai darbo skelbimas bus paskelbtas.",
  appliedOn: (date: string, stage: string) => `Paraišką pateikėte ${date}. Etapas: ${stage}`,
  viewApplication: "Peržiūrėti savo paraišką",
  withdrew: "Atsiėmėte savo paraišką",
  applyAgain: "Pateikti paraišką dar kartą",
  onlyCandidates: "Teikti paraiškas ir išsaugoti darbo skelbimus gali tik kandidatai.",
  visitorNote: "Norėdami pateikti paraišką ar išsaugoti, prisijunkite kaip kandidatas, ir grįšite į šį darbo skelbimą.",
} satisfies Translation<typeof en>;
