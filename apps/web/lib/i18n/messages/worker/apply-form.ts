import { defineMessages, plural } from "@/lib/i18n/messages";

// The apply form, its errors, the cross-border notice, the direct-hiring rule of the candidate's country and the notice of a
// vacancy that no longer takes applications. The limits of the errors are the settings of the database.
export const applyFormMessages = defineMessages({
  en: {
    failureTitle: "Could not submit your application",
    coverNote: "Cover note (optional)",
    documents: "Documents to share",
    noDocuments: "You have no documents yet. You can still apply, or <link>add documents first</link>.",
    consent: (employer: string) => `I agree to share the selected documents with ${employer} for this application`,
    submitting: "Submitting",
    submit: "Submit application",
    crossBorder:
      "Cross-border hiring can be subject to legal requirements, such as work permits and visas. Check what applies to you and to the employer's country before you accept an offer.",
    errors: {
      coverNoteTooLong: (max: number) => `Cover note must be at most ${max} characters`,
      tooManyDocuments: (max: number) => `Select at most ${max} documents`,
      consentRequired: "Confirm that you agree to share the selected documents.",
    },
    hiringRules: {
      region: "Hiring rules for your country",
      headings: {
        licensed_partner_required: "Apply through a licensed recruitment partner",
        blocked: "Direct applications are not possible from your country",
      },
      findLicensedPartners: "Find licensed recruitment partners",
    },
    notAccepting: "This vacancy is no longer accepting applications",
    findVacancies: "Find vacancies",
  },
  lt: {
    failureTitle: "Nepavyko pateikti paraiškos",
    coverNote: "Motyvacinis laiškas (neprivaloma)",
    documents: "Bendrinami dokumentai",
    noDocuments: "Dar neturite dokumentų. Vis tiek galite pateikti paraišką arba <link>pirmiausia pridėti dokumentų</link>.",
    consent: (employer: string) => `Sutinku šiai paraiškai bendrinti pasirinktus dokumentus su įmone ${employer}`,
    submitting: "Pateikiama",
    submit: "Pateikti paraišką",
    crossBorder:
      "Įdarbinimui kitoje šalyje gali būti taikomi teisiniai reikalavimai, pavyzdžiui, darbo leidimai ir vizos. Prieš priimdami pasiūlymą, išsiaiškinkite, kas taikoma jums ir darbdavio šaliai.",
    errors: {
      coverNoteTooLong: (max: number) =>
        `Motyvacinis laiškas negali būti ilgesnis nei ${max} ${plural("lt", max, { one: "simbolio", few: "simbolių", many: "simbolio", other: "simbolių" })}`,
      tooManyDocuments: (max: number) =>
        `Pasirinkite ne daugiau kaip ${max} ${plural("lt", max, { one: "dokumentą", few: "dokumentus", many: "dokumento", other: "dokumentų" })}`,
      consentRequired: "Patvirtinkite, kad sutinkate bendrinti pasirinktus dokumentus.",
    },
    hiringRules: {
      region: "Jūsų šalies įdarbinimo taisyklės",
      headings: {
        licensed_partner_required: "Teikite paraišką per licencijuotą įdarbinimo partnerį",
        blocked: "Iš jūsų šalies tiesiogiai teikti paraiškų negalima",
      },
      findLicensedPartners: "Rasti licencijuotų įdarbinimo partnerių",
    },
    notAccepting: "Šiam darbo skelbimui paraiškos nebepriimamos",
    findVacancies: "Rasti darbo skelbimų",
  },
  ar: {
    failureTitle: "تعذّر إرسال طلبك",
    coverNote: "رسالة تعريفية (اختياري)",
    documents: "المستندات التي ستتم مشاركتها",
    noDocuments: "ليست لديك مستندات بعد. لا يزال بإمكانك التقديم، أو <link>إضافة مستندات أولًا</link>.",
    consent: (employer: string) => `أوافق على مشاركة المستندات المحددة مع ${employer} لهذا الطلب`,
    submitting: "جارٍ الإرسال",
    submit: "إرسال الطلب",
    crossBorder:
      "قد يخضع التوظيف عبر الحدود لمتطلبات قانونية، مثل تصاريح العمل والتأشيرات. تحقق مما ينطبق عليك وعلى بلد صاحب العمل قبل أن تقبل أي عرض.",
    errors: {
      coverNoteTooLong: (max: number) =>
        `يجب ألا يتجاوز طول الرسالة التعريفية ${plural("ar", max, { zero: `${max} حرف`, one: "حرفًا واحدًا", two: "حرفين", few: `${max} أحرف`, many: `${max} حرفًا`, other: `${max} حرف` })}`,
      tooManyDocuments: (max: number) =>
        `اختر ${plural("ar", max, { zero: `${max} مستند`, one: "مستندًا واحدًا", two: "مستندين", few: `${max} مستندات`, many: `${max} مستندًا`, other: `${max} مستند` })} كحد أقصى`,
      consentRequired: "أكّد موافقتك على مشاركة المستندات المحددة.",
    },
    hiringRules: {
      region: "قواعد التوظيف الخاصة ببلدك",
      headings: {
        licensed_partner_required: "قدّم عبر شريك استقدام مرخّص",
        blocked: "لا يمكن التقديم المباشر من بلدك",
      },
      findLicensedPartners: "ابحث عن شركاء استقدام مرخّصين",
    },
    notAccepting: "لم تعد هذه الوظيفة تقبل الطلبات",
    findVacancies: "ابحث عن وظائف",
  },
  pl: {
    failureTitle: "Nie udało się wysłać aplikacji",
    coverNote: "List motywacyjny (opcjonalnie)",
    documents: "Dokumenty do udostępnienia",
    noDocuments: "Nie masz jeszcze dokumentów. Możesz mimo to aplikować albo <link>najpierw dodać dokumenty</link>.",
    consent: (employer: string) => `Zgadzam się udostępnić wybrane dokumenty firmie ${employer} na potrzeby tej aplikacji`,
    submitting: "Wysyłanie",
    submit: "Wyślij aplikację",
    crossBorder:
      "Zatrudnienie za granicą może podlegać wymogom prawnym, takim jak zezwolenia na pracę i wizy. Zanim przyjmiesz ofertę, sprawdź, co dotyczy ciebie i kraju pracodawcy.",
    errors: {
      coverNoteTooLong: (max: number) =>
        `List motywacyjny może mieć maksymalnie ${max} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
      tooManyDocuments: (max: number) =>
        `Wybierz maksymalnie ${max} ${plural("pl", max, { one: "dokument", few: "dokumenty", many: "dokumentów", other: "dokumentu" })}`,
      consentRequired: "Potwierdź, że zgadzasz się udostępnić wybrane dokumenty.",
    },
    hiringRules: {
      region: "Zasady zatrudniania dla twojego kraju",
      headings: {
        licensed_partner_required: "Aplikuj przez licencjonowanego partnera rekrutacyjnego",
        blocked: "Bezpośrednie aplikowanie z twojego kraju nie jest możliwe",
      },
      findLicensedPartners: "Znajdź licencjonowanych partnerów rekrutacyjnych",
    },
    notAccepting: "Ta oferta nie przyjmuje już aplikacji",
    findVacancies: "Znajdź oferty pracy",
  },
  cs: {
    failureTitle: "Žádost se nepodařilo odeslat",
    coverNote: "Motivační dopis (nepovinné)",
    documents: "Dokumenty ke sdílení",
    noDocuments: "Zatím nemáte žádné dokumenty. Přesto se můžete ucházet, nebo <link>nejprve přidat dokumenty</link>.",
    consent: (employer: string) => `Souhlasím se sdílením vybraných dokumentů se společností ${employer} pro tuto žádost`,
    submitting: "Odesílání",
    submit: "Odeslat žádost",
    crossBorder:
      "Zaměstnání v zahraničí může podléhat právním požadavkům, například pracovním povolením a vízům. Než přijmete nabídku, ověřte si, co platí pro vás a pro zemi zaměstnavatele.",
    errors: {
      coverNoteTooLong: (max: number) =>
        `Motivační dopis může mít nejvýše ${max} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
      tooManyDocuments: (max: number) =>
        `Vyberte nejvýše ${max} ${plural("cs", max, { one: "dokument", few: "dokumenty", many: "dokumentu", other: "dokumentů" })}`,
      consentRequired: "Potvrďte, že souhlasíte se sdílením vybraných dokumentů.",
    },
    hiringRules: {
      region: "Pravidla zaměstnávání pro vaši zemi",
      headings: {
        licensed_partner_required: "Ucházejte se přes licencovaného náborového partnera",
        blocked: "Přímé žádosti z vaší země nejsou možné",
      },
      findLicensedPartners: "Najít licencované náborové partnery",
    },
    notAccepting: "Tato nabídka už nepřijímá žádosti",
    findVacancies: "Najít nabídky práce",
  },
  de: {
    failureTitle: "Ihre Bewerbung konnte nicht gesendet werden",
    coverNote: "Anschreiben (optional)",
    documents: "Zu teilende Dokumente",
    noDocuments: "Sie haben noch keine Dokumente. Sie können sich trotzdem bewerben oder <link>zuerst Dokumente hinzufügen</link>.",
    consent: (employer: string) => `Ich bin damit einverstanden, die ausgewählten Dokumente für diese Bewerbung mit ${employer} zu teilen`,
    submitting: "Wird gesendet",
    submit: "Bewerbung absenden",
    crossBorder:
      "Grenzüberschreitende Einstellungen können rechtlichen Anforderungen unterliegen, etwa Arbeitserlaubnissen und Visa. Prüfen Sie, was für Sie und das Land des Arbeitgebers gilt, bevor Sie ein Angebot annehmen.",
    errors: {
      coverNoteTooLong: (max: number) => `Das Anschreiben darf höchstens ${max} Zeichen lang sein`,
      tooManyDocuments: (max: number) => `Wählen Sie höchstens ${max} ${plural("de", max, { one: "Dokument", other: "Dokumente" })} aus`,
      consentRequired: "Bestätigen Sie, dass Sie der Weitergabe der ausgewählten Dokumente zustimmen.",
    },
    hiringRules: {
      region: "Einstellungsregeln für Ihr Land",
      headings: {
        licensed_partner_required: "Bewerben Sie sich über einen lizenzierten Vermittlungspartner",
        blocked: "Direkte Bewerbungen sind aus Ihrem Land nicht möglich",
      },
      findLicensedPartners: "Lizenzierte Vermittlungspartner finden",
    },
    notAccepting: "Für diese Stelle werden keine Bewerbungen mehr angenommen",
    findVacancies: "Stellen finden",
  },
});
