import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability-refusals";

export default {
  skillsNotSaved: "Wpis został zapisany, ale jego umiejętności nie. Edytuj wpis, aby dodać je ponownie.",
  releaseOff: "Obecnie nie można zmienić dostępności.",
  suspended: "Ta organizacja jest zawieszona, więc nie można zmienić jej dostępności.",
  gone: "Ten wpis już nie istnieje.",
  alreadyListed: "Ten zawód z tego kraju jest już na twojej liście.",
  dateOutOfRange: "Wybierz datę z dozwolonego zakresu.",
  searchUnavailable: "Obecnie nie można przeszukiwać dostępnych pracowników.",
} satisfies Translation<typeof en>;
