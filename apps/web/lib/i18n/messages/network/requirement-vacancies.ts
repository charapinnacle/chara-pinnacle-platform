import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The copy of an open workforce requirement into draft vacancies (FR-M1 AC10): the button, its question and its toast.
export const en = {
  button: "Create vacancies for direct applications",
  failure: "The vacancies were not created",
  created: (count: number) =>
    `${formatCount(count, "en")} draft ${plural("en", count, { one: "vacancy", other: "vacancies" })} created. Check and publish each one.`,
  askTitle: "Create more vacancies?",
  more: (linked: number, occupations: number) =>
    `This requirement already has ${formatCount(linked, "en")} linked ${plural("en", linked, { one: "vacancy", other: "vacancies" })}. ${formatCount(occupations, "en")} draft ${plural("en", occupations, { one: "vacancy", other: "vacancies" })} will be added, one per occupation.`,
  cancel: "Cancel",
  create: "Create vacancies",
};

export const requirementVacancyTexts = await defineMessages(en, {
  lt: () => import("./requirement-vacancies.lt"),
  ar: () => import("./requirement-vacancies.ar"),
  pl: () => import("./requirement-vacancies.pl"),
  cs: () => import("./requirement-vacancies.cs"),
  de: () => import("./requirement-vacancies.de"),
});
