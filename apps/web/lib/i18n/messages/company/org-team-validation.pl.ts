import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-team-validation";

export default {
  invitationAccounts: { employer: "konto pracodawcy", recruitment_company: "konto agencji rekrutacyjnej", staffing_company: "konto agencji pracy tymczasowej" },
  companyTypeCannotJoin: "To zaproszenie dotyczy innego rodzaju konta firmowego niż twoje. Użyj innego adresu e-mail.",
  workerCannotJoin: {
    employer: "To zaproszenie może przyjąć tylko konto pracodawcy. Użyj innego adresu e-mail.",
    recruitment_company: "To zaproszenie może przyjąć tylko konto agencji rekrutacyjnej. Użyj innego adresu e-mail.",
    staffing_company: "To zaproszenie może przyjąć tylko konto agencji pracy tymczasowej. Użyj innego adresu e-mail.",
  },
  chooseRole: "Wybierz rolę.",
  chooseOwner: "Wybierz, kto zostanie właścicielem.",
  memberLimit: (limit: number) => `Limit członków zespołu w twoim planie: ${limit}. Zmień plan na wyższy, aby zaprosić więcej osób.`,
  memberLimitReached: "Osiągnięto limit członków zespołu w twoim planie. Zmień plan na wyższy, aby zaprosić więcej osób.",
} satisfies Translation<typeof en>;
