import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./retention";

export default {
  intro:
    "Duomenis, senesnius nei jų laikotarpis, ištrina kasdienis saugojimo valymas. Pakeitimas taikomas nuo kito valymo ir įrašomas su senu bei nauju laikotarpiu ir jūsų nurodyta priežastimi.",
  empty: "Saugojimo laikotarpiai nenustatyti",
  caption: "Saugojimo laikotarpiai",
  columns: { data: "Duomenys", days: "Dienos", months: "Mėnesiai", actions: "Veiksmai" },
  migrationOnly: "Keičiama tik migracija",
  lessThanMonth: "mažiau nei 1 mėnuo",
  months: (count: number) =>
    `${formatCount(count, "lt")} ${plural("lt", count, { one: "mėnuo", few: "mėnesiai", many: "mėnesio", other: "mėnesių" })}`,
  period: (days: number, months: string) =>
    `${formatCount(days, "lt")} ${plural("lt", days, { one: "diena", few: "dienos", many: "dienos", other: "dienų" })} (${months})`,
  change: (label: string) => `Keisti<sr>: ${label}</sr>`,
  failure: "Saugojimo laikotarpis neišsaugotas",
  nothingChanged: "Niekas nepakeista. Įveskite naują laikotarpį.",
  saved: (label: string) => `Išsaugota: ${label}`,
  now: (period: string) => `Dabar: ${period}`,
  changeLine: (label: string, from: string, to: string) => `${label}: ${from} → ${to}`,
  shorterWarning: "Įrašai, senesni nei naujas laikotarpis, bus ištrinti per kitą kasdienį saugojimo valymą ir jų nebus galima atkurti.",
  back: "Atgal",
  save: "Išsaugoti laikotarpį",
  periodInDays: "Laikotarpis dienomis",
  daysHint: "Sveikasis skaičius nuo 1 iki 3650 dienų (10 metų).",
  reviewChange: "Peržiūrėti pakeitimą",
  errors: {
    reason: "Nurodykite nuo 10 iki 500 simbolių priežastį.",
    days: "Įveskite sveikąjį dienų skaičių nuo 1 iki 3650.",
    notEditable: "Šio laikotarpio čia keisti negalima.",
  },
} satisfies Translation<typeof en>;
