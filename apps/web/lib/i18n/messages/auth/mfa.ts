import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/auth/mfa.lt";
import ar from "#translations/auth/mfa.ar";
import pl from "#translations/auth/mfa.pl";
import cs from "#translations/auth/mfa.cs";
import de from "#translations/auth/mfa.de";

// Two-step verification: setting it up, the code asked at log-in and the backup device.
export const en = {
  pageTitle: "Two-step verification",
  setUpTitle: "Set up two-step verification",
  verifyTitle: "Verify it is you",
  verifyDescription: "Enter a code from your authenticator app to continue.",
  lostDevice: (brand: string) =>
    `Lost your device? Use your backup device if you added one. Otherwise contact ${brand} support: a platform administrator resets your two-step verification after checking your identity, and you then set it up again.`,
  onTitle: "Two-step verification is on",
  onDescription: "Your account asks for a code from an authenticator app each time you log in.",
  added: (date: string) => ` · added ${date}`,
  addBackupHeading: "Add a backup device",
  addBackupText: "A second authenticator on another device lets you log in if you lose the first one.",
  continue: "Continue",
  challengeDescription: (brand: string) => `Open your authenticator app and enter the 6-digit code it shows for ${brand}.`,
  verifyAndContinue: "Verify and continue",
  verifying: "Verifying...",
  couldNotVerify: "Could not verify the code",
  device: "Device",
  deviceDescription: "Choose the authenticator app that shows the code.",
  code: "Authentication code",
  qrAlt: (brand: string) => `QR code to add ${brand} to your authenticator app. If you cannot scan it, use the setup key below.`,
  cantScan: "Can't scan it?",
  setupKey: "Enter this setup key in the app instead:",
  installApp: "Install a free authenticator app.",
  appFor: (app: string) => `${app} for `,
  opensInNewTab: " (opens in a new tab)",
  scan: "In the app, tap + and scan the QR code.",
  enterCode: "Enter the 6-digit code the app shows.",
  shownUnder: (brand: string) => `Shown in the app under ${brand}.`,
  backupAdded: "Backup device added",
  couldNotStart: "Could not start the setup",
  firstIntro:
    "You scan a QR code with a free authenticator app, such as Google Authenticator, Microsoft Authenticator or the Passwords app on iPhone, then enter the code it shows. You never need to pay for one.",
  deviceName: "Device name",
  deviceNameDescription: "Up to 32 characters, for example the name of your second phone.",
  starting: "Starting...",
  showQr: "Show the QR code",
  addBackup: "Add a backup device",
};

export const mfaMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./mfa.lt"),
  ar: () => import("./mfa.ar"),
  pl: () => import("./mfa.pl"),
  cs: () => import("./mfa.cs"),
  de: () => import("./mfa.de"),
});
