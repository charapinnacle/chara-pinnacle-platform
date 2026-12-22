import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-actions";

export default {
  reasons: {
    organization_suspended: "Ši organizacija sustabdyta, todėl negali pradėti prenumeratos.",
    unknown_plan: "Šio plano negalima įsigyti internetu.",
    plan_not_sold: "Šio plano negalima įsigyti internetu.",
    plan_not_for_org_type: "Šis planas skirtas kito tipo įmonėms. Pasirinkite vieną iš planų savo atsiskaitymų puslapyje.",
    terms_not_published: "Prenumeratos ir atsiskaitymo sąlygos dar nepaskelbtos. Bandykite vėliau.",
    terms_version_mismatch: "Prenumeratos ir atsiskaitymo sąlygos pasikeitė. Įkelkite šį puslapį iš naujo ir perskaitykite dabartinę versiją.",
    trial_changed:
      "Jūsų įmonei taikomas nemokamas bandomasis laikotarpis pasikeitė. Perskaitykite atnaujintas sąlygas aukščiau, sutikite su jomis dar kartą ir tęskite.",
    already_subscribed: "Jūsų organizacija jau turi prenumeratą. Norėdami ją pakeisti, naudokite „Tvarkyti atsiskaitymą“.",
    no_customer: "Kol kas nėra atsiskaitymo paskyros, kurią būtų galima tvarkyti.",
    portal_not_configured:
      "Jūsų tipo įmonėms atsiskaitymo tvarkymas internetu dar neprieinamas. Norėdami pakeisti arba atšaukti planą, susisiekite su mumis.",
  },
  chooseBillingCountry: "Pasirinkite atsiskaitymo šalį.",
  checkVatId: "Patikrinkite PVM mokėtojo kodą.",
  checkRegistrationNumber: "Patikrinkite įmonės registracijos numerį.",
  identifierRequired: "Įveskite PVM mokėtojo kodą arba įmonės registracijos numerį.",
  identifierLocked: "Kai įmonė pradeda mokėjimą, identifikatoriaus pakeisti nebegalima.",
  identifierSuspended: "Ši organizacija sustabdyta, todėl jos identifikatoriaus pakeisti negalima.",
  checkIdentifier: "Patikrinkite identifikatorių.",
  identifierNotSaved: "Nepavyko išsaugoti identifikatoriaus. Bandykite dar kartą.",
  billingFailure: "Nepavyko pradėti apmokėjimo. Mokestis nenuskaičiuotas. Bandykite dar kartą.",
  paymentsUnavailable: "Mokėjimas internetu dar neprieinamas.",
} satisfies Translation<typeof en>;
