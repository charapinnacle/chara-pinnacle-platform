import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./auth-brand";

export default {
  tagline: "Globalna sieć pracy.",
  points: [
    "Pracownicy mają jeden CHARA Passport i aplikują w kilku krokach.",
    "Pracodawcy publikują oferty i oceniają kandydatów w jednym procesie.",
    "Twoje dokumenty pozostają prywatne, dopóki nie zdecydujesz się ich udostępnić.",
  ],
  footnote: "Pracownicy nigdy nie płacą. Za każdym razem, gdy pracodawca otworzy jeden z Twoich dokumentów, zobaczysz to.",
} satisfies Translation<typeof en>;
