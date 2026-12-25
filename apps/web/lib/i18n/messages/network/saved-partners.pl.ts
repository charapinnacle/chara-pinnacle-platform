import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved-partners";

export default {
  title: "Zapisani partnerzy",
  description: "Agencje rekrutacyjne i agencje pracy tymczasowej zapisane przez twój zespół, od najnowszych. Partnerzy nigdy nie widzą, kto ich zapisał.",
  emptyTitle: "Nie masz jeszcze zapisanych partnerów",
  emptyDescription: "Zapisuj partnerów na ich profilu, a znajdziesz ich tutaj.",
  findRecruitmentPartners: "Znajdź partnerów rekrutacyjnych",
  loadError: "Nie udało się wczytać zapisanych partnerów",
} satisfies Translation<typeof en>;
