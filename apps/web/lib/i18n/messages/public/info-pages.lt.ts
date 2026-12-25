import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./info-pages";

const B = BRAND_NAME;

export default {
  about: {
    title: `Apie ${B}`,
    lead: "Kuriame pasaulinį darbo jėgos tinklą",
    whoConnectsHeading: `Ką sujungia ${B}`,
    whoConnects: `${B} sujungia darbuotojus ir darbdavius. Platforma leidžia jiems atrasti vieni kitus, kurti struktūrizuotus profilius, rasti galimybių ir užmegzti profesinius ryšius. Įdarbinimo agentūros ir laikinojo įdarbinimo įmonės prisijungs vėlesniame etape.`,
    howWeWorkHeading: "Kaip dirbame",
    howWeWork: "Privatumas yra numatytasis nustatymas, darbo skelbimai visiems rodomi pagal tas pačias taisykles, o platformos taisyklės yra viešos.",
    whoIsBehindHeading: `Kas stovi už ${B}`,
    whoIsBehind: `${B} valdančios įmonės duomenys pateikti puslapyje <imprint>Rekvizitai</imprint>. Norėdami susisiekti, žr. <contact>Kontaktai</contact>.`,
  },
  contact: {
    title: "Kontaktai",
    lead: "Rašykite mums arba kontaktams, atsakingiems už klausimus apie jūsų duomenis.",
    detailsHeading: "Kontaktiniai duomenys",
    complaintsHeading: "Skundai",
    complain:
      "Norėdami pateikti skundą dėl darbo skelbimo, paskyros, mokėjimo ar sprendimo, <link>pateikite skundą</link> iš savo paskyros ir pridėkite įrodymus. Jei paskyros neturite, rašykite aukščiau nurodytu adresu.",
    process: (document: string) => `Kaip nagrinėjame skundus, aprašyta dokumente <link>${document}</link>.`,
  },
  imprint: {
    title: "Rekvizitai",
    lead: "Informacija apie įmonę, valdančią šią svetainę.",
    legalEntity: "Juridinis asmuo",
  },
  trustSafety: {
    title: "Pasitikėjimas ir saugumas",
    lead: `Kuo galite pasikliauti naudodamiesi ${B} kaip darbuotojas ar darbdavys.`,
    payingHeading: "Mokėjimas nenuperka pasitikėjimo",
    paying:
      "Mokėjimas už planą nepadaro organizacijos patvirtintos ir nekelia jos darbo skelbimų aukščiau paieškos rezultatuose. Kiekvienas aktyvus darbo skelbimas rodomas pagal tas pačias taisykles, nesvarbu, kokį planą turi darbdavys.",
    documentsHeading: "Jūsų dokumentai lieka privatūs",
    documents: `Jūsų įkelti dokumentai pagal numatytuosius nustatymus yra privatūs. Darbdavys mato dokumentą tik tada, kai jį pateikiate su paraiška, o atšaukus paraišką bendrinimas baigiasi. ${B} darbuotojai negali atverti jūsų dokumentų.`,
    moderatedHeading: "Darbo skelbimai moderuojami",
    moderated: "Mūsų taisykles pažeidžiantis darbo skelbimas gali būti paslėptas viešuose puslapiuose. Darbdaviui nurodoma priežastis, ir jis gali pateikti apskundimą.",
    reportingHeading: "Pranešimai",
    reporting: `Jei darbo skelbimas, įmonė ar puslapis ${B} platformoje yra neteisėtas, klaidinantis ar pažeidžia mūsų taisykles, praneškite mums. Paskyros nereikia, o kiekvienam pranešimui suteikiamas numeris.`,
    reportJob: "Pranešti apie darbo skelbimą",
    reportCompany: "Pranešti apie įmonę",
    reportProfile: "Pranešti apie profilį",
    reportContent: "Pranešti apie turinį",
    myReports: "Jei turite paskyrą, skiltyje <link>Mano pranešimai</link> matysite, kas nutiko jūsų pranešimams.",
    rulesHeading: "Taisyklės ir skundai",
    rules: "Visiems taikomos taisyklės ir skundo pateikimo tvarka yra aprašytos.",
    makeComplaint: "Pateikti skundą",
  },
} satisfies Translation<typeof en>;
