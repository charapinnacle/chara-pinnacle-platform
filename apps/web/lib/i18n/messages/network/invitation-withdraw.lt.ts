import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-withdraw";

export default {
  notWithdrawn: "Kvietimas nebuvo atsiimtas",
  withdraw: "Atsiimti",
  withdrawOf: (name: string) => `Atsiimti kvietimą partneriui ${name}`,
  title: (name: string) => `Atsiimti kvietimą partneriui ${name}?`,
  body: (name: string) =>
    `${name} bus informuotas, kad kvietimas atsiimtas, ir nebegalės į jį atsakyti. To negalima anuliuoti, o šio partnerio nebebus galima vėl pakviesti į šį poreikį. Atsiimtas kvietimas nebeskaičiuojamas pagal jūsų planą.`,
  cancel: "Atšaukti",
  withdrawn: (name: string) => `Kvietimas partneriui ${name} atsiimtas`,
  withdrawInvitation: "Atsiimti kvietimą",
} satisfies Translation<typeof en>;
