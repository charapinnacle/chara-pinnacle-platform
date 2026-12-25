import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-details";

export default {
  typeBasedIn: (type: string, country: string) => `${type}, siedziba: ${country}`,
  serves: (countries: string) => `Obsługiwane kraje: ${countries}`,
  listSeparator: ", ",
  followNews: {
    employer: "Dowiesz się o jej nowych ofertach pracy, najwyżej raz dziennie.",
    partner: "Jej profil masz tu zawsze pod ręką.",
  },
  followers: (count: number) => `Obserwujący: ${formatCount(count, "pl")}`,
  followersFewerThan: (count: number) => `Obserwujący: mniej niż ${formatCount(count, "pl")}`,
} satisfies Translation<typeof en>;
