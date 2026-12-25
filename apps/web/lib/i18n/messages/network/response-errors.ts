import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/response-errors.lt";
import ar from "#translations/network/response-errors.ar";
import pl from "#translations/network/response-errors.pl";
import cs from "#translations/network/response-errors.cs";
import de from "#translations/network/response-errors.de";

// The titles of the pages of responses when they fail to load; the error pages ship them to the browser.
export const en = {
  myResponses: "Your responses could not be loaded",
  response: "The response could not be loaded",
  responses: "The responses could not be loaded",
  compared: "The responses could not be compared",
};

export const responseErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./response-errors.lt"),
  ar: () => import("./response-errors.ar"),
  pl: () => import("./response-errors.pl"),
  cs: () => import("./response-errors.cs"),
  de: () => import("./response-errors.de"),
});
