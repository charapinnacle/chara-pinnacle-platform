import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/mfa-reset.lt";
import ar from "#translations/admin/mfa-reset.ar";
import pl from "#translations/admin/mfa-reset.pl";
import cs from "#translations/admin/mfa-reset.cs";
import de from "#translations/admin/mfa-reset.de";

// The MFA reset page of the console: the form, its outcome and the refusals of the reset.
export const en = {
  title: "MFA reset",
  sectionTitle: "Reset two-step verification",
  sectionDescription:
    "Only after you have checked the identity of the person. Their authenticator is removed, they are signed out on every device and told by email, and they set it up again at the next sign-in.",
  failure: "Two-step verification was not reset",
  done: "The reset is queued. The person is signed out and told by email.",
  userId: "User id",
  identityChecked: "I have verified this person's identity",
  submit: "Reset two-step verification",
  ownAccount: "You cannot reset your own two-step verification.",
  noUser: "No account has this user id",
};

export const mfaResetMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./mfa-reset.lt"),
  ar: () => import("./mfa-reset.ar"),
  pl: () => import("./mfa-reset.pl"),
  cs: () => import("./mfa-reset.cs"),
  de: () => import("./mfa-reset.de"),
});
