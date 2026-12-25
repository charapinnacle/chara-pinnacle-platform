import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers-search";

export default {
  filterEmployers: "Filtruoti darbdavius",
  destination: "Paskirties šalis",
  anyDestination: "Bet kuri paskirties šalis",
  noCountry: "Atitinkančios šalies nėra",
  industry: "Sektorius",
  anyIndustry: "Bet kuris sektorius",
  occupation: "Profesija",
  anyOccupation: "Bet kuri profesija",
  noOccupation: "Atitinkančios profesijos nėra",
  minWorkers: "Mažiausias reikalingų darbuotojų skaičius",
  availableOnProfessional: "Prieinama Professional plane.",
  seePlans: "Peržiūrėti planus",
  searching: "Ieškoma...",
  showEmployers: "Rodyti darbdavius",
  saveSearch: "Išsaugoti paiešką",
  notSaved: "Paieškos išsaugoti nepavyko",
  saved: "Paieška išsaugota",
  notDeleted: "Išsaugotos paieškos ištrinti nepavyko",
  deleteLabel: (label: string) => `Ištrinti išsaugotą paiešką: ${label}`,
  deleted: "Išsaugota paieška ištrinta",
  delete: "Ištrinti",
  errors: {
    destination: "Pasirinkite paskirties šalį iš sąrašo.",
    industry: "Pasirinkite sektorių iš sąrašo.",
    occupation: "Pasirinkite profesiją iš sąrašo.",
    workers: "Įveskite darbuotojų skaičių nuo 1 iki 100 000.",
    cursor: "Puslapio nuoroda netinkama, todėl rodomas pirmas puslapis.",
  },
} satisfies Translation<typeof en>;
