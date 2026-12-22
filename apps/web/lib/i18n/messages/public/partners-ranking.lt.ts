import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-ranking";

export default {
  jobOrders: {
    details:
      "Kiekviena įtraukta įmonė mato kiekvieną darbo užsakymą ta pačia tvarka. Visą darbo užsakymą ji mato, kai aptarnauja vieną iš jo paskirties šalių, nurodo vieną iš jo profesijų ir jos plane yra darbo užsakymai; kitu atveju ji mato tik pavadinimą, paskirties šalį ir darbuotojų skaičių bei tai, ko jai trūksta. Tai lemia, kiek įmonė mato, bet niekada ne tvarką.",
    payment: "Joks darbdavys negali sumokėti, kad darbo užsakymas būtų aukščiau, o ieškančios įmonės planas niekada nekeičia tvarkos.",
  },
  findEmployers: {
    order:
      "Pirmiausia rodomi rezultatai su naujausia veikla: darbdavio – naujausias darbo užsakymo ar darbo skelbimo paskelbimas jo viešame puslapyje; atskirai rodomo darbo užsakymo – jo paskelbimas.",
    payment: "Joks darbdavys negali sumokėti, kad būtų rodomas aukščiau, o ieškančios įmonės planas lemia tik tai, kuriuos filtrus ji gali naudoti, bet niekada ne tvarką.",
  },
  findWorkers: {
    score:
      "Atitikties balas: vienas taškas už kiekvieną lauką, kuriame randamas jūsų raktažodis (profesija, antraštė, įgūdžiai), ir vienas taškas už kiekvieną jūsų pasirinktą įgūdį, kurį nurodo darbuotojas. Be raktažodžio ar įgūdžių visi darbuotojai gauna tą patį balą.",
    updated: "Paskutinis kartas, kai darbuotojas pakeitė lauką, rodomą jo kortelėje; naujausi pirmi.",
    never:
      "Jokia savybė, pavyzdžiui, lytis, amžius, pilietybė, religija ar sveikata, nėra filtras ir neturi įtakos tvarkai. Ar jūsų organizacija moka ir koks jos planas, lemia tik tai, kuriuos filtrus ji gali naudoti, bet niekada ne tvarką; darbuotojai niekada nemoka.",
  },
} satisfies Translation<typeof en>;
