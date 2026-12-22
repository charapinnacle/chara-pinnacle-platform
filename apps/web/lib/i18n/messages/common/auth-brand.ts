import { defineMessages } from "@/lib/i18n/messages";

// The dark panel beside the sign-in and sign-up forms.
export const en = {
  tagline: "The global workforce network.",
  points: [
    "Workers keep one passport and apply in a few steps.",
    "Employers publish vacancies and review applicants in one pipeline.",
    "Your documents stay private until you choose to share them.",
  ],
  footnote: "Workers never pay. Every time an employer opens one of your documents, you can see it.",
};

export const authBrandMessages = await defineMessages(en, {
  lt: () => import("./auth-brand.lt"),
  ar: () => import("./auth-brand.ar"),
  pl: () => import("./auth-brand.pl"),
  cs: () => import("./auth-brand.cs"),
  de: () => import("./auth-brand.de"),
});
