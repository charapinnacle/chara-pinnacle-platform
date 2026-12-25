import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-actions";

export default {
  alreadyAdded: "Tai jau yra jūsų CHARA Passport.",
  checkValues: "Patikrinkite reikšmes ir bandykite dar kartą.",
  dateRefused: "Pasirinkite šiandienos arba vėlesnę, ne per tolimą datą.",
  entryGone: "Šio įrašo jūsų CHARA Passport nebėra. Įkelkite puslapį iš naujo.",
  limits: {
    worker_skills: "Pasiekėte įgūdžių limitą savo CHARA Passport.",
    worker_languages: "Pasiekėte kalbų limitą savo CHARA Passport.",
    worker_preferred_countries: "Pasiekėte pageidaujamų šalių limitą savo CHARA Passport.",
    worker_training: "Pasiekėte mokymų įrašų limitą savo CHARA Passport.",
    worker_education: "Pasiekėte išsilavinimo įrašų limitą savo CHARA Passport.",
    worker_employment_history: "Pasiekėte darbo istorijos įrašų limitą savo CHARA Passport.",
    worker_preferred_industries: "Pasiekėte pageidaujamų sektorių limitą savo CHARA Passport.",
  },
  releaseOff: "Darbuotojų paieška šiuo metu neprieinama.",
  wordingChanged: "Sutikimo tekstas pasikeitė. Prieš įjungdami įkelkite puslapį iš naujo ir perskaitykite dabartinę versiją.",
  notActive: "Jūsų kortelė negali būti rodoma, kol paskyra sustabdyta arba šalinama.",
  showCardFirst: "Pirmiausia parodykite savo kortelę darbuotojų paieškoje.",
} satisfies Translation<typeof en>;
