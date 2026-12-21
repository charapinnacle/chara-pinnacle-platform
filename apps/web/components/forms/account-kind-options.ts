import { Building2, Handshake, UserRound, UsersRound } from "lucide-react";
import { type Locale } from "@/lib/i18n/locale";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import type { AccountChoice} from "@/lib/validation/sign-up";

// The two choices of Phase 1, then the partner choices of release 2a (FR-J1).
const icons = { worker: UserRound, company: Building2, recruitment_company: Handshake, staffing_company: UsersRound } as const;

// The choices whose documents were loaded: the partner documents are read only while release 2a is on.
export function accountChoiceOptions(documents: Partial<Record<AccountChoice, unknown>>, lang: Locale) {
  const kinds = formsMessages(lang).accountKinds;
  return (Object.keys(icons) as AccountChoice[])
    .filter((value) => documents[value] !== undefined)
    .map((value) => ({ value, icon: icons[value], ...kinds[value] }));
}
