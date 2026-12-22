import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./home";

const B = BRAND_NAME;

export default {
  heading: "Pasaulinis darbo jėgos tinklas",
  lead: "Susisiekite su žmonėmis ir įmonėmis, kurie padės suburti jūsų darbuotojų komandą.",
  passport: {
    eyebrow: "CHARA Passport",
    title: "Vienas profesinis profilis. Daug galimybių.",
    factsLabel: "Ką jums suteikia CHARA Passport",
    facts: [
      {
        title: "Vienas profilis visoms paraiškoms",
        text: "Aprašykite savo darbo patirtį vieną kartą ir teikite paraiškas į bet kurį darbo skelbimą nieko neperrašydami.",
      },
      {
        title: "Jūs sprendžiate, kas mato jūsų dokumentus",
        text: "Dokumentai pagal numatytuosius nustatymus yra privatūs ir bendrinami tik su darbdaviu, kuriam pateikiate paraišką.",
      },
      { title: "Matote, kas juos atvėrė", text: "Prieigos žurnale matyti, kuri organizacija kurį dokumentą atvėrė ir kada." },
      { title: "Darbuotojai niekada nemoka", text: "Profilio sukūrimas, paieška ir paraiškų teikimas yra nemokami." },
    ],
  },
  statistics: {
    heading: "Pasaulinis darbo jėgos tinklas",
    workers: "Darbuotojai",
    employers: "Darbdaviai",
    activeJobs: "Aktyvūs darbo skelbimai",
    countries: "Šalys",
  },
  closing: {
    title: "Jūsų darbuotojai. Jūsų tinklas. Viena platforma.",
    join: `Junkitės prie ${B}`,
    startHiring: "Pradėti samdyti",
  },
} satisfies Translation<typeof en>;
