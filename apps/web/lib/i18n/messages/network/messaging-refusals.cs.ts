import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-refusals";

export default {
  releaseOff: "Zprávy momentálně nejsou k dispozici.",
  send: {
    closed: "Tato konverzace je uzavřena pro nové zprávy.",
    orgSuspended: "Dokud je organizace v této konverzaci pozastavena, nelze posílat nové zprávy.",
    aal2Required: "Znovu potvrďte dvoufázové ověření a pak zprávu odešlete.",
    forbidden: "V této konverzaci už nemůžete posílat zprávy.",
    rateLimited: "Za krátkou dobu jste poslali mnoho zpráv. Počkejte minutu a pak tuto zprávu pošlete znovu.",
    invalid: "Zkontrolujte zprávu: je prázdná, příliš dlouhá nebo obsahuje speciální znaky.",
  },
  open: {
    closed: "Zde už nelze zahájit konverzaci.",
    orgSuspended: "Dokud je organizace pozastavena, nelze zahájit konverzaci.",
    forbidden: "Zde nemůžete zahájit konverzaci.",
  },
  block: {
    alreadyClosed: "Tato konverzace je už uzavřena pro nové zprávy.",
    notBlocked: "Tato konverzace není zablokována.",
    onlyBlocker: "Odblokovat tuto konverzaci může jen ten, kdo ji zablokoval.",
    rateLimited: "Dnes jste provedli mnoho změn. Zkuste to znovu zítra.",
  },
} satisfies Translation<typeof en>;
