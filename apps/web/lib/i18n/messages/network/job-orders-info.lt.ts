import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-orders-info";

export default {
  title: "Darbo užsakymai",
  lead: "Darbdaviai savo darbo jėgos poreikius skelbia kaip darbo užsakymus, pavyzdžiui, „Vokietija, 100 suvirintojų“, įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms, galinčioms pasiūlyti darbuotojų.",
  findHeading: "Raskite darbo užsakymus",
  jobOrdersFor: "Darbo užsakymai: <name></name>",
  employerPublishes:
    "Jūsų įmonė darbo užsakymus skelbia iš savo <link>darbo jėgos poreikių</link>: skelbdami poreikį pasirinkite darbo užsakymų rinką.",
  forListed: "Darbo užsakymai skirti įdarbinimo agentūroms ir laikinojo įdarbinimo įmonėms, įtrauktoms į partnerių katalogus.",
  signInToSee:
    "Prisijunkite su savo įdarbinimo agentūra ar laikinojo įdarbinimo įmone, kad matytumėte darbo užsakymus, arba užregistruokite savo įmonę.",
  signUpRecruitment: "Registruotis kaip įdarbinimo agentūra",
  signUpStaffing: "Registruotis kaip laikinojo įdarbinimo įmonė",
  whoSeesHeading: "Kas mato darbo užsakymą",
  whoSees:
    "Į partnerių katalogus įtrauktos įmonės mato visus atvirus darbo užsakymus. Įmonės su mokamu partnerio planu, aptarnaujančios jo paskirties šalį ir nurodžiusios vieną iš jo profesijų, mato jį visą; kitos mato jo pavadinimą, paskirties vietą ir darbuotojų skaičių bei tai, ką reikia papildyti profilyje.",
  newestFirst: "Naujausi darbo užsakymai rodomi pirmiau. Jokia įmonė nemoka, kad matytų darbo užsakymą anksčiau ar aukščiau sąraše.",
  nameHeading: "Darbdavio pavadinimas",
  employerName: (notNamed: string) =>
    `Darbdavys pasirenka, ar rodyti savo pavadinimą. Kitu atveju darbo užsakyme rašoma „${notNamed}“, nurodant sektorių ir paskirties vietą, kol darbdavys pakvies įmonę arba įtrauks jos atsakymą į trumpąjį sąrašą.`,
  emailHeading: "Nauji darbo užsakymai el. paštu",
  emailText: (setting: string) =>
    `Į katalogus įtrauktos įmonės savininkai ir administratoriai pranešimų nustatymuose gali įjungti „${setting}“: po vieną el. laišką apie kiekvieną naują darbo užsakymą, kurį jų įmonė mato visą, neviršijant dienos ribos.`,
} satisfies Translation<typeof en>;
