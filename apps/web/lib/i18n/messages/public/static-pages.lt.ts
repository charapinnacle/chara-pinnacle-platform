import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./static-pages";

const B = BRAND_NAME;

export default {
  home: { title: `${B} — pasaulinis darbo jėgos tinklas`, description: `${B} sujungia darbuotojus ir darbdavius: vienas profilis, laisvos darbo vietos ir kiekviena paraiška stebima iki sprendimo.` },
  jobs: { title: `Ieškoti darbo — ${B}`, description: `Ieškokite ${B} darbdavių laisvų darbo vietų pagal šalį, profesiją, sektorių, atlyginimą, apgyvendinimą ir pagalbą su viza.` },
  pricing: { title: `Kainos — ${B}`, description: `Darbuotojams ${B} nemokama. Peržiūrėkite prenumeratos planus ir kainas darbdaviams, kurie skelbia darbo vietas ir vertina kandidatus.` },
  howItWorks: { title: `Kaip veikia ${B}`, description: `Kaip darbuotojai ir darbdaviai naudojasi ${B} žingsnis po žingsnio: nuo profilio ir paieškos iki paraiškos ir sprendimo.` },
  employers: { title: `Darbdaviams — ${B}`, description: `Samdykite per ${B}: paskelbkite darbo vietą, vertinkite visus kandidatus viename sraute ir informuokite juos kiekviename etape.` },
  trustSafety: { title: `Pasitikėjimas ir saugumas — ${B}`, description: `Kaip ${B} tvarko darbo skelbimus, dokumentus ir skundus: privatūs dokumentai, tikrinami skelbimai ir viešos taisyklės visiems.` },
  about: { title: `Apie mus — ${B}`, description: `Kas yra ${B}, ką ji suteikia darbuotojams ir darbdaviams ir kur rasti platformą valdančią įmonę.` },
  contact: { title: `Kontaktai — ${B}`, description: `Kaip susisiekti su ${B}, privatumo ir duomenų apsaugos kontaktai bei kur siųsti skundą dėl darbo skelbimo.` },
  imprint: { title: `Rekvizitai — ${B}`, description: `${B} valdančios įmonės teisinė informacija: pavadinimas, adresas, registracijos ir kontaktiniai duomenys.` },
} satisfies Translation<typeof en>;
