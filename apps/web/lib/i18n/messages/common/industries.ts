import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/common/industries.lt";
import ar from "#translations/common/industries.ar";
import pl from "#translations/common/industries.pl";
import cs from "#translations/common/industries.cs";
import de from "#translations/common/industries.de";

// The names of the ISIC Rev.4 sections A to U and of Other (Z), by code. A section the admin console adds (V to Y) has
// no translation and keeps its English name.
export const en = {
  A: "Agriculture, forestry and fishing",
  B: "Mining and quarrying",
  C: "Manufacturing",
  D: "Electricity, gas, steam and air conditioning supply",
  E: "Water supply; sewerage, waste management and remediation activities",
  F: "Construction",
  G: "Wholesale and retail trade; repair of motor vehicles and motorcycles",
  H: "Transportation and storage",
  I: "Accommodation and food service activities",
  J: "Information and communication",
  K: "Financial and insurance activities",
  L: "Real estate activities",
  M: "Professional, scientific and technical activities",
  N: "Administrative and support service activities",
  O: "Public administration and defence; compulsory social security",
  P: "Education",
  Q: "Human health and social work activities",
  R: "Arts, entertainment and recreation",
  S: "Other service activities",
  T: "Activities of households as employers; undifferentiated goods- and services-producing activities of households for own use",
  U: "Activities of extraterritorial organizations and bodies",
  Z: "Other",
};

export const industryMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./industries.lt"),
  ar: () => import("./industries.ar"),
  pl: () => import("./industries.pl"),
  cs: () => import("./industries.cs"),
  de: () => import("./industries.de"),
});
