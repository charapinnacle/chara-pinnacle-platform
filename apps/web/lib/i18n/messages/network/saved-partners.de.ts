import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved-partners";

export default {
  title: "Gespeicherte Partner",
  description: "Personalvermittler und Zeitarbeitsunternehmen, die Ihr Team gespeichert hat, die neuesten zuerst. Die Partner sehen nie, wer sie gespeichert hat.",
  emptyTitle: "Noch keine gespeicherten Partner",
  emptyDescription: "Speichern Sie Partner in ihrem Profil, um sie hier zu finden.",
  findRecruitmentPartners: "Vermittlungspartner finden",
  loadError: "Ihre gespeicherten Partner konnten nicht geladen werden",
} satisfies Translation<typeof en>;
