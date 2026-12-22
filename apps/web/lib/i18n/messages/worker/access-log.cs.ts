import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./access-log";

export default {
  couldNotLoad: "Protokol přístupů se nepodařilo načíst",
  notLoaded: "Váš protokol přístupů nelze načíst",
  retry: "Zkusit znovu",
  previousPage: "Předchozí stránka",
  nextPage: "Další stránka",
  page: (page: number) => `Stránka ${page}`,
  emptyTitle: "Vaše dokumenty zatím neotevřela žádná organizace",
  emptyDescription: "Když organizace otevře dokument, který jste sdíleli se žádostí, zobrazí se zde.",
  formerOrganisation: "Bývalá organizace",
  deletedDocument: "Smazaný dokument",
  fullProfile: "Váš úplný profil",
  purposes: {
    application_review: "Posouzení žádosti",
    submission_review: "Předložení kandidáta",
    full_profile: "Úplný profil ve vyhledávání pracovníků",
    full_profile_view: "Úplný profil ve vyhledávání pracovníků",
  },
  caption: "Otevření vašich dokumentů organizacemi, nejnovější první",
  columns: { organisation: "Organizace", document: "Dokument", dateTime: "Datum a čas", purpose: "Účel" },
  report: "Nahlášení",
  reportSuspicious: "Nahlásit podezřelý přístup",
  reportTarget: (document: string, organisation: string) => `(${document}, ${organisation})`,
} satisfies Translation<typeof en>;
