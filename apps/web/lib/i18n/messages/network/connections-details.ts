import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";

// The lines of a saved partner or a followed company, and the follower count of a company. A country stands alone after a
// label in the languages whose nouns change with the case.
export const connectionDetailsMessages = defineMessages({
  en: {
    typeBasedIn: (type: string, country: string) => `${type}, based in ${country}`,
    serves: (countries: string) => `Serves ${countries}`,
    listSeparator: ", ",
    followNews: {
      employer: "You hear about its new vacancies, at most once a day.",
      partner: "Its profile stays at hand here.",
    },
    followers: (count: number) => `Followers: ${formatCount(count, "en")}`,
    followersFewerThan: (count: number) => `Followers: fewer than ${formatCount(count, "en")}`,
  },
  lt: {
    typeBasedIn: (type: string, country: string) => `${type}, būstinės šalis: ${country}`,
    serves: (countries: string) => `Aptarnaujamos šalys: ${countries}`,
    listSeparator: ", ",
    followNews: {
      employer: "Apie naujus jos darbo skelbimus sužinosite ne dažniau kaip kartą per dieną.",
      partner: "Jos profilis čia visada po ranka.",
    },
    followers: (count: number) => `Sekėjai: ${formatCount(count, "lt")}`,
    followersFewerThan: (count: number) => `Sekėjai: mažiau nei ${formatCount(count, "lt")}`,
  },
  ar: {
    typeBasedIn: (type: string, country: string) => `${type}، مقرها في ${country}`,
    serves: (countries: string) => `تخدم: ${countries}`,
    listSeparator: "، ",
    followNews: {
      employer: "تصلك أخبار وظائفها الجديدة، مرة واحدة في اليوم على الأكثر.",
      partner: "يبقى ملفها في متناولك هنا.",
    },
    followers: (count: number) => `المتابعون: ${formatCount(count, "ar")}`,
    followersFewerThan: (count: number) => `المتابعون: أقل من ${formatCount(count, "ar")}`,
  },
  pl: {
    typeBasedIn: (type: string, country: string) => `${type}, siedziba: ${country}`,
    serves: (countries: string) => `Obsługiwane kraje: ${countries}`,
    listSeparator: ", ",
    followNews: {
      employer: "Dowiesz się o jej nowych ofertach pracy, najwyżej raz dziennie.",
      partner: "Jej profil masz tu zawsze pod ręką.",
    },
    followers: (count: number) => `Obserwujący: ${formatCount(count, "pl")}`,
    followersFewerThan: (count: number) => `Obserwujący: mniej niż ${formatCount(count, "pl")}`,
  },
  cs: {
    typeBasedIn: (type: string, country: string) => `${type}, sídlo: ${country}`,
    serves: (countries: string) => `Obsluhované země: ${countries}`,
    listSeparator: ", ",
    followNews: {
      employer: "O jejích nových nabídkách práce se dozvíte nejvýše jednou denně.",
      partner: "Její profil máte zde stále po ruce.",
    },
    followers: (count: number) => `Sledující: ${formatCount(count, "cs")}`,
    followersFewerThan: (count: number) => `Sledující: méně než ${formatCount(count, "cs")}`,
  },
  de: {
    typeBasedIn: (type: string, country: string) => `${type}, Sitz: ${country}`,
    serves: (countries: string) => `Tätig in: ${countries}`,
    listSeparator: ", ",
    followNews: {
      employer: "Sie erfahren von seinen neuen Stellen, höchstens einmal am Tag.",
      partner: "Das Profil bleibt hier griffbereit.",
    },
    followers: (count: number) => `Follower: ${formatCount(count, "de")}`,
    followersFewerThan: (count: number) => `Follower: weniger als ${formatCount(count, "de")}`,
  },
});
