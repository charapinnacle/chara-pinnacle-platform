import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/suspensions.lt";
import ar from "#translations/admin/suspensions.ar";
import pl from "#translations/admin/suspensions.pl";
import cs from "#translations/admin/suspensions.cs";
import de from "#translations/admin/suspensions.de";

// Suspending and reinstating an account or an organisation: the form, its refusals and the record of decisions.
export const en = {
  title: "Suspensions and reinstatements",
  intro: "Open a user or an organisation from the search to suspend or reinstate it. This is the record, newest first.",
  buttons: {
    user: { suspend: "Suspend user", reinstate: "Reinstate user" },
    organization: { suspend: "Suspend organisation", reinstate: "Reinstate organisation" },
  },
  done: {
    user: { suspended: "The account is suspended", reinstated: "The account is reinstated" },
    organization: { suspended: "The organisation is suspended", reinstated: "The organisation is reinstated" },
  },
  notSaved: "The change was not saved",
  statement: "Statement of reasons",
  suspendHint: "Required, 10 to 2000 characters. The person is told the reasons by email.",
  reinstateHint: "Required, 10 to 2000 characters. The reasons are sent by email.",
  empty: "No suspensions or reinstatements yet",
  caption: "Suspensions and reinstatements, newest first",
  columns: ["Time", "Action", "Target", "Reasons"],
  actions: {
    account_suspended: "Account suspended",
    account_reinstated: "Account reinstated",
    organization_suspended: "Organisation suspended",
    organization_reinstated: "Organisation reinstated",
  },
  older: "Show older entries",
  already: {
    user: { suspended: "This account is already suspended", active: "This account is already active" },
    organization: { suspended: "This organisation is already suspended", active: "This organisation is already active" },
  },
  reasonLength: "Give a reason of 10 to 2000 characters.",
  staffAccount: "This account holds a platform role. A Platform Administrator revokes the role first.",
};

export const suspensionsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./suspensions.lt"),
  ar: () => import("./suspensions.ar"),
  pl: () => import("./suspensions.pl"),
  cs: () => import("./suspensions.cs"),
  de: () => import("./suspensions.de"),
});
