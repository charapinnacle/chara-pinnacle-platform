import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-plans";

export default {
  statuses: { trialing: "Zkušební období", active: "Aktivní", past_due: "Po splatnosti", canceled: "Zrušeno", paused: "Pozastaveno" },
  intervals: {
    month: { per: "měsíčně", every: "každý měsíc", fromTo: "měsíc po měsíci" },
    year: { per: "ročně", every: "každý rok", fromTo: "rok po roce" },
  },
  pricePer: (price: string, per: string) => `${price} ${per}`,
  priceLine: (pricePer: string) => `${pricePer}, bez DPH`,
  shortPriceLine: (pricePer: string) => `${pricePer} bez DPH`,
  days: (count: number) => `${count} ${plural("cs", count, { one: "den", few: "dny", many: "dne", other: "dní" })}`,
  freeTrial: (days: number) => `Zkušební období zdarma: ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}`,
  upgradeTo: (plan: string) => `Přejít na vyšší tarif ${plan}`,
  downgradeTo: (plan: string) => `Přejít na nižší tarif ${plan}`,
  facts: {
    freeMonthUntil: (date: string) => `Měsíc zdarma do ${date}`,
    freeMonthNoCharge: "Karta není potřeba a nic se neúčtuje. Chcete-li pokračovat i po tomto datu, vyberte tarif.",
    trialEnds: (date: string) => `Zkušební období končí ${date}`,
    paymentFailed: (date: string) => `Platba se nezdařila ${date}`,
    graceEnds: (date: string) => `Ochranná lhůta končí ${date}`,
    paused: "Pozastaveno: do obnovení předplatného platí bezplatný tarif",
    ends: (date: string) => `Končí ${date}`,
    firstPayment: (price: string, date: string) => `První platba ${price} bez DPH: ${date}`,
    nextInvoice: (date: string) => `Další faktura: ${date}`,
  },
  noCardTrial: "Nová společnost má první měsíc nejmenšího tarifu zdarma, bez karty. Nic se neúčtuje, dokud si nevyberete tarif.",
  trialConversion: (plan: string) =>
    `Po skončení zkušebního období se vaše předplatné změní na placený tarif ${plan} a platba se automaticky strhne z vaší platební metody.`,
  disclosures: {
    trialPeriod: "Zkušební období",
    freeMonthLeft: (days: number) =>
      `Z vašeho prvního měsíce zdarma ${plural("cs", days, { one: "zbývá", few: "zbývají", many: "zbývá", other: "zbývá" })} ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}. Před jeho koncem se nic neúčtuje.`,
    trialFree: (days: number) =>
      `${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })} zdarma od chvíle, kdy potvrdíte platební údaje.`,
    noTrial: "Zkušební období zdarma není k dispozici: tato společnost už zkušební období zdarma využila, proto je první platba splatná ihned.",
    priceAfterTrial: "Cena po zkušebním období",
    price: "Cena",
    priceText: (priceLine: string) => `${priceLine}.`,
    billingFrequency: "Frekvence fakturace",
    billedEvery: (every: string) => `Fakturováno ${every}.`,
    automaticConversion: "Automatický přechod na placený tarif",
    startsAsPaid: (plan: string, every: string) => `Vaše předplatné začíná jako placený tarif ${plan} a automaticky se obnovuje ${every}.`,
    howToCancel: "Jak zrušit",
    cancelBeforeTrialEnds:
      "Na stránce fakturace otevřete „Spravovat fakturaci“ a zrušte předplatné před koncem zkušebního období – nic vám nebude účtováno.",
    cancelAnyTime: "Na stránce fakturace otevřete „Spravovat fakturaci“ a předplatné kdykoli zrušte.",
    noCommitment: "Žádný dlouhodobý závazek",
    noCommitmentText: (fromTo: string) =>
      `K zahájení je potřeba karta. Neexistuje žádný dlouhodobý závazek: předplatné běží ${fromTo}, dokud ho nezrušíte.`,
  },
} satisfies Translation<typeof en>;
