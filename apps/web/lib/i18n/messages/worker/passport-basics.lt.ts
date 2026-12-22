import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-basics";

export default {
  firstName: "Vardas",
  lastName: "Pavardė",
  headline: "Antraštė",
  headlineHint:
    "Viena eilutė apie jūsų darbą, pavyzdžiui, „Suvirintojas, turintis 6 metų patirtį“. Neįveskite asmens dokumentų numerių, gimimo datos, religijos, sveikatos ar kitų jautrių duomenų.",
  currentCountry: "Dabartinė šalis",
  city: "Miestas (neprivaloma)",
  cityHint: "Darbdaviai jį mato tik jūsų jiems išsiųstoje paraiškoje.",
  typeCity: "Įveskite miestą",
  noSuggestion: "Pasiūlymų nėra",
  save: "Išsaugoti duomenis",
  failed: "Nepavyko išsaugoti jūsų duomenų",
  saved: "Jūsų duomenys išsaugoti",
  createFailed: "Nepavyko sukurti jūsų CHARA Passport",
  created: "Jūsų CHARA Passport sukurtas",
  creating: "Kuriamas jūsų CHARA Passport...",
  create: "Sukurti CHARA Passport",
} satisfies Translation<typeof en>;
