import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-refusals";

export default {
  releaseOff: "Žinutės šiuo metu nepasiekiamos.",
  send: {
    closed: "Šis pokalbis uždarytas naujoms žinutėms.",
    orgSuspended: "Naujų žinučių siųsti negalima, kol viena šio pokalbio organizacija sustabdyta.",
    aal2Required: "Dar kartą patvirtinkite dviejų veiksmų patvirtinimą, tada išsiųskite žinutę.",
    forbidden: "Šiame pokalbyje nebegalite siųsti žinučių.",
    rateLimited: "Per trumpą laiką išsiuntėte daug žinučių. Palaukite minutę ir išsiųskite šią žinutę dar kartą.",
    invalid: "Patikrinkite žinutę: ji tuščia, per ilga arba joje yra specialiųjų simbolių.",
  },
  open: {
    closed: "Čia nebegalima pradėti pokalbio.",
    orgSuspended: "Kol organizacija sustabdyta, pokalbio pradėti negalima.",
    forbidden: "Čia negalite pradėti pokalbio.",
  },
  block: {
    alreadyClosed: "Šis pokalbis jau uždarytas naujoms žinutėms.",
    notBlocked: "Šis pokalbis neužblokuotas.",
    onlyBlocker: "Atblokuoti šį pokalbį gali tik jį užblokavęs asmuo.",
    rateLimited: "Šiandien atlikote daug pakeitimų. Bandykite dar kartą rytoj.",
  },
} satisfies Translation<typeof en>;
