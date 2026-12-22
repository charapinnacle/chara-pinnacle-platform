import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-actions";

export default {
  reasons: {
    organization_suspended: "Tato organizace je pozastavena, proto nemůže zahájit předplatné.",
    unknown_plan: "Tento tarif nelze koupit online.",
    plan_not_sold: "Tento tarif nelze koupit online.",
    plan_not_for_org_type: "Tento tarif je určen pro jiný typ společnosti. Vyberte jeden z tarifů na své stránce fakturace.",
    terms_not_published: "Podmínky předplatného a fakturace zatím nejsou k dispozici. Zkuste to později.",
    terms_version_mismatch: "Podmínky předplatného a fakturace se změnily. Načtěte tuto stránku znovu a přečtěte si aktuální verzi.",
    trial_changed:
      "Zkušební období zdarma, které se na vaši společnost vztahuje, se změnilo. Přečtěte si aktualizované podmínky výše, znovu je přijměte a pokračujte.",
    already_subscribed: "Vaše organizace už má předplatné. Ke změně použijte „Spravovat fakturaci“.",
    no_customer: "Zatím neexistuje žádný fakturační účet ke správě.",
    portal_not_configured:
      "Správa fakturace online zatím pro váš typ společnosti není k dispozici. Chcete-li tarif změnit nebo zrušit, kontaktujte nás.",
  },
  chooseBillingCountry: "Vyberte fakturační zemi.",
  checkVatId: "Zkontrolujte DIČ.",
  checkRegistrationNumber: "Zkontrolujte registrační číslo společnosti.",
  identifierRequired: "Zadejte DIČ nebo registrační číslo společnosti.",
  identifierLocked: "Jakmile společnost zahájí platbu, identifikátor už nelze změnit.",
  identifierSuspended: "Tato organizace je pozastavena, proto nelze její identifikátor změnit.",
  checkIdentifier: "Zkontrolujte identifikátor.",
  identifierNotSaved: "Identifikátor se nepodařilo uložit. Zkuste to znovu.",
  billingFailure: "Platbu se nepodařilo zahájit. Nic nebylo účtováno. Zkuste to znovu.",
  paymentsUnavailable: "Platba online zatím není k dispozici.",
} satisfies Translation<typeof en>;
