import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-inbox";

export default {
  messages: "Žinutės",
  conversation: "Pokalbis",
  workerDescription: "Jūsų pokalbiai su darbdaviais, naujausios žinutės viršuje.",
  organizationDescription: "Jūsų organizacijos pokalbiai, naujausios žinutės viršuje. Juos skaito ir į juos rašo visi nariai.",
  filterLabel: "Filtruoti pagal kontekstą",
  all: "Visi",
  filters: {
    application: "Paraiškos",
    candidate_submission: "Kandidatų pateikimai",
    requirement_invitation: "Kvietimai",
    partner_response: "Atsakymai",
    contact_request: "Kontakto užklausos",
    inquiry: "Užklausos",
    partner_inquiry: "Partnerių užklausos",
  },
  emptyFilter: {
    application: "Pokalbių apie paraiškas nėra",
    candidate_submission: "Pokalbių apie kandidatų pateikimus nėra",
    requirement_invitation: "Pokalbių apie kvietimus nėra",
    partner_response: "Pokalbių apie atsakymus nėra",
    contact_request: "Pokalbių apie kontakto užklausas nėra",
    inquiry: "Pokalbių apie užklausas nėra",
    partner_inquiry: "Pokalbių apie partnerių užklausas nėra",
  },
  noMore: "Daugiau pokalbių nėra",
  backToNewest: "Grįžti prie naujausių pokalbių",
  showAll: "Rodyti visus pokalbius",
  noneYet: "Pokalbių dar nėra",
  start: {
    worker:
      "Pokalbis prasideda, kai darbdavys jums parašo dėl vienos iš jūsų paraiškų ar jūsų patvirtinto kandidatų pateikimo arba kai jūs jam parašote iš ten.",
    employer:
      "Pokalbis prasideda, kai jūsų komanda arba kita pusė pasirenka „Rašyti“ prie paraiškos, patvirtinto kandidatų pateikimo, priimto kvietimo ar atsakymo.",
    partner:
      "Pokalbis prasideda, kai jūsų komanda arba darbdavys pasirenka „Rašyti“ prie jūsų priimto kvietimo ar išsiųsto atsakymo arba kai įmonė atsiunčia užklausą.",
  },
  older: "Senesni pokalbiai",
  submitCandidate: "Pateikti kandidatą",
  reportFee: "Pranešti apie mokesčio reikalavimą",
} satisfies Translation<typeof en>;
