import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./agency-work";

export default {
  heading: "Prieš kreipdamiesi į laikinojo įdarbinimo įmonę šioje šalyje",
  source: "Šaltinis",
  sourceFor: (title: string) => `: ${title} (atsidaro naujame skirtuke)`,
  checked: (date: string) => `, patikrinta ${date}`,
  disclaimer: "Bendro pobūdžio informacija, o ne teisinė konsultacija. Prieš priimdami sprendimą pasitarkite su atsakinga institucija arba teisininku.",
} satisfies Translation<typeof en>;
