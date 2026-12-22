import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-list";

export default {
  visitorFollow: "Sledovat",
  visitorLogInToFollow: "Přihlaste se a sledujte",
  toggle: {
    save: {
      on: "Uloženo",
      off: "Uložit partnera",
      failure: "Vaši uložení partneři nebyli změněni",
      added: (name: string) => `Uloženo: ${name}`,
      removed: (name: string) => `Odebráno z uložených partnerů: ${name}`,
    },
    follow: {
      on: "Sledujete",
      off: "Sledovat",
      failure: "Sledované společnosti nebyly změněny",
      added: (name: string) => `Sledujete: ${name}`,
      removed: (name: string) => `Již nesledujete: ${name}`,
    },
  },
  rows: {
    saved: {
      remove: "Odebrat",
      at: "Uloženo",
      failure: "Partner nebyl odebrán",
      removed: (name: string) => `Odebráno z uložených partnerů: ${name}`,
    },
    following: {
      remove: "Přestat sledovat",
      at: "Sledováno od",
      failure: "Sledování společnosti se nepodařilo zrušit",
      removed: (name: string) => `Již nesledováno: ${name}`,
    },
  },
  nothingMore: "Na této stránce už nic není",
  backToFirst: "Zpět na první stránku",
  nextPage: "Další stránka",
} satisfies Translation<typeof en>;
