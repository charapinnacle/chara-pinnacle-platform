import { type Translation } from "@/lib/i18n/messages";
import { invitationStatusMessages } from "@/lib/i18n/messages/network/invitation-status";
import type { en } from "./invitation-refusals";

export default {
  releaseOff: "Pozvánky teď nelze měnit.",
  suspended: "Tato organizace je pozastavena, takže její pozvánky nelze měnit.",
  notAllowed: "Nemáte oprávnění měnit pozvánky této společnosti.",
  notFound: "Tuto pozvánku nebo požadavek se nepodařilo najít. Načtěte stránku znovu.",
  notOpen: "Partnery lze zvát jen k otevřenému požadavku. Načtěte stránku znovu.",
  unavailable: "Jednoho z vybraných partnerů už nelze pozvat, takže nikdo nebyl pozván. Načtěte stránku znovu a vyberte znovu.",
  tooMany: "Vyberte 1 až 25 různých partnerů.",
  dailyCap: "Vaše společnost odeslala za 24 hodin nejvyšší povolený počet pozvánek pro partnery, takže nikdo nebyl pozván. Zkuste to znovu zítra.",
  tooManyChanges: "Dnes bylo provedeno příliš mnoho změn. Zkuste to znovu zítra.",
  reason: "Napište nejvýše 500 znaků, bez speciálních znaků.",
  limitReached: "Byl dosažen limit pozvánek k tomuto požadavku ve vašem tarifu.",
  cannotWithdraw: (status: string) => `Tuto pozvánku už nelze stáhnout. Stav: ${status}. Načtěte stránku znovu.`,
  cannotAnswer: (status: string) => `Na tuto pozvánku už nelze odpovědět. Stav: ${status}. Načtěte stránku znovu.`,
  statusInSentence: { employer: invitationStatusMessages("cs").employer, partner: invitationStatusMessages("cs").partner },
} satisfies Translation<typeof en>;
