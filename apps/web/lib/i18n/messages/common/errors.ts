import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/common/errors.lt";
import ar from "#translations/common/errors.ar";
import pl from "#translations/common/errors.pl";
import cs from "#translations/common/errors.cs";
import de from "#translations/common/errors.de";

// The refusals every server action can give: a failure, a rate limit, a suspended account, an invalid email address.
export const en = {
  fault: (reference: string) => `Something went wrong on our side and nothing was changed. Please try again later. Reference: ${reference}.`,
  genericFailure: "We could not complete this request. Try again.",
  rateLimited: "Too many attempts. Try again in a few minutes.",
  tryAgainIn: (minutes: number) => `in ${minutes} ${plural("en", minutes, { one: "minute", other: "minutes" })}`,
  rateLimitedFor: (minutes: number) => `Too many attempts. Try again in ${minutes} ${plural("en", minutes, { one: "minute", other: "minutes" })}.`,
  suspended: "This account is suspended. See the email we sent you for the reasons.",
  enterEmail: "Enter your email address.",
  invalidEmail: "Enter a valid email address.",
  emailTooLong: "Email address must be 254 characters or fewer.",
};

export const errorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./errors.lt"),
  ar: () => import("./errors.ar"),
  pl: () => import("./errors.pl"),
  cs: () => import("./errors.cs"),
  de: () => import("./errors.de"),
});
