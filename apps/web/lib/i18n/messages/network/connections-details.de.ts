import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-details";

export default {
  typeBasedIn: (type: string, country: string) => `${type}, Sitz: ${country}`,
  serves: (countries: string) => `Tätig in: ${countries}`,
  listSeparator: ", ",
  followNews: {
    employer: "Sie erfahren von seinen neuen Stellen, höchstens einmal am Tag.",
    partner: "Das Profil bleibt hier griffbereit.",
  },
  followers: (count: number) => `Follower: ${formatCount(count, "de")}`,
  followersFewerThan: (count: number) => `Follower: weniger als ${formatCount(count, "de")}`,
} satisfies Translation<typeof en>;
