import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-company-page";

export default {
  failed: "Įmonės puslapis nepakeistas",
  live: "Jūsų įmonės puslapis paskelbtas",
  view: "Peržiūrėti įmonės puslapį",
  off: "Jūsų įmonės puslapis išjungtas",
  offDescription: "Darbo skelbimų puslapiuose jūsų įmonės pavadinimas rodomas be nuorodos.",
  publicPage: "Viešas įmonės puslapis",
  confirmTitle: "Įjungti viešą įmonės puslapį?",
  turnOffAnyTime: "Bet kada galite jį išjungti; tada puslapis iš karto išnyks.",
  cancel: "Atšaukti",
  turnOn: "Įjungti",
} satisfies Translation<typeof en>;
