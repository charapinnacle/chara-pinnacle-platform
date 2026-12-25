import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-request-form";

export default {
  notSent: "Prašymas neišsiųstas",
  sent: "Prašymas išsiųstas",
  alreadyWaiting: "Prašymas šiuo adresu jau laukė kandidato atsakymo.",
  emailLabel: "Kandidato el. pašto adresas",
  emailHelp: (max: number) =>
    `Kandidatas gaus prašymą šiuo adresu ir atsakys į jį savo darbuotojo paskyroje. Ne daugiau kaip ${formatCount(max, "lt")} simb.`,
  noteLabel: "Pastaba kandidatui (neprivaloma)",
  noteHelp: (counter: string) => `Pastabą skaitys kandidatas, o jam patvirtinus – ir darbdavys. ${counter}.`,
  sending: "Siunčiama",
  send: "Siųsti prašymą",
} satisfies Translation<typeof en>;
