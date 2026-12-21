import { defineMessages } from "@/lib/i18n/messages";

// The notice above the applicants and the vacancies once a subscription has ended. A module of its own because client
// components import READ_ONLY_REASON_ID from the notice's file, which would otherwise carry the billing page's texts.
export const billingReadOnlyMessages = defineMessages({
  en: {
    ended: "Your subscription has ended. Your past applicants stay readable, and changes to them need an active plan.",
    choosePlan: "Choose a plan",
  },
  lt: {
    ended: "Jūsų prenumerata baigėsi. Ankstesnius kandidatus vis dar galite peržiūrėti, o norint juos keisti reikia aktyvaus plano.",
    choosePlan: "Pasirinkite planą",
  },
  ar: {
    ended: "انتهى اشتراكك. يبقى بإمكانك الاطلاع على المتقدمين السابقين، ويتطلب تعديلهم باقة نشطة.",
    choosePlan: "اختر باقة",
  },
  pl: {
    ended: "Twoja subskrypcja się zakończyła. Wcześniejszych kandydatów nadal możesz przeglądać, a ich zmiana wymaga aktywnego planu.",
    choosePlan: "Wybierz plan",
  },
  cs: {
    ended: "Vaše předplatné skončilo. Dřívější uchazeče si můžete dál prohlížet, jejich změny ale vyžadují aktivní tarif.",
    choosePlan: "Vyberte tarif",
  },
  de: {
    ended: "Ihr Abonnement ist beendet. Frühere Bewerber bleiben lesbar, Änderungen an ihnen erfordern einen aktiven Tarif.",
    choosePlan: "Tarif wählen",
  },
});
