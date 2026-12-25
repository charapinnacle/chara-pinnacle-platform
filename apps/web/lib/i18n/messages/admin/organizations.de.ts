import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./organizations";

export default {
  title: "Organisationen",
  organisation: "Organisation",
  searchLabel: "Organisationen suchen",
  searchHint: "Teil des Anzeigenamens, des rechtlichen Namens oder des Adressnamens oder die Organisations-ID.",
  noneFound: "Keine Organisationen gefunden",
  loadFailed: "Die Organisationen konnten nicht geladen werden",
  resultsCaption: "Organisationen",
  resultColumns: ["Organisation", "Rechtlicher Name", "Adressname", "Status"],
  backToSearch: "Zurück zur Organisationssuche",
  details: { legalName: "Rechtlicher Name", addressName: "Adressname", organisationId: "Organisations-ID", status: "Status" },
  members: "Mitglieder",
  memberColumns: ["Mitglied", "Rolle", "Beigetreten"],
  notAccepted: "Noch nicht angenommen",
  vacancies: "Stellen",
  vacanciesNote: "Die neuesten 100. Bewerber werden hier nicht angezeigt.",
  noVacancies: "Diese Organisation hat keine Stellen.",
  vacancyColumns: ["Stelle", "Status", "Sichtbarkeit"],
  partnerProfile: "Partnerprofil",
  partnerProfileNote:
    "Wird das Profil ausgeblendet, verschwinden es, seine Einträge und seine Verzeichniseinträge aus der Öffentlichkeit. Inhaber und Administratoren erhalten die Gründe per E-Mail.",
  visibility: "Sichtbarkeit",
  reinstate: "Diese Organisation wiederherstellen",
  suspend: "Diese Organisation sperren",
  reinstateNote:
    "Ihre Stellen und ihr Partnerprofil kehren zurück, außer denen, die einzeln ausgeblendet wurden. Inhaber und Administratoren erhalten eine E-Mail.",
  suspendNote:
    "Ihre sichtbaren Stellen und ihr Partnerprofil verschwinden aus der Öffentlichkeit, ihre Mitglieder werden abgemeldet und Inhaber und Administratoren erhalten die Gründe per E-Mail. Das Abonnement bleibt unverändert.",
} satisfies Translation<typeof en>;
