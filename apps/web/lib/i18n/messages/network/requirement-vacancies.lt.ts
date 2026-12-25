import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-vacancies";

export default {
  button: "Kurti darbo skelbimus tiesioginėms paraiškoms",
  failure: "Darbo skelbimai nesukurti",
  created: (count: number) => `Sukurta darbo skelbimų juodraščių: ${formatCount(count, "lt")}. Patikrinkite ir paskelbkite kiekvieną.`,
  askTitle: "Sukurti daugiau darbo skelbimų?",
  more: (linked: number, occupations: number) =>
    `Šis poreikis jau turi susietų darbo skelbimų: ${formatCount(linked, "lt")}. Bus pridėta juodraščių: ${formatCount(occupations, "lt")}, po vieną kiekvienai profesijai.`,
  cancel: "Atšaukti",
  create: "Kurti darbo skelbimus",
} satisfies Translation<typeof en>;
