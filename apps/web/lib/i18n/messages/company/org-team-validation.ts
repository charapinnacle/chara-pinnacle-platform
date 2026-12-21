import { defineMessages, plural } from "@/lib/i18n/messages";

// The refusals of the team forms and of the invitations: who may join which team, and the plan's team size. An invitation
// account is named as the object of "create" ("Create an employer account"), in the case that verb takes.
export const orgTeamValidationMessages = defineMessages({
  en: {
    invitationAccounts: { employer: "an employer account", recruitment_company: "a recruitment company account", staffing_company: "a staffing company account" },
    companyTypeCannotJoin: "This invitation is for a different type of company account than yours. Use a different email address.",
    workerCannotJoin: {
      employer: "This invitation can only be accepted by an employer account. Use a different email address.",
      recruitment_company: "This invitation can only be accepted by a recruitment company account. Use a different email address.",
      staffing_company: "This invitation can only be accepted by a staffing company account. Use a different email address.",
    },
    chooseRole: "Choose a role.",
    chooseOwner: "Choose who becomes the owner.",
    memberLimit: (limit: number) =>
      `Your plan allows ${limit} team ${plural("en", limit, { one: "member", other: "members" })}. Upgrade to invite more.`,
    memberLimitReached: "Your plan's team-member limit is reached. Upgrade to invite more.",
  },
  lt: {
    invitationAccounts: { employer: "darbdavio paskyrą", recruitment_company: "įdarbinimo agentūros paskyrą", staffing_company: "laikinojo įdarbinimo įmonės paskyrą" },
    companyTypeCannotJoin: "Šis kvietimas skirtas kito tipo įmonės paskyrai nei jūsų. Naudokite kitą el. pašto adresą.",
    workerCannotJoin: {
      employer: "Šį kvietimą gali priimti tik darbdavio paskyra. Naudokite kitą el. pašto adresą.",
      recruitment_company: "Šį kvietimą gali priimti tik įdarbinimo agentūros paskyra. Naudokite kitą el. pašto adresą.",
      staffing_company: "Šį kvietimą gali priimti tik laikinojo įdarbinimo įmonės paskyra. Naudokite kitą el. pašto adresą.",
    },
    chooseRole: "Pasirinkite vaidmenį.",
    chooseOwner: "Pasirinkite, kas taps savininku.",
    memberLimit: (limit: number) =>
      `Jūsų plane leidžiamas komandos narių skaičius: ${limit}. Norėdami pakviesti daugiau, pasirinkite aukštesnį planą.`,
    memberLimitReached: "Pasiektas jūsų plano komandos narių limitas. Norėdami pakviesti daugiau, pasirinkite aukštesnį planą.",
  },
  ar: {
    invitationAccounts: { employer: "حساب صاحب عمل", recruitment_company: "حساب شركة استقدام", staffing_company: "حساب شركة توريد عمالة" },
    companyTypeCannotJoin: "هذه الدعوة لنوع من حسابات الشركات يختلف عن نوع حسابك. استخدم بريدًا إلكترونيًا مختلفًا.",
    workerCannotJoin: {
      employer: "لا يمكن قبول هذه الدعوة إلا بحساب صاحب عمل. استخدم بريدًا إلكترونيًا مختلفًا.",
      recruitment_company: "لا يمكن قبول هذه الدعوة إلا بحساب شركة استقدام. استخدم بريدًا إلكترونيًا مختلفًا.",
      staffing_company: "لا يمكن قبول هذه الدعوة إلا بحساب شركة توريد عمالة. استخدم بريدًا إلكترونيًا مختلفًا.",
    },
    chooseRole: "اختر دورًا.",
    chooseOwner: "اختر من سيصبح المالك.",
    memberLimit: (limit: number) => `الحد الأقصى لأعضاء الفريق في باقتك: ${limit}. قم بترقية الباقة لدعوة المزيد.`,
    memberLimitReached: "بلغت باقتك الحد الأقصى لأعضاء الفريق. قم بترقية الباقة لدعوة المزيد.",
  },
  pl: {
    invitationAccounts: { employer: "konto pracodawcy", recruitment_company: "konto agencji rekrutacyjnej", staffing_company: "konto agencji pracy tymczasowej" },
    companyTypeCannotJoin: "To zaproszenie dotyczy innego rodzaju konta firmowego niż twoje. Użyj innego adresu e-mail.",
    workerCannotJoin: {
      employer: "To zaproszenie może przyjąć tylko konto pracodawcy. Użyj innego adresu e-mail.",
      recruitment_company: "To zaproszenie może przyjąć tylko konto agencji rekrutacyjnej. Użyj innego adresu e-mail.",
      staffing_company: "To zaproszenie może przyjąć tylko konto agencji pracy tymczasowej. Użyj innego adresu e-mail.",
    },
    chooseRole: "Wybierz rolę.",
    chooseOwner: "Wybierz, kto zostanie właścicielem.",
    memberLimit: (limit: number) => `Limit członków zespołu w twoim planie: ${limit}. Zmień plan na wyższy, aby zaprosić więcej osób.`,
    memberLimitReached: "Osiągnięto limit członków zespołu w twoim planie. Zmień plan na wyższy, aby zaprosić więcej osób.",
  },
  cs: {
    invitationAccounts: { employer: "účet zaměstnavatele", recruitment_company: "účet náborové společnosti", staffing_company: "účet agentury práce" },
    companyTypeCannotJoin: "Tato pozvánka je určena pro jiný typ firemního účtu, než máte vy. Použijte jinou e-mailovou adresu.",
    workerCannotJoin: {
      employer: "Tuto pozvánku může přijmout pouze účet zaměstnavatele. Použijte jinou e-mailovou adresu.",
      recruitment_company: "Tuto pozvánku může přijmout pouze účet náborové společnosti. Použijte jinou e-mailovou adresu.",
      staffing_company: "Tuto pozvánku může přijmout pouze účet agentury práce. Použijte jinou e-mailovou adresu.",
    },
    chooseRole: "Vyberte roli.",
    chooseOwner: "Vyberte, kdo se stane vlastníkem.",
    memberLimit: (limit: number) => `Maximální počet členů týmu ve vašem tarifu: ${limit}. Chcete-li pozvat další, přejděte na vyšší tarif.`,
    memberLimitReached: "Dosáhli jste limitu členů týmu ve vašem tarifu. Chcete-li pozvat další, přejděte na vyšší tarif.",
  },
  de: {
    invitationAccounts: { employer: "ein Arbeitgeberkonto", recruitment_company: "ein Konto als Personalvermittler", staffing_company: "ein Konto als Zeitarbeitsunternehmen" },
    companyTypeCannotJoin: "Diese Einladung gilt für eine andere Art von Unternehmenskonto als Ihres. Verwenden Sie eine andere E-Mail-Adresse.",
    workerCannotJoin: {
      employer: "Diese Einladung kann nur mit einem Arbeitgeberkonto angenommen werden. Verwenden Sie eine andere E-Mail-Adresse.",
      recruitment_company: "Diese Einladung kann nur mit dem Konto eines Personalvermittlers angenommen werden. Verwenden Sie eine andere E-Mail-Adresse.",
      staffing_company:
        "Diese Einladung kann nur mit dem Konto eines Zeitarbeitsunternehmens angenommen werden. Verwenden Sie eine andere E-Mail-Adresse.",
    },
    chooseRole: "Wählen Sie eine Rolle.",
    chooseOwner: "Wählen Sie, wer Inhaber wird.",
    memberLimit: (limit: number) =>
      `Ihr Tarif erlaubt ${limit} ${plural("de", limit, { one: "Teammitglied", other: "Teammitglieder" })}. Upgraden Sie Ihren Tarif, um weitere einzuladen.`,
    memberLimitReached: "Das Limit an Teammitgliedern Ihres Tarifs ist erreicht. Upgraden Sie Ihren Tarif, um weitere einzuladen.",
  },
});
