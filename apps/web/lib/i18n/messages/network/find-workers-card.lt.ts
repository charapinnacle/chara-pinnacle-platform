import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-card";

export default {
  experience: "Patirtis",
  availability: "Galimybė pradėti darbą",
  livesIn: "Gyvenamoji šalis",
  languages: "Kalbos",
  skills: "Įgūdžiai",
  preferredCountries: "Pageidaujamos šalys",
  mayWorkIn: "Teisė dirbti",
  preferredIndustries: "Pageidaujami sektoriai",
  preferredEmploymentTypes: "Pageidaujamos užimtumo rūšys",
  training: "Mokymai",
  employmentHistory: "Darbo istorija",
  noneAdded: "Nepridėta",
  occupationNotSet: "Profesija nenurodyta",
  availableNow: "Gali pradėti iš karto",
  availableFrom: (date: string) => `Gali pradėti nuo ${date}`,
  notAvailable: "Šiuo metu negali pradėti darbo",
  noExperience: "Patirties dar nėra",
  yearsOfExperience: (years: number) =>
    plural("lt", years, { one: `${years} metų patirtis`, few: `${years} metų patirtis`, many: `${years} metų patirtis`, other: `${years} metų patirtis` }),
  since: (month: string) => `nuo ${month}`,
  period: (from: string, to: string) => `${from} – ${to}`,
  roleIn: (role: string, country: string, period: string) => `${role}, ${country}, ${period}`,
  shows: [
    "Jūsų antraštė, profesija, įgūdžiai ir patirties metai",
    "Jūsų kalbos ir galimybė pradėti darbą",
    "Šalis, kurioje gyvenate, pageidaujamos šalys ir šalys, kuriose galite dirbti",
    "Mokymai, darbo istorija ir pageidaujami sektoriai, tik jei juos įjungsite",
  ],
  neverShows: [
    "Jūsų vardas ar nuotrauka",
    "Jūsų el. pašto adresas, telefono numeris ar kiti kontaktiniai duomenys",
    "Jūsų dokumentai, pavyzdžiui, CV",
    "Jūsų buvusių darbdavių pavadinimai",
  ],
} satisfies Translation<typeof en>;
