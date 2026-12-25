import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review-controls";

export default {
  checklist: "Patikros kontrolinis sąrašas",
  staffChecks: {
    legalEntity: "Juridinis asmuo atitinka viešąjį registrą",
    website: "Svetainė priklauso įmonei",
    licences: "Licencijos peržiūrėtos",
  },
  checklistRequired: "Prieš patvirtindami pažymėkite visus kontrolinio sąrašo punktus.",
  decisions: {
    approve: {
      open: "Patvirtinti ir įtraukti į sąrašą",
      title: "Įtraukti partnerį į sąrašą",
      confirm: "Įtraukti partnerį",
      audience: "Saugoma patikros įraše. Įmonei pranešama, kad ji įtraukta į sąrašą, be šios priežasties.",
    },
    request_info: {
      open: "Prašyti informacijos",
      title: "Prašyti informacijos",
      confirm: "Siųsti prašymą",
      audience: "Įmonė perskaitys šią žinutę kartu su iš naujo atvertu žingsniu.",
    },
    decline: {
      open: "Atmesti",
      title: "Atmesti partnerį",
      confirm: "Atmesti partnerį",
      audience: "Įmonė perskaitys šį priežasčių paaiškinimą. Atmetimas yra galutinis.",
    },
  },
  notSaved: "Sprendimas neišsaugotas",
  stepToReopen: "Iš naujo atveriamas žingsnis",
  chooseAStep: "Pasirinkite žingsnį",
  messageToCompany: "Žinutė įmonei",
  reasonRequired: (max: number) => `Privaloma, nuo 10 iki ${max} simbolių.`,
  couldNotOpenFile: "Nepavyko atidaryti failo",
  fileOpening: "Failas atidaromas",
  openEvidence: "Atidaryti įrodymą",
  openEvidenceFor: (country: string) => `Atidaryti įrodymą (šalis: ${country})`,
} satisfies Translation<typeof en>;
