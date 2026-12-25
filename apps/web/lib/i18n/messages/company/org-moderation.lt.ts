import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-moderation";

export default {
  hiddenBadge: "Paslėpta dėl moderavimo",
  hiddenOn: (date: string) => `Mūsų moderatoriai tai paslėpė ${date}.`,
  hidden: "Mūsų moderatoriai tai paslėpė.",
  statementOfReasons: "Priežasčių paaiškinimas",
  seeDecisions: "Peržiūrėti moderavimo sprendimus ir jų skundus",
  profileHiddenTitle: "Jūsų partnerio profilis niekam nerodomas",
  profileHiddenEffect: "Jo nėra partnerių kataloguose, o darbdaviai negali jo atidaryti. Jūsų komanda vis tiek gali jį redaguoti.",
  itemHidden: { response: "Šis atsakymas paslėptas", requirement: "Šis poreikis paslėptas" },
} satisfies Translation<typeof en>;
