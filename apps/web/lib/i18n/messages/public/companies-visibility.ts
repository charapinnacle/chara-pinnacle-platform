import { defineMessages } from "@/lib/i18n/messages";

// What the visibility switch of the company page says it does (FR-K5 AC9); the switch is a Client Component, so the text
// has a module of its own.
export const en = { description: "Shows your company details, open vacancies and named job orders to everyone. Anonymous job orders are never shown." };

export const companyVisibilityMessages = await defineMessages(en, {
  lt: () => import("./companies-visibility.lt"),
  ar: () => import("./companies-visibility.ar"),
  pl: () => import("./companies-visibility.pl"),
  cs: () => import("./companies-visibility.cs"),
  de: () => import("./companies-visibility.de"),
});
