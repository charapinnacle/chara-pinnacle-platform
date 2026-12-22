import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-details";

export default {
  typeBasedIn: (type: string, country: string) => `${type}, sídlo: ${country}`,
  serves: (countries: string) => `Obsluhované země: ${countries}`,
  listSeparator: ", ",
  followNews: {
    employer: "O jejích nových nabídkách práce se dozvíte nejvýše jednou denně.",
    partner: "Její profil máte zde stále po ruce.",
  },
  followers: (count: number) => `Sledující: ${formatCount(count, "cs")}`,
  followersFewerThan: (count: number) => `Sledující: méně než ${formatCount(count, "cs")}`,
} satisfies Translation<typeof en>;
