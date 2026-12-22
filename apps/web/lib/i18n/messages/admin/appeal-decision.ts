import { defineMessages } from "@/lib/i18n/messages";

// The dialog in which a second Trust & Safety administrator upholds or reverses a decision (FR-S1 AC9).
export const appealDecisionMessages = defineMessages({
  en: {
    words: {
      uphold: { open: "Uphold the decision", title: "Uphold the decision", confirm: "Uphold decision", done: "The decision is upheld" },
      restore: { open: "Reverse the decision", title: "Reverse the decision", confirm: "Reverse decision", done: "The decision is reversed" },
    },
    nothingChanges: "Nothing changes; the decision stays in place.",
    statementOfReasons: "Statement of reasons",
    reasonHint: (counter: string) => `Required, 10 to 2000 characters. ${counter} used. The person who appealed is sent it with the outcome.`,
    failure: "The decision on the appeal was not saved",
  },
  lt: {
    words: {
      uphold: { open: "Palikti sprendimą galioti", title: "Palikti sprendimą galioti", confirm: "Palikti galioti", done: "Sprendimas paliktas galioti" },
      restore: { open: "Panaikinti sprendimą", title: "Panaikinti sprendimą", confirm: "Panaikinti sprendimą", done: "Sprendimas panaikintas" },
    },
    nothingChanges: "Niekas nesikeičia; sprendimas lieka galioti.",
    statementOfReasons: "Motyvai",
    reasonHint: (counter: string) => `Privaloma, nuo 10 iki 2000 simbolių. ${counter}. Apskundimą pateikęs asmuo šį tekstą gaus kartu su rezultatu.`,
    failure: "Sprendimas dėl apskundimo neišsaugotas",
  },
  ar: {
    words: {
      uphold: { open: "تأييد القرار", title: "تأييد القرار", confirm: "تأييد القرار", done: "تم تأييد القرار" },
      restore: { open: "إلغاء القرار", title: "إلغاء القرار", confirm: "إلغاء القرار", done: "تم إلغاء القرار" },
    },
    nothingChanges: "لا يتغير شيء؛ يبقى القرار ساريًا.",
    statementOfReasons: "بيان الأسباب",
    reasonHint: (counter: string) => `مطلوب، من 10 إلى 2000 حرف. ${counter}. يُرسل إلى مقدّم التظلم مع النتيجة.`,
    failure: "لم يُحفظ القرار بشأن التظلم",
  },
  pl: {
    words: {
      uphold: { open: "Utrzymaj decyzję", title: "Utrzymaj decyzję", confirm: "Utrzymaj decyzję", done: "Decyzja została utrzymana" },
      restore: { open: "Uchyl decyzję", title: "Uchyl decyzję", confirm: "Uchyl decyzję", done: "Decyzja została uchylona" },
    },
    nothingChanges: "Nic się nie zmienia; decyzja pozostaje w mocy.",
    statementOfReasons: "Uzasadnienie",
    reasonHint: (counter: string) => `Wymagane, od 10 do 2000 znaków. ${counter}. Osoba, która złożyła odwołanie, otrzyma je wraz z wynikiem.`,
    failure: "Nie zapisano decyzji w sprawie odwołania",
  },
  cs: {
    words: {
      uphold: { open: "Potvrdit rozhodnutí", title: "Potvrdit rozhodnutí", confirm: "Potvrdit rozhodnutí", done: "Rozhodnutí je potvrzeno" },
      restore: { open: "Zrušit rozhodnutí", title: "Zrušit rozhodnutí", confirm: "Zrušit rozhodnutí", done: "Rozhodnutí je zrušeno" },
    },
    nothingChanges: "Nic se nemění; rozhodnutí zůstává v platnosti.",
    statementOfReasons: "Odůvodnění",
    reasonHint: (counter: string) => `Povinné, 10 až 2000 znaků. ${counter}. Osoba, která se odvolala, ho obdrží spolu s výsledkem.`,
    failure: "Rozhodnutí o odvolání se neuložilo",
  },
  de: {
    words: {
      uphold: { open: "Entscheidung bestätigen", title: "Entscheidung bestätigen", confirm: "Entscheidung bestätigen", done: "Die Entscheidung ist bestätigt" },
      restore: { open: "Entscheidung aufheben", title: "Entscheidung aufheben", confirm: "Entscheidung aufheben", done: "Die Entscheidung ist aufgehoben" },
    },
    nothingChanges: "Es ändert sich nichts; die Entscheidung bleibt bestehen.",
    statementOfReasons: "Begründung",
    reasonHint: (counter: string) =>
      `Pflichtfeld, 10 bis 2000 Zeichen. ${counter} verwendet. Die Person, die Widerspruch eingelegt hat, erhält sie mit dem Ergebnis.`,
    failure: "Die Entscheidung über den Widerspruch wurde nicht gespeichert",
  },
});
