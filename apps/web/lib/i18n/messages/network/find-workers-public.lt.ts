import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-public";

export default {
  title: "Rasti darbuotojų",
  lead: "Darbdaviai, įdarbinimo agentūros ir laikinojo įdarbinimo įmonės, turinčios mokamą planą, ieško darbuotojų, kurie pasirinko būti matomi: pagal profesiją, gyvenamąją šalį, šalis, kuriose nori dirbti, kalbas, patirtį ir galimybę pradėti darbą.",
  searchHeading: "Ieškoti darbuotojų",
  findWorkersFor: (name: string) => `Ieškoti darbuotojų: <name>${name}</name>`,
  workerNote: "Darbuotojų paieška skirta įmonėms. Jūs sprendžiate, ar įmonės gali jus rasti.",
  inPassport: "Darbuotojų paieška jūsų pase",
  otherNote: "Darbuotojų paieška skirta darbdavių, įdarbinimo agentūrų ir laikinojo įdarbinimo įmonių nariams.",
  visitorNote: "Prisijunkite su įmonės paskyra, kad galėtumėte ieškoti darbuotojų, arba peržiūrėkite planus, kuriuose yra darbuotojų paieška.",
  seePlans: "Peržiūrėti planus",
  cardHeading: "Ką rodo kortelė",
  cardShows:
    "Kiekvienas darbuotojas rodomas kaip kortelė: profesija, antraštė, įgūdžiai, patirties metai, kalbos, galimybė pradėti darbą, gyvenamoji šalis, pageidaujamos šalys ir šalys, kuriose jis gali dirbti, o tik darbuotojui leidus – mokymai, darbo istorija ir pageidaujami sektoriai.",
  cardNever:
    "Kortelėje niekada nerodomas darbuotojo vardas, nuotrauka, el. pašto adresas, telefono numeris ar dokumentai, taip pat buvusių darbdavių pavadinimai. Darbuotojas bet kada gali nustoti būti matomas.",
  fairHeading: "Sąžininga paieška",
  fairFilters:
    "Filtruose niekada nenaudojamos jautrios savybės, tokios kaip lytis, amžius, pilietybė ar religija. Paieškų skaičius ribojamas, o kortelių eksportuoti negalima.",
  fairRules:
    "Jei darbuotojo šalies taisyklės neleidžia tiesiogiai įdarbinti jūsų paskirties šalyje arba reikalauja licencijuoto partnerio, kortelėje tai nurodoma ir pateikiama nuoroda į įdarbinimo partnerius.",
} satisfies Translation<typeof en>;
