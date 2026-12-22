import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-refusals";

export default {
  fields: { first_name: "Vardas", last_name: "Pavardė", current_country: "Dabartinė šalis", occupation_id: "Profesija" },
  fieldsInSentence: { first_name: "vardas", last_name: "pavardė", current_country: "dabartinė šalis", occupation_id: "profesija" },
  addField: {
    first_name: "Pridėti vardą",
    last_name: "Pridėti pavardę",
    current_country: "Pridėti dabartinę šalį",
    occupation_id: "Pridėti profesiją",
  },
  completePassport: "Prieš teikdami paraišką, užpildykite savo CHARA Passport.",
  openPassport: "Atidaryti CHARA Passport",
  addFields: (fields: string) => `Prieš teikdami paraišką, papildykite CHARA Passport: ${fields}.`,
  rateLimitedLater: "Per trumpą laiką išsiuntėte daug paraiškų. Bandykite dar kartą vėliau.",
  rateLimitedIn: (inMinutes: string) => `Per trumpą laiką išsiuntėte daug paraiškų. Bandykite dar kartą ${inMinutes}.`,
  documentNotFound: "Vienas iš pasirinktų dokumentų nebepasiekiamas. Įkelkite puslapį iš naujo ir pasirinkite dar kartą.",
  notCandidate: "Paraiškas teikti gali tik aktyvi kandidato paskyra.",
  accountInactive: "Jūsų paskyra uždaroma, todėl negalite teikti paraiškų. Kad vėl galėtumėte jas teikti, atšaukite uždarymą nustatymuose.",
  goToSettings: "Eiti į nustatymus",
  directHiringBlocked:
    "Tiesioginis įdarbinimas iš jūsų šalies į šio darbo skelbimo šalį neleidžiamas, todėl negalite tiesiogiai teikti paraiškos. Jums gali padėti licencijuotas įdarbinimo partneris.",
  coverNoteTooLong: "Jūsų motyvacinis laiškas per ilgas. Sutrumpinkite jį ir pateikite dar kartą.",
  tooManyDocuments: "Pasirinkote per daug dokumentų. Pasirinkite mažiau ir pateikite dar kartą.",
  fault: (reference: string) => `Paraiškų teikimas laikinai neprieinamas. Bandykite vėliau. Nuoroda: ${reference}.`,
  notFound: "Šios paraiškos rasti nepavyko.",
  notWithdrawable: "Šios paraiškos nebegalima atsiimti. Įkelkite puslapį iš naujo ir pamatysite jos etapą.",
  notSavable: "Šio darbo skelbimo nebegalima išsaugoti.",
  onlyCandidatesSave: "Darbo skelbimus išsaugoti gali tik kandidatai.",
} satisfies Translation<typeof en>;
