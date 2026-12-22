import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-forms";

export default {
  cancel: "Atšaukti",
  messageOptional: "Žinutė (neprivaloma)",
  invite: {
    button: "Pakviesti į darbą",
    buttonLabel: (worker: string) => `Pakviesti į darbą: ${worker}`,
    title: "Pakvietimas teikti paraišką į darbo skelbimą",
    failure: "Kvietimas neišsiųstas",
    sentTitle: "Kvietimas išsiųstas",
    sentDescription: "Darbuotojas gali pateikti paraišką iš pokalbio.",
    intro: "Darbuotojas matys darbo skelbimą su mygtuku paraiškai pateikti. Paraiška teikiama kaip į bet kurį darbo skelbimą: darbuotojas pats pasirenka, kuo pasidalyti.",
    vacancy: "Darbo skelbimas",
    vacancyPlaceholder: "Pasirinkite aktyvų darbo skelbimą",
    submit: "Siųsti kvietimą",
  },
  inquiry: {
    button: "Siųsti užklausą",
    to: (partner: string) => ` įmonei ${partner}`,
    title: (partner: string) => `Užklausa įmonei ${partner}`,
    failure: "Užklausa neišsiųsta",
    sentTitle: "Užklausa išsiųsta",
    sentDescription: (partner: string) => `Įmonė ${partner} gali atsakyti pokalbyje.`,
    openConversation: (partner: string) => `Atidaryti pokalbį su įmone ${partner}`,
    intro: (partner: string, sender: string) =>
      `Įmonė ${partner} matys pavadinimą „${sender}“ ir jūsų užklausą, o atsakys pokalbyje. Užklausa skaičiuojama kaip viena jūsų plano žinutė.`,
    yourInquiry: "Jūsų užklausa",
    submit: "Siųsti užklausą",
  },
  workforce: {
    button: "Prašyti darbuotojų",
    from: (partner: string) => ` iš įmonės ${partner}`,
    title: (partner: string) => `Darbuotojų prašymas įmonei ${partner}`,
    failure: "Darbuotojų prašymas neišsiųstas",
    sentTitle: "Darbuotojų prašymas išsiųstas",
    sentDescription: "Sukurtas poreikio juodraštis. Užpildykite ir paskelbkite jį, kad partneris galėtų atsakyti.",
    intro: (partner: string) =>
      `Įmonė ${partner} kviečiama į privatų poreikio juodraštį su šiais duomenimis ir matys jūsų organizacijos pavadinimą. Ji gali rašyti pokalbyje, o atsakymą pateiks, kai paskelbsite poreikį.`,
    occupation: "Profesija",
    occupationPlaceholder: "Pasirinkite profesiją",
    noOccupation: "Tokios profesijos nėra",
    quantity: "Darbuotojų skaičius",
    destination: "Darbo šalis",
    destinationPlaceholder: "Pasirinkite šalį",
    noCountry: "Tokios šalies nėra",
    city: "Miestas arba regionas",
    cityPlaceholder: "Įveskite miestą arba regioną",
    noSuggestion: "Pasiūlymų nėra",
    startDate: "Pradžios data",
    submit: "Siųsti prašymą",
  },
} satisfies Translation<typeof en>;
