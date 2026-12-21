import { defineMessages } from "@/lib/i18n/messages";

// What the plan says about workforce requirements (FR-M4): the plan with several destination countries, and the way to
// make room under the limit of open requirements.
export const requirementPlanTexts = defineMessages({
  en: {
    multiCountryOn: (plan: string) => `Several destination countries are available on ${plan}.`,
    multiCountryHigher: "Several destination countries are available on a higher plan.",
    makeRoom: "Pause or close an open requirement to make room.",
  },
  lt: {
    multiCountryOn: (plan: string) => `Kelios paskirties šalys galimos su planu ${plan}.`,
    multiCountryHigher: "Kelios paskirties šalys galimos su aukštesniu planu.",
    makeRoom: "Pristabdykite arba uždarykite atvirą poreikį, kad atsilaisvintų vietos.",
  },
  ar: {
    multiCountryOn: (plan: string) => `تتوفر عدة دول وجهة في باقة ${plan}.`,
    multiCountryHigher: "تتوفر عدة دول وجهة في باقة أعلى.",
    makeRoom: "أوقف طلب احتياج مفتوحًا مؤقتًا أو أغلقه لإفساح المجال.",
  },
  pl: {
    multiCountryOn: (plan: string) => `Kilka krajów docelowych jest dostępnych w planie ${plan}.`,
    multiCountryHigher: "Kilka krajów docelowych jest dostępnych w wyższym planie.",
    makeRoom: "Wstrzymaj lub zamknij otwarte zapotrzebowanie, aby zwolnić miejsce.",
  },
  cs: {
    multiCountryOn: (plan: string) => `Více cílových zemí je k dispozici v tarifu ${plan}.`,
    multiCountryHigher: "Více cílových zemí je k dispozici ve vyšším tarifu.",
    makeRoom: "Pozastavte nebo uzavřete otevřený požadavek, abyste uvolnili místo.",
  },
  de: {
    multiCountryOn: (plan: string) => `Mehrere Zielländer sind im Tarif ${plan} verfügbar.`,
    multiCountryHigher: "Mehrere Zielländer sind in einem höheren Tarif verfügbar.",
    makeRoom: "Pausieren oder schließen Sie einen offenen Bedarf, um Platz zu schaffen.",
  },
});
