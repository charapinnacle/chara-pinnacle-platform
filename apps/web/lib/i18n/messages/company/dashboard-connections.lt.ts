import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard-connections";

export default {
  matching: {
    fewerThan: {
      employer: (count: number) => `Jūsų poreikius atitinkančių darbuotojų: mažiau nei ${formatCount(count, "lt")}.`,
      partner: (count: number) => `Jūsų aptarnaujamas profesijas ir šalis atitinkančių darbuotojų: mažiau nei ${formatCount(count, "lt")}.`,
    },
    none: {
      employer:
        "Kol kas nė vienas matomas darbuotojas neatitinka jūsų atvirų poreikių ir darbo skelbimų. Darbuotojų paieškoje pabandykite kitus filtrus.",
      partner:
        "Kol kas nė vienas matomas darbuotojas neatitinka jūsų aptarnaujamų profesijų ir šalių. Darbuotojų paieškoje pabandykite kitus filtrus.",
    },
    count: {
      employer: (count: number) => `Darbuotojų, kurie pasirinko būti matomi ir atitinka jūsų poreikius: ${formatCount(count, "lt")}.`,
      partner: (count: number) =>
        `Darbuotojų, kurie pasirinko būti matomi ir atitinka jūsų aptarnaujamas profesijas ir šalis: ${formatCount(count, "lt")}.`,
    },
  },
  unavailable: {
    feature_not_in_plan: "Darbuotojų paieška įtraukta į mokamus planus.",
    not_listed: "Darbuotojų paieška atsivers, kai jūsų įmonė bus patvirtinta ir įtraukta į sąrašą.",
    profile_hidden: "Darbuotojų paieška neprieinama, kol mūsų komanda slepia jūsų profilį.",
    organization_suspended: "Darbuotojų paieška neprieinama, kol jūsų organizacija sustabdyta.",
  },
  matchingWorkers: "Tinkami darbuotojai",
  upgradeYourPlan: "Pasirinkite aukštesnį planą",
  askOwnerToUpgrade: "Paprašykite savo įmonės savininko arba administratoriaus pasirinkti aukštesnį planą.",
  visibleWorkersWhoMatch: "Matomi tinkami darbuotojai",
  findWorkers: "Rasti darbuotojų",
  unreadMessages: "Neskaitytos žinutės",
  ownersReadAfterCheck: "Savininkai ir administratoriai įmonės žinutes skaito po dviejų veiksmų patvirtinimo.",
  noUnread: "Neskaitytų žinučių nėra. Pokalbiai prasideda nuo paraiškų, kvietimų, atsakymų ir užklausų.",
  openMessages: "Atidaryti žinutes",
  readUnreadOne: "Perskaityti neskaitytą žinutę",
  readUnreadMany: "Perskaityti neskaitytas žinutes",
  inquiriesAndRequests: "Užklausos ir darbo jėgos prašymai",
  sendInquiry: "Užklausą arba darbo jėgos prašymą išsiųskite iš partnerio profilio.",
  findPartners: "Rasti partnerių",
  waitingForPartner: "Laukia partnerio atsakymo",
  answeredByPartner: "Partneris atsakė",
  readPartnersAnswers: "Skaityti partnerių atsakymus",
  seeConversations: "Peržiūrėti pokalbius",
} satisfies Translation<typeof en>;
