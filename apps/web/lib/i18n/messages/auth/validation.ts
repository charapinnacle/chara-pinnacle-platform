import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/auth/validation.lt";
import ar from "#translations/auth/validation.ar";
import pl from "#translations/auth/validation.pl";
import cs from "#translations/auth/validation.cs";
import de from "#translations/auth/validation.de";

// The field errors and refusals of sign-up, log-in, password reset and two-step verification.
export const en = {
  chooseKind: "Choose worker or employer.",
  chooseAccountType: "Choose your account type.",
  enterPassword: "Enter a password.",
  passwordTooShort: (min: number) => `Password must be at least ${min} characters.`,
  passwordTooLong: "Password is too long: use at most 72 characters.",
  enterYourPassword: "Enter your password.",
  invalidCredentials: "Email or password is incorrect.",
  unconfirmed: "Confirm your email address before you log in.",
  enterCode: "Enter the 6-digit code from your authenticator app.",
  wrongCode: "That code is incorrect or has expired. Try again.",
  wrongResetCode: "The code is incorrect or has expired.",
  tooManyFactors: "You can register at most two authenticator devices.",
  aal2Required: "Enter a code from your authenticator app first, then change your devices.",
  nameTaken: "You already use this name for another device.",
  enterDeviceName: "Enter a name for this device.",
  deviceNameTooLong: "The name must be 32 characters or fewer.",
  firstFactorName: "Authenticator",
  backupFactorName: "Backup",
  enrolmentGone: "This setup is no longer valid. Reload the page to start again.",
  breachedPassword: "This password has appeared in a data breach. Choose another one.",
  weakPassword: "Choose a stronger password.",
  samePassword: "Choose a password different from your current one.",
  otherSessionsKept:
    "Your password was changed, but we could not sign out your other devices. Request a new reset link and change it again to end them.",
  emailNotSent: "We could not send the confirmation email. Your account was not created. Try again in a few minutes.",
};

export const authErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./validation.lt"),
  ar: () => import("./validation.ar"),
  pl: () => import("./validation.pl"),
  cs: () => import("./validation.cs"),
  de: () => import("./validation.de"),
});
