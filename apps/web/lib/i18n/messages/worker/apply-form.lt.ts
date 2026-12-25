import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./apply-form";

export default {
  failureTitle: "Nepavyko pateikti paraiškos",
  coverNote: "Motyvacinis laiškas (neprivaloma)",
  documents: "Bendrinami dokumentai",
  noDocuments: "Dar neturite dokumentų. Vis tiek galite pateikti paraišką arba <link>pirmiausia pridėti dokumentų</link>.",
  consent: (employer: string) => `Sutinku šiai paraiškai bendrinti pasirinktus dokumentus su įmone ${employer}`,
  submitting: "Pateikiama",
  submit: "Pateikti paraišką",
  crossBorder:
    "Įdarbinimui kitoje šalyje gali būti taikomi teisiniai reikalavimai, pavyzdžiui, darbo leidimai ir vizos. Prieš priimdami pasiūlymą, išsiaiškinkite, kas taikoma jums ir darbdavio šaliai.",
  errors: {
    coverNoteTooLong: (max: number) =>
      `Motyvacinis laiškas negali būti ilgesnis nei ${max} ${plural("lt", max, { one: "simbolio", few: "simbolių", many: "simbolio", other: "simbolių" })}`,
    tooManyDocuments: (max: number) =>
      `Pasirinkite ne daugiau kaip ${max} ${plural("lt", max, { one: "dokumentą", few: "dokumentus", many: "dokumento", other: "dokumentų" })}`,
    consentRequired: "Patvirtinkite, kad sutinkate bendrinti pasirinktus dokumentus.",
  },
  hiringRules: {
    region: "Jūsų šalies įdarbinimo taisyklės",
    headings: {
      licensed_partner_required: "Teikite paraišką per licencijuotą įdarbinimo partnerį",
      blocked: "Iš jūsų šalies tiesiogiai teikti paraiškų negalima",
    },
    findLicensedPartners: "Rasti licencijuotų įdarbinimo partnerių",
  },
  notAccepting: "Šiam darbo skelbimui paraiškos nebepriimamos",
  findVacancies: "Rasti darbo skelbimų",
} satisfies Translation<typeof en>;
