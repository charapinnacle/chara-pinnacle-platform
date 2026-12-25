import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/auth/account.lt";
import ar from "#translations/auth/account.ar";
import pl from "#translations/auth/account.pl";
import cs from "#translations/auth/account.cs";
import de from "#translations/auth/account.de";

// The pages and forms of sign-up, log-in, email confirmation and password reset.
export const en = {
  signUp: {
    title: "Create your account",
    haveAccount: "Already have an account?",
    logIn: "Log in",
    googleNotePartners: "You choose your account type and accept the legal documents in the next step.",
    googleNote: "You choose worker or employer and accept the legal documents in the next step.",
    accountType: "Account type",
    registerAs: "I want to register as",
    invitationAccount: { employer: "an employer account", recruitment_company: "a recruitment company account", staffing_company: "a staffing company account" },
    invitation: (account: string, organization: string) =>
      `You are creating ${account} to join ${organization}. Use the address the invitation was sent to.`,
    email: "Email address",
    password: "Password",
    submit: "Create account",
    submitting: "Creating account...",
    failure: "Could not create the account",
  },
  logIn: {
    title: "Log in",
    newTo: (brand: string) => `New to ${brand}?`,
    createAccount: "Create an account",
    endedIdle: "You were logged out after 8 hours without activity. Log in again to continue.",
    endedLimit: "You were logged out because your session is 7 days old. Log in again to continue.",
    googleNote: "Accounts created with Google have no password. Use this button to log in to them.",
    email: "Email",
    password: "Password",
    submit: "Log in",
    submitting: "Logging in...",
    failure: "Could not log in",
    newConfirmationLink: "Request a new confirmation link",
    forgot: "Forgot your password?",
  },
  google: {
    continue: "Continue with Google",
    opening: "Opening Google...",
    or: "or",
    cancelled: "Google sign-in was cancelled. You can try again or log in with your email and password.",
    emailUnverified: "Google has not verified this email address, so it cannot be used to sign in. Verify it with Google and try again.",
    unavailable: "Sign-in with Google is not available right now. Use your email and password instead.",
    failed: "We could not sign you in with Google. Try again.",
  },
  forgot: {
    title: "Reset your password",
    description: "Enter your email address and we will send you a link to choose a new password. The link is valid for 1 hour and works once.",
    googleNote: "If you sign in with Google you have no password to reset: go back and use Continue with Google.",
    backToLogIn: "Back to log in",
    email: "Email",
    submit: "Send reset link",
    sending: "Sending...",
    failure: "Could not send the link",
    sentTitle: "Check your email",
    sentDescription: (email: string) => `If an account exists for ${email}, we have sent a link to reset the password.`,
    notReceived:
      "Not received? Check the address or <link>create an account</link>. The link is valid for 1 hour and works once. Wait a minute before asking for another.",
  },
  reset: {
    title: "Choose a new password",
    expired: "This link has expired or was already used",
    requestNew: "Request a new reset link",
    newPassword: "New password",
    code: "Authenticator code",
    codeDescription: "Your account uses two-step verification. Enter the 6-digit code from your authenticator app.",
    submit: "Change password",
    saving: "Saving...",
    failure: "Could not change the password",
  },
  verify: {
    title: "Check your email",
    sentTo: (email: string) =>
      `We have sent an email to ${email}. It contains the next step: a confirmation link for a new account, or a sign-in link if you already have one.`,
    linkValid: "A confirmation link is valid for 24 hours and works once. Confirm your email address before you log in.",
    sent:
      "If the address can be used for a new account, we have sent a confirmation link. The link is valid for 24 hours and works once. Confirm your email address before you log in.",
    invalidLink: "This link is invalid or has expired.",
    enterEmail: "Enter your email address to request a new confirmation link.",
    resent: "If an account with this email is waiting for confirmation, a new link has been sent.",
    email: "Email address",
    sendNew: "Send a new link",
    sending: "Sending...",
    couldNotSend: "Could not send the link",
  },
  confirm: {
    title: "Confirm your email",
    heading: "Confirm your email address",
    description: "Select the button to finish creating your account.",
    submit: "Confirm email address",
    confirming: "Confirming...",
  },
  checkEmail: {
    sentAgain: "We sent the email again.",
    couldNotSend: "Could not send the email",
    sending: "Sending...",
    resendIn: (seconds: number) => `Resend in ${seconds} s`,
    resend: "Resend email",
    spam: "Not there? Check your spam or promotions folder.",
    differentAddress: "Use a different address",
  },
};

export const accountMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./account.lt"),
  ar: () => import("./account.ar"),
  pl: () => import("./account.pl"),
  cs: () => import("./account.cs"),
  de: () => import("./account.de"),
});
