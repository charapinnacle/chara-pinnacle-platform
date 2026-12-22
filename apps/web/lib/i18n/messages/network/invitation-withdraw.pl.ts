import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-withdraw";

export default {
  notWithdrawn: "Zaproszenie nie zostało wycofane",
  withdraw: "Wycofaj",
  withdrawOf: (name: string) => `Wycofaj zaproszenie dla partnera ${name}`,
  title: (name: string) => `Wycofać zaproszenie dla partnera ${name}?`,
  body: (name: string) =>
    `${name} otrzyma informację, że zaproszenie zostało wycofane, i nie będzie mógł już na nie odpowiedzieć. Tego nie można cofnąć, a tego partnera nie będzie można ponownie zaprosić do tego zapotrzebowania. Wycofane zaproszenie nie wlicza się już do limitu twojego planu.`,
  cancel: "Anuluj",
  withdrawn: (name: string) => `Zaproszenie dla partnera ${name} zostało wycofane`,
  withdrawInvitation: "Wycofaj zaproszenie",
} satisfies Translation<typeof en>;
