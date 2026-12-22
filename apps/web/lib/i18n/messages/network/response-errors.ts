import { defineMessages } from "@/lib/i18n/messages";

// The titles of the pages of responses when they fail to load; the error pages ship them to the browser.
export const en = {
  myResponses: "Your responses could not be loaded",
  response: "The response could not be loaded",
  responses: "The responses could not be loaded",
  compared: "The responses could not be compared",
};

export const responseErrorMessages = await defineMessages(en, {
  lt: () => import("./response-errors.lt"),
  ar: () => import("./response-errors.ar"),
  pl: () => import("./response-errors.pl"),
  cs: () => import("./response-errors.cs"),
  de: () => import("./response-errors.de"),
});
