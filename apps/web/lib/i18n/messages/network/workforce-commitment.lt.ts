import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-commitment";

export default {
  label: "Iš darbuotojų neimame jokių įdarbinimo mokesčių ar susijusių išlaidų",
  required: "Norėdami tęsti, patvirtinkite įsipareigojimą.",
  workersNeverPay: `Darbuotojai niekada nemoka mokesčių, kad gautų darbą per ${BRAND_NAME}`,
  blocked: {
    ownerOutdated:
      "Įsipareigojimas „moka darbdavys“ pasikeitė. Priimkite atnaujintą versiją, kad jūsų įmonė vėl galėtų teikti atsakymus į darbo užsakymus ir pateikti kandidatus.",
    owner: "Priimkite įsipareigojimą „moka darbdavys“, kad jūsų įmonė galėtų teikti atsakymus į darbo užsakymus ir pateikti kandidatus.",
    memberOutdated:
      "Kad galėtumėte teikti atsakymus į darbo užsakymus ar pateikti kandidatus, jūsų įmonės savininkas turi priimti atnaujintą įsipareigojimą.",
    member:
      "Kad galėtumėte teikti atsakymus į darbo užsakymus ar pateikti kandidatus, jūsų įmonės savininkas turi priimti įsipareigojimą „moka darbdavys“.",
  },
  draft: "Projektas",
  version: (version: number, date: string) => `Versija ${version} · ${date}`,
  whatChanged: "Kas pasikeitė:",
  fullTextOf: (title: string) => `– dokumentas „${title}“ (atsidaro naujame skirtuke)`,
  failureTitle: "Nepavyko priimti įsipareigojimo",
  saving: "Išsaugoma...",
  accept: "Priimti įsipareigojimą",
  acceptAndContinue: "Priimti ir tęsti",
  accepted: "Įsipareigojimas priimtas",
  acceptedDescription: "Jūsų įmonė vėl gali teikti atsakymus į darbo užsakymus ir pateikti kandidatus.",
  reviewAndAccept: "Peržiūrėti ir priimti",
  changedTitle: "Įsipareigojimas „moka darbdavys“ pasikeitė",
  acceptTitle: "Priimkite įsipareigojimą „moka darbdavys“",
  meta: (title: string, version: number, date: string) => `${title}, versija ${version} · ${date}`,
  metaDraft: (title: string, version: number, date: string) =>
    `${title}, versija ${version} · ${date} · Projektas – teisininkai dar nepatvirtino`,
  untilAccepted: "Kol jo nepriimsite, jūsų įmonė negali teikti atsakymų į darbo užsakymus ar pateikti kandidatų.",
  notNow: "Ne dabar",
  releaseOff: "Įdarbinimo agentūrų ir laikinojo įdarbinimo įmonių registracija šiuo metu neatidaryta.",
  suspended: "Ši organizacija sustabdyta, todėl įsipareigojimo priimti negalima.",
  changed: "Nuo šio puslapio atidarymo įsipareigojimas pasikeitė. Įkelkite puslapį iš naujo, kad perskaitytumėte dabartinę versiją.",
} satisfies Translation<typeof en>;
