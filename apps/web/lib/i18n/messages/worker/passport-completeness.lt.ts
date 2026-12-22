import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-completeness";

export default {
  complete: "užpildyta",
  meter: "CHARA Passport užpildymas",
  next: "Toliau:",
  profileComplete: "Profilis užpildytas",
  nudgeLabel: "Užpildykite savo CHARA Passport",
  nudge: "Išsamus CHARA Passport suteikia darbdaviams daugiau informacijos sprendimams.",
  done: "atlikta",
  notDone: "neatlikta",
  howCalculated: "Kaip tai apskaičiuojama?",
  explanation: "Rezultatas – tai jūsų užpildytų punktų taškų suma iš 100. Niekas kita neskaičiuojama.",
  points: (label: string, weight: number) =>
    `${label}: ${weight} ${plural("lt", weight, { one: "taškas", few: "taškai", other: "taškų" })}`,
  items: {
    names: { label: "Vardas ir šalis", rule: "Jūsų vardas, pavardė ir šalis" },
    occupation: { label: "Profesija", rule: "Profesija, pasirinkta iš ISCO-08 sąrašo" },
    skills: { label: "Įgūdžiai", rule: "Bent 3 įgūdžiai" },
    cv: { label: "CV", rule: "CV, sėkmingai praėjęs failo patikrą" },
    languages: { label: "Kalbos", rule: "Bent 1 kalba" },
    experience: { label: "Patirtis metais", rule: "Bet koks metų skaičius, įskaitant 0" },
    availability: { label: "Galimybė pradėti darbą", rule: "Bet koks pasirinkimas, įskaitant „Šiuo metu negaliu pradėti“" },
    authorization: { label: "Leidimas dirbti", rule: "Bent viena šalis, kurioje leidimas dirbti dar galioja" },
    headline: { label: "Antraštė", rule: "Netuščia antraštė" },
    training: { label: "Mokymai", rule: "Bent 1 mokymų įrašas" },
    employmentHistory: { label: "Darbo istorija", rule: "Bent 1 darbo istorijos įrašas" },
  },
} satisfies Translation<typeof en>;
