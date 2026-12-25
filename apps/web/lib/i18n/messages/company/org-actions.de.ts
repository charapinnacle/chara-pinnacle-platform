import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-actions";

export default {
  organizationLimitReached: "Sie haben die Höchstzahl an Organisationen erreicht, die ein Konto besitzen kann.",
  checkValue: "Prüfen Sie diesen Wert.",
  partnerTypeUnavailable: "Die Registrierung für Personalvermittler und Zeitarbeitsunternehmen ist derzeit nicht möglich.",
  legalNameLocked: "Der eingetragene Name kann nicht mehr geändert werden, sobald für das Unternehmen eine Zahlung begonnen wurde.",
  profileSuspended: "Diese Organisation ist gesperrt, daher kann ihr Profil nicht geändert werden.",
  imageNotArrived: "Das Bild ist nicht angekommen. Wählen Sie es erneut aus.",
  companyPageReleaseOff: "Die Unternehmensseite kann derzeit nicht geändert werden.",
  companyPageSuspended: "Diese Organisation ist gesperrt, daher kann ihre Unternehmensseite nicht geändert werden.",
  teamRefusals: {
    use_transfer_ownership: "Der Inhaber kann hier nicht geändert werden. Übertragen Sie stattdessen die Inhaberschaft.",
    cannot_remove_owner: "Der Inhaber kann nicht entfernt werden. Übertragen Sie zuerst die Inhaberschaft.",
    not_a_member: "Diese Person ist kein Mitglied des Teams mehr.",
    new_owner: "Wählen Sie ein anderes Teammitglied als neuen Inhaber.",
    no_pending_transfer: "Es wartet keine Übertragung der Inhaberschaft. Sie ist möglicherweise abgelaufen oder wurde abgebrochen.",
    organization_suspended: "Diese Organisation ist gesperrt, daher kann ihr Team nicht geändert werden.",
  },
  teamRateLimited: "Sie haben in der letzten Stunde viele Einladungen gesendet. Versuchen Sie es später erneut.",
  alreadyMember: "Diese Person ist bereits Mitglied des Teams.",
  emailUnconfirmed: "Bestätigen Sie zuerst Ihre E-Mail-Adresse und öffnen Sie dann den Einladungslink erneut.",
  alreadyInTeam: "Sie sind bereits Mitglied dieses Teams.",
  invitationInvalid:
    "Diese Einladung ist für Ihr Konto nicht gültig. Sie ist möglicherweise abgelaufen, wurde ersetzt oder an eine andere E-Mail-Adresse gesendet.",
} satisfies Translation<typeof en>;
