import { BRAND_NAME } from "@/lib/brand";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner";

const B = BRAND_NAME;

const ltDays = (days: number) =>
  plural("lt", days, { one: `${days} darbo dieną`, few: `${days} darbo dienas`, many: `${days} darbo dienos`, other: `${days} darbo dienų` });

export default {
  nextWhereYouServe: "Toliau: kur teikiate paslaugas",
  nextWhatYouOffer: "Toliau: ką siūlote",
  notOpen: (name: string) =>
    `Šis žingsnis dar neatidarytas. Įmonė ${name} išsaugota, tačiau ji nebus įtraukta į sąrašą, kol nebaigsite pradinio nustatymo ir mūsų komanda jos neperžiūrės. Grįžkite į šį puslapį, kad tęstumėte.`,
  ownerChoosesOffer: (name: string) =>
    `Įmonės ${name} savininkas arba administratorius pasirenka, ką siūlote. Grįžkite į šį puslapį, kai jie tai padarys.`,
  ownerChoosesCountries: (name: string) =>
    `Įmonės ${name} savininkas arba administratorius pasirenka šalis, kuriose teikiate paslaugas. Grįžkite į šį puslapį, kai jie tai padarys.`,
  companyDetails: {
    title: "Jūsų įmonės duomenys",
    description: "Mūsų komanda šiuos duomenis patikrina peržiūros metu.",
    identifierHeading: "Įmonės identifikatorius",
    identifierKinds: { registration_number: "Įmonės registracijos numeris", vat_number: "PVM mokėtojo kodas", other: "Kitas juridinio asmens identifikatorius" },
    identifier: "Identifikatorius",
    noIdentifier: "Įmonės registracijos numeris ar PVM mokėtojo kodas dar neįrašytas.",
    locked: "Jo pakeisti negalima, kai įmonei jau pradėtas mokėjimas.",
    ownerCorrects: "Jį galite pataisyti čia.",
    otherCorrects: "Savininkas jį taiso šiame puslapyje.",
    backToReady: "Atgal į žingsnį „Paruošta“",
  },
  whereYouServe: {
    title: "Kur teikiate paslaugas",
    description: "Darbdaviai ir darbo užsakymai jus pasiekia per šias šalis, o ne per jūsų adresą. Pasirinkite jas iš sąrašo.",
  },
  whatYouOffer: {
    title: "Ką siūlote",
    description: "Darbdaviai, darbo užsakymai ir katalogai jus randa pagal profesijas, kurioms verbuojate ar tiekiate darbuotojus. Pasirinkite jas iš sąrašo.",
  },
  commitments: {
    title: "Įsipareigojimai",
    accepted: (name: string) =>
      `Įmonė ${name} sutiko su įsipareigojimu „moka darbdavys“. Darbuotojai niekada nemoka mokesčių, kad gautų darbą per ${B}.`,
    outdated: (name: string) =>
      `Įsipareigojimas „moka darbdavys“ pasikeitė nuo tada, kai įmonė ${name} su juo sutiko. Darbuotojai niekada nemoka mokesčių, kad gautų darbą per ${B}, todėl kiekviena įdarbinimo agentūra ir laikinojo įdarbinimo įmonė sutinka su dabartine versija.`,
    open: `Darbuotojai niekada nemoka mokesčių, kad gautų darbą per ${B}. Kiekviena įdarbinimo agentūra ir laikinojo įdarbinimo įmonė prisiima šį įsipareigojimą prieš įtraukiant ją į sąrašą.`,
    draft: "Projektas – teisininkai jo dar nepatvirtino. Toliau pateiktas įsipareigojimas yra projektas; sutinkate su rodoma versija.",
    continue: "Tęsti",
    onlyOwner: (name: string) =>
      `Su įsipareigojimu gali sutikti tik įmonės ${name} savininkas. Paprašykite jo prisijungti ir sutikti, tada grįžkite į šį puslapį.`,
  },
  security: {
    owner: (name: string) =>
      `Kaip įmonės ${name} savininkas tvarkysite jos komandą, atsiskaitymus, darbo užsakymus ir kandidatus, todėl prieš juos atidarant ${B} paprašo kodo iš autentifikavimo programėlės. Tai užtrunka apie minutę.`,
    admin: (name: string) =>
      `Kaip įmonės ${name} administratorius tvarkysite jos komandą, atsiskaitymus, darbo užsakymus ir kandidatus, todėl prieš juos atidarant ${B} paprašo kodo iš autentifikavimo programėlės. Tai užtrunka apie minutę.`,
  },
  codeForWorkforce: "Įveskite dviejų veiksmų patvirtinimo kodą, kad pridėtumėte turimą darbo jėgą",
  codeForLicences: "Įveskite dviejų veiksmų patvirtinimo kodą, kad pridėtumėte licencijas",
  reopen: {
    company: "Pakeisti įmonės duomenis",
    where_you_serve: "Pakeisti, kur teikiate paslaugas",
    commitments: "Peržiūrėti įsipareigojimą",
    licences: "Atnaujinti licencijas",
  },
  ready: {
    title: "Pateikite įmonę peržiūrai",
    againTitle: "Pateikite įmonę dar kartą",
    description: (name: string, days: number) =>
      `Prieš įtraukdama įmonę ${name} į partnerių katalogus, mūsų komanda ją peržiūri. Peržiūra paprastai trunka ${ltDays(days)}.`,
    infoRequested: {
      company: "Mūsų komanda paprašė daugiau informacijos apie jūsų įmonės duomenis. Patikrinkite ir atnaujinkite tą žingsnį, tada pateikite įmonę dar kartą.",
      where_you_serve:
        "Mūsų komanda paprašė daugiau informacijos apie tai, kur teikiate paslaugas ir ką siūlote. Patikrinkite ir atnaujinkite tą žingsnį, tada pateikite įmonę dar kartą.",
      commitments:
        "Mūsų komanda paprašė daugiau informacijos apie įsipareigojimą „moka darbdavys“. Patikrinkite ir atnaujinkite tą žingsnį, tada pateikite įmonę dar kartą.",
      licences: "Mūsų komanda paprašė daugiau informacijos apie jūsų licencijas. Patikrinkite ir atnaujinkite tą žingsnį, tada pateikite įmonę dar kartą.",
      none: "Mūsų komanda paprašė daugiau informacijos apie jūsų įmonę. Patikrinkite ir atnaujinkite savo duomenis, tada pateikite įmonę dar kartą.",
    },
    messageFromTeam: "Mūsų komandos žinutė",
    availabilityHeading: "Jūsų turima darbo jėga",
    availabilityText:
      "Darbuotojai, kuriuos galite pasiūlyti dabar, pagal profesiją ir kilmės šalį, pavyzdžiui, 40 suvirintojų iš Filipinų. Darbdaviai jus randa pagal juos. Juos bet kada galite pakeisti savo darbo jėgos profilyje.",
    availabilityTextStaffing:
      "Darbuotojai, kuriuos galite pasiūlyti dabar, pagal profesiją ir kilmės šalį, pavyzdžiui, 40 suvirintojų iš Filipinų. Darbdaviai jus randa pagal juos. Juos bet kada galite pakeisti savo darbo jėgos profilyje. Prieš pateikdami nurodykite bent vieną grupę.",
    agencyLicenceHeading: "Jūsų agentūros licencija",
    recruitmentLicenceHeading: "Jūsų įdarbinimo licencija",
    agencyLicenceText:
      "Laikinojo įdarbinimo įmonė prieš pateikdama turi turėti bent vieną galiojančią agentūros licenciją: leidimą perleisti darbuotojus darbdaviams, pavyzdžiui, Vokietijos laikinojo įdarbinimo leidimą. Ją mato tik mūsų komanda.",
    recruitmentLicenceText:
      "Įdarbinimo agentūra prieš pateikdama turi turėti bent vieną galiojančią licenciją: licenciją verbuoti ir įdarbinti darbuotojus, pavyzdžiui, Pakistano „Overseas Employment Promoter“ licenciją arba Filipinų DMW licenciją. Ją mato tik mūsų komanda.",
    seeLicences: "Žiūrėti licencijas darbo jėgos profilyje",
    memberSubmits: (name: string) => `Įmonę ${name} peržiūrai pateikia jos savininkas arba administratorius.`,
  },
  pending: {
    title: "Jūsų įmonė laukia peržiūros",
    description: (name: string, days: number) =>
      `Mūsų komanda peržiūri įmonę ${name}. Peržiūra paprastai trunka ${ltDays(days)}. Kol ji nebaigta, jūsų įmonė darbdaviams nerodoma.`,
    descriptionListed: (name: string, days: number) =>
      `Mūsų komanda peržiūri įmonę ${name}. Peržiūra paprastai trunka ${ltDays(days)}. Kol mūsų komanda peržiūri pakeitimą, jūsų įmonė lieka sąraše.`,
    nextHeading: "Ką galite daryti dabar",
    tiles: {
      profile: { title: "Užpildykite darbo jėgos profilį", text: "Patikrinkite šalis ir profesijas, pagal kurias jus ras darbdaviai." },
      plan: { title: "Pasirinkite planą", text: "Palyginkite planus savo įmonei." },
      invite: { title: "Pakvieskite savo komandą", text: "Kartu atnaujinkite profilį ir skelbimus." },
      dashboard: { title: "Eiti į suvestinę", text: "Sužinokite, kaip vyksta peržiūra." },
    },
  },
} satisfies Translation<typeof en>;
