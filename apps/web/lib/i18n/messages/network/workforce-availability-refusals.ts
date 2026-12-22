import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-availability-refusals.lt";
import ar from "#translations/network/workforce-availability-refusals.ar";
import pl from "#translations/network/workforce-availability-refusals.pl";
import cs from "#translations/network/workforce-availability-refusals.cs";
import de from "#translations/network/workforce-availability-refusals.de";

// What the availability Server Actions answer when they refuse a change or a search of the available workforce.
export const en = {
  skillsNotSaved: "The listing is saved, but its skills were not. Edit the listing to add them again.",
  releaseOff: "Availability cannot be changed at the moment.",
  suspended: "This organisation is suspended, so its availability cannot be changed.",
  gone: "This listing no longer exists.",
  alreadyListed: "You already list this occupation from this country.",
  dateOutOfRange: "Choose a date within the allowed range.",
  searchUnavailable: "The available workforce cannot be searched at the moment.",
};

export const workforceAvailabilityRefusalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-availability-refusals.lt"),
  ar: () => import("./workforce-availability-refusals.ar"),
  pl: () => import("./workforce-availability-refusals.pl"),
  cs: () => import("./workforce-availability-refusals.cs"),
  de: () => import("./workforce-availability-refusals.de"),
});
