import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./mfa-reset";

export default {
  title: "Obnovení MFA",
  sectionTitle: "Obnovit dvoufázové ověření",
  sectionDescription:
    "Pouze poté, co ověříte totožnost osoby. Její ověřovací aplikace bude odebrána, osoba bude odhlášena na všech zařízeních a informována e-mailem a při dalším přihlášení si ověření nastaví znovu.",
  failure: "Dvoufázové ověření nebylo obnoveno",
  done: "Obnovení je zařazeno do fronty. Osoba bude odhlášena a informována e-mailem.",
  userId: "ID uživatele",
  identityChecked: "Totožnost této osoby byla ověřena",
  submit: "Obnovit dvoufázové ověření",
  ownAccount: "Nemůžete obnovit vlastní dvoufázové ověření.",
  noUser: "Žádný účet nemá toto ID uživatele",
} satisfies Translation<typeof en>;
