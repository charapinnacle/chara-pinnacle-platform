import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseKind: "Vyberte: pracovník, nebo zaměstnavatel.",
  chooseAccountType: "Vyberte typ účtu.",
  enterPassword: "Zadejte heslo.",
  passwordTooShort: (min: number) => `Heslo musí mít alespoň ${min} znaků.`,
  passwordTooLong: "Heslo je příliš dlouhé: použijte nejvýše 72 znaků.",
  enterYourPassword: "Zadejte své heslo.",
  invalidCredentials: "E-mail nebo heslo není správné.",
  unconfirmed: "Před přihlášením potvrďte e-mailovou adresu.",
  enterCode: "Zadejte šestimístný kód z ověřovací aplikace.",
  wrongCode: "Kód je nesprávný nebo vypršel. Zkuste to znovu.",
  wrongResetCode: "Kód je nesprávný nebo vypršel.",
  tooManyFactors: "Můžete zaregistrovat nejvýše dvě ověřovací zařízení.",
  aal2Required: "Nejdříve zadejte kód z ověřovací aplikace, pak změňte svá zařízení.",
  nameTaken: "Tento název už používáte pro jiné zařízení.",
  enterDeviceName: "Zadejte název tohoto zařízení.",
  deviceNameTooLong: "Název může mít nejvýše 32 znaků.",
  firstFactorName: "Ověřovací aplikace",
  backupFactorName: "Záložní",
  enrolmentGone: "Toto nastavení už neplatí. Obnovte stránku a začněte znovu.",
  breachedPassword: "Toto heslo se objevilo v úniku dat. Zvolte jiné.",
  weakPassword: "Zvolte silnější heslo.",
  samePassword: "Zvolte heslo odlišné od současného.",
  otherSessionsKept:
    "Heslo bylo změněno, ale vaše ostatní zařízení se nepodařilo odhlásit. Požádejte o nový odkaz pro obnovení a heslo změňte znovu, abyste je odhlásili.",
  emailNotSent: "Potvrzovací e-mail se nepodařilo odeslat. Účet nebyl vytvořen. Zkuste to znovu za několik minut.",
} satisfies Translation<typeof en>;
