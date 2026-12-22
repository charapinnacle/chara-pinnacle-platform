import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-actions";

export default {
  organizationLimitReached: "Dosáhli jste maximálního počtu organizací, které může vlastnit jeden účet.",
  checkValue: "Zkontrolujte tuto hodnotu.",
  partnerTypeUnavailable: "Registrace náborových společností a agentur práce teď není otevřená.",
  legalNameLocked: "Oficiální název nelze změnit, jakmile byla pro společnost zahájena platba.",
  profileSuspended: "Tato organizace je pozastavena, proto nelze měnit její profil.",
  imageNotArrived: "Obrázek nedorazil. Vyberte ho znovu.",
  companyPageReleaseOff: "Stránku společnosti teď nelze změnit.",
  companyPageSuspended: "Tato organizace je pozastavena, proto nelze měnit její stránku společnosti.",
  teamRefusals: {
    use_transfer_ownership: "Vlastníka zde nelze změnit. Místo toho převeďte vlastnictví.",
    cannot_remove_owner: "Vlastníka nelze odebrat. Nejprve převeďte vlastnictví.",
    not_a_member: "Tato osoba už není členem týmu.",
    new_owner: "Jako nového vlastníka vyberte jiného člena týmu.",
    no_pending_transfer: "Žádný převod vlastnictví nečeká. Mohl vypršet nebo být zrušen.",
    organization_suspended: "Tato organizace je pozastavena, proto nelze měnit její tým.",
  },
  teamRateLimited: "Za poslední hodinu jste odeslali mnoho pozvánek. Zkuste to později.",
  alreadyMember: "Tato osoba už je členem týmu.",
  emailUnconfirmed: "Nejprve potvrďte svou e-mailovou adresu a pak znovu otevřete odkaz z pozvánky.",
  alreadyInTeam: "Už jste členem tohoto týmu.",
  invitationInvalid: "Tato pozvánka pro váš účet neplatí. Mohla vypršet, být nahrazena nebo odeslána na jinou e-mailovou adresu.",
} satisfies Translation<typeof en>;
