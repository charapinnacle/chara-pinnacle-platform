import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./organizations";

export default {
  title: "Organizace",
  organisation: "Organizace",
  searchLabel: "Hledat organizace",
  searchHint: "Část zobrazovaného názvu, právního názvu nebo názvu v adrese, případně ID organizace.",
  noneFound: "Nebyly nalezeny žádné organizace",
  loadFailed: "Organizace se nepodařilo načíst",
  resultsCaption: "Organizace",
  resultColumns: ["Organizace", "Právní název", "Název v adrese", "Stav"],
  backToSearch: "Zpět na hledání organizací",
  details: { legalName: "Právní název", addressName: "Název v adrese", organisationId: "ID organizace", status: "Stav" },
  members: "Členové",
  memberColumns: ["Člen", "Role", "Datum připojení"],
  notAccepted: "Zatím nepřijato",
  vacancies: "Nabídky práce",
  vacanciesNote: "Posledních 100. Uchazeči se zde nezobrazují.",
  noVacancies: "Tato organizace nemá žádné nabídky práce.",
  vacancyColumns: ["Nabídka práce", "Stav", "Viditelnost"],
  partnerProfile: "Profil partnera",
  partnerProfileNote:
    "Skrytím profilu zmizí z veřejnosti profil, jeho inzeráty i záznamy v adresářích. Vlastník a správci dostanou e-mailem důvody.",
  visibility: "Viditelnost",
  reinstate: "Obnovit tuto organizaci",
  suspend: "Pozastavit tuto organizaci",
  reinstateNote:
    "Její nabídky práce a profil partnera se vrátí, kromě těch, které byly skryty samostatně. Vlastník a správci dostanou e-mail.",
  suspendNote:
    "Její viditelné nabídky práce a profil partnera zmizí z veřejnosti, její členové jsou odhlášeni a vlastník a správci dostanou e-mailem důvody. Předplatné zůstává beze změny.",
} satisfies Translation<typeof en>;
