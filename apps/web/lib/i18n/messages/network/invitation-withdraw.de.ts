import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-withdraw";

export default {
  notWithdrawn: "Die Einladung wurde nicht zurückgezogen",
  withdraw: "Zurückziehen",
  withdrawOf: (name: string) => `Einladung von ${name} zurückziehen`,
  title: (name: string) => `Einladung von ${name} zurückziehen?`,
  body: (name: string) =>
    `${name} erfährt, dass die Einladung zurückgezogen wurde, und kann sie nicht mehr beantworten. Das kann nicht rückgängig gemacht werden, und der Partner kann nicht erneut zu diesem Bedarf eingeladen werden. Eine zurückgezogene Einladung zählt nicht mehr für Ihren Tarif.`,
  cancel: "Abbrechen",
  withdrawn: (name: string) => `Die Einladung von ${name} ist zurückgezogen`,
  withdrawInvitation: "Einladung zurückziehen",
} satisfies Translation<typeof en>;
