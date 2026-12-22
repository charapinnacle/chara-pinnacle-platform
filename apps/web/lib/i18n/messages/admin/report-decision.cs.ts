import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./report-decision";

export default {
  words: {
    in_review: { open: "Označit jako v řešení", title: "Převzít nahlášení do řešení", confirm: "Označit jako v řešení", done: "Nahlášení je v řešení" },
    actioned: {
      open: "Označit jako vyřízené",
      title: "Označit nahlášení jako vyřízené",
      confirm: "Označit jako vyřízené",
      done: "Nahlášení je označeno jako vyřízené",
    },
    dismissed: { open: "Zamítnout", title: "Zamítnout nahlášení", confirm: "Zamítnout nahlášení", done: "Nahlášení bylo zamítnuto" },
    hide: { open: "Skrýt", title: "Skrýt", confirm: "Skrýt", done: "Skryto. Nahlášení je vyřízeno" },
    hide_in_effect: {
      open: "Skrýt (již skryto)",
      title: "Uzavřít nahlášení: již skryto",
      confirm: "Uzavřít jako vyřízené",
      done: "Nahlášení je vyřízeno. Položka již byla skrytá",
    },
    suspend_organization: {
      open: "Pozastavit organizaci",
      title: "Pozastavit organizaci",
      confirm: "Pozastavit organizaci",
      done: "Organizace je pozastavena. Nahlášení je vyřízeno",
    },
    suspend_in_effect: {
      open: "Pozastavit organizaci (již pozastavena)",
      title: "Uzavřít nahlášení: již pozastavena",
      confirm: "Uzavřít jako vyřízené",
      done: "Nahlášení je vyřízeno. Organizace již byla pozastavena",
    },
    dismiss: { open: "Zamítnout", title: "Zamítnout nahlášení", confirm: "Zamítnout nahlášení", done: "Nahlášení bylo zamítnuto" },
  },
  inReviewAudience: "Tento text se uchová v auditním záznamu; oznamovatel ho nečte.",
  affectedAudience: "Tento text obdrží vlastník a správci organizace spolu s informací o možnosti odvolání.",
  reporterReads: (reference: string) => `Oznamovatel si ho přečte spolu s výsledkem v části Moje hlášení (${reference}).`,
  reporterVisitor: "Oznamovatel nemá účet, takže se text uchová jen v záznamu.",
  reasonHint: (counter: string) => `Povinné, 10 až 2000 znaků. ${counter}.`,
  reason: "Důvod",
  statementOfReasons: "Odůvodnění",
  note: "Poznámka",
  organisation: "Organizace",
  failure: "Rozhodnutí se neuložilo",
  reported: {
    message: {
      intro:
        "Zprávu a deset zpráv kolem ní si může přečíst jen správce důvěry a bezpečnosti, který toto nahlášení převzal do řešení. Každé otevření se zaznamenává.",
      button: "Zobrazit nahlášenou zprávu",
      heading: "Nahlášená zpráva v konverzaci",
      marker: "Nahlášená zpráva",
    },
    contact_request: {
      intro: "Žádost o kontakt si může přečíst jen správce důvěry a bezpečnosti, který toto nahlášení převzal do řešení. Každé otevření se zaznamenává.",
      button: "Zobrazit nahlášenou žádost o kontakt",
      heading: "Nahlášená žádost o kontakt",
      marker: "Nahlášená žádost o kontakt",
    },
  },
  openFailure: "Nepodařilo se otevřít",
  candidate: "Kandidát",
  formerMember: (organization: string) => `Bývalý člen, ${organization}`,
  member: (name: string, organization: string) => `${name}, ${organization}`,
  memberOf: (organization: string) => `Člen organizace ${organization}`,
  fileFailure: "Soubor se nepodařilo otevřít",
  fileOpening: "Soubor se otevírá",
  open: "Otevřít",
} satisfies Translation<typeof en>;
