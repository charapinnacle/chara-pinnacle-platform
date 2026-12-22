import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-actions";

export default {
  organizationLimitReached: "Pasiekėte didžiausią organizacijų, kurias gali turėti viena paskyra, skaičių.",
  checkValue: "Patikrinkite šią reikšmę.",
  partnerTypeUnavailable: "Įdarbinimo agentūrų ir laikinojo įdarbinimo įmonių registracija šiuo metu nevykdoma.",
  legalNameLocked: "Juridinio pavadinimo negalima keisti, kai už įmonę jau pradėtas mokėjimas.",
  profileSuspended: "Ši organizacija sustabdyta, todėl jos profilio keisti negalima.",
  imageNotArrived: "Paveikslėlis negautas. Pasirinkite jį dar kartą.",
  companyPageReleaseOff: "Įmonės puslapio šiuo metu keisti negalima.",
  companyPageSuspended: "Ši organizacija sustabdyta, todėl jos įmonės puslapio keisti negalima.",
  teamRefusals: {
    use_transfer_ownership: "Savininko čia pakeisti negalima. Vietoj to perduokite savininko teises.",
    cannot_remove_owner: "Savininko pašalinti negalima. Pirmiausia perduokite savininko teises.",
    not_a_member: "Šis asmuo nebėra komandos narys.",
    new_owner: "Naujuoju savininku pasirinkite kitą komandos narį.",
    no_pending_transfer: "Nelaukiama jokio savininko teisių perdavimo. Galbūt jo galiojimas baigėsi arba jis buvo atšauktas.",
    organization_suspended: "Ši organizacija sustabdyta, todėl jos komandos keisti negalima.",
  },
  teamRateLimited: "Per pastarąją valandą išsiuntėte daug kvietimų. Bandykite vėliau.",
  alreadyMember: "Šis asmuo jau yra komandos narys.",
  emailUnconfirmed: "Pirmiausia patvirtinkite savo el. pašto adresą, tada dar kartą atidarykite kvietimo nuorodą.",
  alreadyInTeam: "Jūs jau esate šios komandos narys.",
  invitationInvalid:
    "Šis kvietimas jūsų paskyrai negalioja. Galbūt jo galiojimas baigėsi, jis buvo pakeistas arba išsiųstas kitu el. pašto adresu.",
} satisfies Translation<typeof en>;
