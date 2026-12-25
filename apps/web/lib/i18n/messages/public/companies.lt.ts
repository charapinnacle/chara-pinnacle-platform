import { plural, type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./companies";

export default {
  find: {
    title: "Rasti įmonių",
    lead: "Įdarbinimo agentūros ir laikinojo įdarbinimo įmonės, turinčios mokamą partnerio planą, randa darbdavių, kuriems reikia darbuotojų: darbdavių su viešu įmonės puslapiu ir atvirais darbo užsakymais, pagal paskirties šalį, sektorių, profesiją ir darbuotojų skaičių.",
    findEmployers: "Rasti darbdavių",
    findEmployersFor: (name: string) => `Rasti darbdavių įmonei <name>${name}</name>`,
    partnersOnly: "Darbdavių paieška skirta įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms, įtrauktoms į partnerių katalogus.",
    signInOrRegister: "Prisijunkite su savo įdarbinimo agentūra ar laikinojo įdarbinimo įmone, kad rastumėte darbdavių, arba užregistruokite savo įmonę.",
    signUpAsPartner: "Užsiregistruoti kaip įdarbinimo agentūra ar laikinojo įdarbinimo įmonė",
    whatTheSearchShows: "Ką rodo paieška",
    searchShows:
      "Darbdavius, kurie skelbia įmonės puslapį, su jų viešais darbo skelbimais, ir atvirus darbo užsakymus, atitinkančius šalis, kurias įmonė aptarnauja, ir profesijas, kurias ji nurodo. Paskirties šalies ir sektoriaus filtrai yra kiekviename mokamame partnerio plane; profesija, darbuotojų skaičius ir išsaugotos paieškos – planuose Professional ir Enterprise.",
    ordering: "Rezultatai rikiuojami pagal naujausią kiekvieno darbdavio veiklą, naujausi pirmi. Joks darbdavys nemoka už aukštesnę vietą.",
    notNamedHeading: "Neįvardyti darbdaviai",
    notNamed: (label: string) =>
      `Darbdavys gali paskelbti darbo užsakymą nenurodydamas savo pavadinimo. Tada darbo užsakymas rodomas atskirai kaip „${label}“, su sektoriumi ir paskirties šalimi, ir niekada šalia darbdavio įmonės puslapio.`,
    contactOnlyByResponse: "Įmonės susisiekia su darbdaviais tik atsakydamos į darbo užsakymą, niekada el. paštu ar telefonu iš paieškos.",
  },
  page: {
    editPage: "Redaguoti puslapį",
    reportCompany: "Pranešti apie įmonę",
    notAvailableTitle: "Puslapis nepasiekiamas",
    notAvailable: "Šis įmonės puslapis nepasiekiamas",
    basedInLabel: "Būstinė",
    basedIn: (country: string) => `Būstinė: ${country}`,
    industry: "Sektorius",
    website: "Svetainė",
    aboutTheCompany: "Apie įmonę",
    openVacancies: "Laisvos darbo vietos",
    noOpenVacancies: "Šiuo metu laisvų darbo vietų nėra",
    checkBackSoon: "Užsukite netrukus.",
    newestVacancies: (shown: number, total: number) => `Naujausios laisvos darbo vietos: ${formatCount(shown, "lt")} iš ${formatCount(total, "lt")}.`,
    place: (city: string, country: string) => `${city}, ${country}`,
    posted: (date: string) => `Paskelbta <date>${date}</date>`,
    jobOrders: "Darbo užsakymai",
    jobOrdersForPartner:
      "Darbo jėgos poreikiai, kuriuos ši įmonė paskelbė įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms. Atidarykite, kad pamatytumėte, ar jūsų įmonė gali atsakyti.",
    jobOrdersForVisitor:
      "Darbo jėgos poreikiai, kuriuos ši įmonė paskelbė įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms; jos mato išsamią informaciją prisijungusios.",
    newestJobOrders: (shown: number, total: number) => `Naujausi darbo užsakymai: ${formatCount(shown, "lt")} iš ${formatCount(total, "lt")}.`,
    jobOrderLine: (count: number, date: string) =>
      `<count>${formatCount(count, "lt")}</count> ${plural("lt", count, { one: "darbuotojas", few: "darbuotojai", many: "darbuotojo", other: "darbuotojų" })} · Paskelbta <date>${date}</date>`,
  },
} satisfies Translation<typeof en>;
