import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-hiring-rules";

export default {
  errors: {
    chooseCountry: "Vyberte zemi",
    enterNotice: "Zadejte upozornění.",
    noticeTooShort: (min: number) => `Napište upozornění o délce alespoň ${min} znaků`,
    noticeTooLong: (max: number) => `Upozornění může mít nejvýše ${formatCount(max, "cs")} znaků`,
    noticeOneParagraph: "Napište upozornění jako jeden odstavec bez zalomení řádků.",
    enterReference: "Zadejte označení právního stanoviska.",
    referenceTooLong: (max: number) => `Označení může mít nejvýše ${max} znaků`,
    referenceOneLine: "Zadejte označení na jeden řádek.",
    chooseRule: "Vyberte pravidlo.",
    otherDestination: "Vyberte jinou cílovou zemi než zdrojovou, nebo všechny cílové země.",
    reasonRange: "Uveďte důvod o délce 10 až 500 znaků.",
    noticeRange: (min: number, max: number) => `Napište upozornění o délce ${min} až ${formatCount(max, "cs")} znaků`,
    referenceRange: (max: number) => `Zadejte označení o délce 1 až ${max} znaků`,
    alreadyDeleted: "Toto pravidlo už bylo smazáno.",
  },
  unchanged: "Nic se nezměnilo. Chcete-li zaznamenat kontrolu, aktualizujte označení právního stanoviska.",
} satisfies Translation<typeof en>;
