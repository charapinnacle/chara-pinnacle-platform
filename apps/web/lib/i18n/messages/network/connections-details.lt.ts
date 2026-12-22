import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-details";

export default {
  typeBasedIn: (type: string, country: string) => `${type}, būstinės šalis: ${country}`,
  serves: (countries: string) => `Aptarnaujamos šalys: ${countries}`,
  listSeparator: ", ",
  followNews: {
    employer: "Apie naujus jos darbo skelbimus sužinosite ne dažniau kaip kartą per dieną.",
    partner: "Jos profilis čia visada po ranka.",
  },
  followers: (count: number) => `Sekėjai: ${formatCount(count, "lt")}`,
  followersFewerThan: (count: number) => `Sekėjai: mažiau nei ${formatCount(count, "lt")}`,
} satisfies Translation<typeof en>;
