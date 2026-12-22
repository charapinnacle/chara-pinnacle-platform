import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of the corridors and the network: small, because each error page ships to the browser
// with every language.
export const en = {
  corridorsNotLoaded: "The workforce corridors could not be loaded",
  corridorNotLoaded: "The workforce corridor could not be loaded",
  networkNotLoaded: "The workforce network could not be loaded",
};

export const corridorErrorMessages = await defineMessages(en, {
  lt: () => import("./corridors-errors.lt"),
  ar: () => import("./corridors-errors.ar"),
  pl: () => import("./corridors-errors.pl"),
  cs: () => import("./corridors-errors.cs"),
  de: () => import("./corridors-errors.de"),
});
