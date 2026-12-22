import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./auth-brand";

export default {
  tagline: "Globální síť pracovní síly.",
  points: [
    "Pracovníci mají jeden CHARA Passport a o práci se ucházejí v několika krocích.",
    "Zaměstnavatelé zveřejňují nabídky a posuzují uchazeče v jednom procesu.",
    "Vaše dokumenty zůstávají soukromé, dokud se nerozhodnete je sdílet.",
  ],
  footnote: "Pracovníci nikdy neplatí. Pokaždé, když zaměstnavatel otevře některý z vašich dokumentů, uvidíte to.",
} satisfies Translation<typeof en>;
