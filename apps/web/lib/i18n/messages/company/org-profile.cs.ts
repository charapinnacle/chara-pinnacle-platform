import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-profile";

export default {
  title: "Profil společnosti",
  descriptionPartner: "Zaměstnavatelé na vašem profilu vidí zobrazovaný název, web a popis. Oficiální název se nezobrazuje.",
  descriptionEmployer:
    "Uchazeči u vašich pracovních nabídek vidí zobrazovaný název, zemi, obor a web. Oficiální název se nezobrazuje.",
  identifierFallback: "Identifikátor",
  noIdentifier: "Zatím není zadáno identifikační číslo společnosti ani DIČ.",
  sections: {
    logo: "Logo společnosti",
    details: "Údaje o společnosti",
    companyPage: "Stránka společnosti",
    identifier: "Identifikátor společnosti",
  },
  listedNotice: (name: string) =>
    `Změna oficiálního názvu nebo identifikátoru společnosti vrátí společnost „${name}“ k novému posouzení; v seznamu zůstane, dokud náš tým nerozhodne. Zobrazovaný název, web a popis se změní hned.`,
  profileSections: "Sekce profilu",
  onThisPage: "Na této stránce",
  onlyNumber: "Zobrazuje se jen počet: nikdo nevidí, kdo vaši společnost sleduje.",
  identifierLocked: "Nelze ho změnit, jakmile byla pro společnost zahájena platba.",
  youCorrectHere: "Opravit ho můžete zde.",
  ownerCorrectsHere: "Opravuje ho vlastník na této stránce.",
  youRecordOnBilling: "Zadat nebo opravit ho můžete na stránce fakturace.",
  ownerRecordsOnBilling: "Zadává nebo opravuje ho vlastník na stránce fakturace.",
  goToBilling: "Přejít na fakturaci",
} satisfies Translation<typeof en>;
