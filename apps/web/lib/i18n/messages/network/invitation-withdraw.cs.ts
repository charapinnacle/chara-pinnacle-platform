import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-withdraw";

export default {
  notWithdrawn: "Pozvánka nebyla stažena",
  withdraw: "Stáhnout",
  withdrawOf: (name: string) => `Stáhnout pozvánku pro partnera ${name}`,
  title: (name: string) => `Stáhnout pozvánku pro partnera ${name}?`,
  body: (name: string) =>
    `${name} se dozví, že pozvánka byla stažena, a už na ni nebude moci odpovědět. Tento krok nelze vrátit a tohoto partnera už nebude možné k tomuto požadavku znovu pozvat. Stažená pozvánka se už nezapočítává do vašeho tarifu.`,
  cancel: "Zrušit",
  withdrawn: (name: string) => `Pozvánka pro partnera ${name} byla stažena`,
  withdrawInvitation: "Stáhnout pozvánku",
} satisfies Translation<typeof en>;
