import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-profile-moderation";

export default {
  statementOfReasons: "Uzasadnienie",
  hideHint: (counter: string) =>
    `Wymagane, od 10 do 2000 znaków. ${counter}. Właściciel i administratorzy otrzymają je wraz z informacją o możliwości odwołania.`,
  showHint: (counter: string) => `Wymagane, od 10 do 2000 znaków. ${counter}. Otrzymają je właściciel i administratorzy.`,
  hide: "Ukryj profil partnera",
  show: "Pokaż ponownie profil partnera",
  hidden: "Profil partnera jest ukryty",
  shown: "Profil partnera jest znowu widoczny",
  failure: "Nie zapisano decyzji",
} satisfies Translation<typeof en>;
