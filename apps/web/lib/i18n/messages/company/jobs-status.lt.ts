import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-status";

export default {
  notChanged: "Būsena nepakeista",
  allowanceUsed: (planName: string, limit: number) => `Plane „${planName}“ paskelbti visi nemokami darbo skelbimai (${limit} iš ${limit}).`,
  openInUse: (planName: string, used: number, limit: number) => `Aktyvūs darbo skelbimai plane „${planName}“: ${used} iš ${limit}.`,
  notOpened: "Šis darbo skelbimas netapo aktyvus.",
  makeRoom: "Kad atsirastų vietos, pristabdykite arba uždarykite kitą darbo skelbimą arba <link>pasirinkite aukštesnį planą</link>.",
  upgrade: "Pasirinkite aukštesnį planą",
  stagesUnchanged: "Jų etapai nesikeičia. <link>Peržiūrėkite šio darbo skelbimo kandidatus</link> ir kiekvienam praneškite galutinį sprendimą.",
  cancel: "Atšaukti",
  listNotLoaded: "Nepavyko įkelti darbo skelbimų",
} satisfies Translation<typeof en>;
