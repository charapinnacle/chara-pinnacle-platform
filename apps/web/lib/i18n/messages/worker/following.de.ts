import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./following";

export default {
  title: "Unternehmen, denen Sie folgen",
  description: "Die Unternehmen, denen Sie folgen, die neuesten zuerst. Die Unternehmen sehen nur, wie viele Personen ihnen folgen, nie wer.",
  emptyTitle: "Sie folgen noch keinen Unternehmen",
  emptyWorker: "Folgen Sie einem Unternehmen auf seiner Seite, um von seinen neuen Stellen zu erfahren.",
  emptyOther: "Folgen Sie einem Arbeitgeber auf seiner Seite, um von seinen neuen Stellen zu erfahren, oder einem Partner auf seinem Profil, um ihn griffbereit zu haben.",
  findPartners: "Vermittlungspartner finden",
} satisfies Translation<typeof en>;
