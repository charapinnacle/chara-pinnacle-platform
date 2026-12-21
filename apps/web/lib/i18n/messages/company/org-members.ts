import { defineMessages } from "@/lib/i18n/messages";

// The team page and the invitations shown to a person who already has a company account.
export const orgMembersMessages = defineMessages({
  en: {
    title: "Team",
    teamMember: "Team member",
    aTeamMember: "a team member",
    notRequired: "Not required",
    enrolled: "Enrolled",
    notEnrolled: "Not enrolled",
    askedToBecomeOwner: (from: string, organization: string, date: string) =>
      `${from} asked you to become the owner of ${organization}. If you confirm, you become the owner and they become an administrator. This request expires on ${date}.`,
    waitingFor: (name: string, date: string) =>
      `Waiting for ${name} to confirm becoming the owner. This request expires on ${date}.`,
    onlyMemberTitle: "You are the only member",
    onlyMemberPartner: "Invite colleagues to keep your workforce profile, listings and licences up to date with you.",
    onlyMemberEmployer: "Invite colleagues to work on vacancies and applicants with you.",
    members: "Members",
    twoStep: "Two-step verification",
    showMore: "Show more members",
    backToFirst: "Back to the first members",
    invitations: "Invitations",
    expired: "Expired",
    pendingExpires: (date: string) => `Pending, expires on ${date}`,
    noLongerValid: "No longer valid, the person who sent it left or changed role",
    ownership: "Ownership",
    ownershipIntro: "There is always exactly one owner. To hand the role over, choose a member who then has to confirm.",
    teamInvitations: "Team invitations",
    invitedAs: {
      admin: (organization: string, date: string) =>
        `<strong>${organization}</strong> invited you to join its team as administrator. The invitation is valid until ${date}.`,
      member: (organization: string, date: string) =>
        `<strong>${organization}</strong> invited you to join its team as member. The invitation is valid until ${date}.`,
    },
  },
  lt: {
    title: "Komanda",
    teamMember: "Komandos narys",
    aTeamMember: "komandos narys",
    notRequired: "Nebūtina",
    enrolled: "Įjungta",
    notEnrolled: "Neįjungta",
    askedToBecomeOwner: (from: string, organization: string, date: string) =>
      `${from} prašo jūsų tapti organizacijos „${organization}“ savininku. Jei patvirtinsite, tapsite savininku, o šis asmuo – administratoriumi. Prašymas galioja iki ${date}.`,
    waitingFor: (name: string, date: string) =>
      `Laukiama, kol ${name} patvirtins, kad tampa savininku. Prašymas galioja iki ${date}.`,
    onlyMemberTitle: "Esate vienintelis narys",
    onlyMemberPartner: "Pakvieskite kolegas, kad kartu su jumis atnaujintų darbuotojų profilį, skelbimus ir licencijas.",
    onlyMemberEmployer: "Pakvieskite kolegas kartu su jumis tvarkyti laisvas darbo vietas ir kandidatus.",
    members: "Nariai",
    twoStep: "Dviejų veiksmų patvirtinimas",
    showMore: "Rodyti daugiau narių",
    backToFirst: "Grįžti į pirmuosius narius",
    invitations: "Kvietimai",
    expired: "Nebegalioja",
    pendingExpires: (date: string) => `Laukia atsakymo, galioja iki ${date}`,
    noLongerValid: "Nebegalioja: jį išsiuntęs asmuo išėjo arba pakeitė vaidmenį",
    ownership: "Savininko teisės",
    ownershipIntro: "Savininkas visada yra tik vienas. Norėdami perduoti šį vaidmenį, pasirinkite narį, kuris turės tai patvirtinti.",
    teamInvitations: "Kvietimai į komandas",
    invitedAs: {
      admin: (organization: string, date: string) =>
        `Organizacija <strong>${organization}</strong> kviečia jus prisijungti prie savo komandos administratoriaus vaidmeniu. Kvietimas galioja iki ${date}.`,
      member: (organization: string, date: string) =>
        `Organizacija <strong>${organization}</strong> kviečia jus prisijungti prie savo komandos nario vaidmeniu. Kvietimas galioja iki ${date}.`,
    },
  },
  ar: {
    title: "الفريق",
    teamMember: "عضو في الفريق",
    aTeamMember: "عضو في الفريق",
    notRequired: "غير مطلوب",
    enrolled: "مفعّل",
    notEnrolled: "غير مفعّل",
    askedToBecomeOwner: (from: string, organization: string, date: string) =>
      `طلب منك ${from} أن تصبح مالك ${organization}. إذا أكدت، فستصبح المالك ويصبح هو مسؤولًا. ينتهي هذا الطلب في ${date}.`,
    waitingFor: (name: string, date: string) => `بانتظار أن يؤكد ${name} توليه الملكية. ينتهي هذا الطلب في ${date}.`,
    onlyMemberTitle: "أنت العضو الوحيد",
    onlyMemberPartner: "ادعُ زملاءك ليحدّثوا معك ملف القوى العاملة والإعلانات والتراخيص.",
    onlyMemberEmployer: "ادعُ زملاءك ليعملوا معك على الوظائف الشاغرة والمتقدمين.",
    members: "الأعضاء",
    twoStep: "التحقق بخطوتين",
    showMore: "عرض المزيد من الأعضاء",
    backToFirst: "العودة إلى أول الأعضاء",
    invitations: "الدعوات",
    expired: "منتهية",
    pendingExpires: (date: string) => `قيد الانتظار، تنتهي في ${date}`,
    noLongerValid: "لم تعد صالحة، فقد غادر مرسلها أو تغيّر دوره",
    ownership: "الملكية",
    ownershipIntro: "يوجد دائمًا مالك واحد فقط. لنقل هذا الدور، اختر عضوًا يجب عليه بعد ذلك التأكيد.",
    teamInvitations: "دعوات الانضمام إلى الفرق",
    invitedAs: {
      admin: (organization: string, date: string) =>
        `دعتك <strong>${organization}</strong> للانضمام إلى فريقها بصفة مسؤول. الدعوة صالحة حتى ${date}.`,
      member: (organization: string, date: string) =>
        `دعتك <strong>${organization}</strong> للانضمام إلى فريقها بصفة عضو. الدعوة صالحة حتى ${date}.`,
    },
  },
  pl: {
    title: "Zespół",
    teamMember: "Członek zespołu",
    aTeamMember: "członek zespołu",
    notRequired: "Niewymagana",
    enrolled: "Włączona",
    notEnrolled: "Niewłączona",
    askedToBecomeOwner: (from: string, organization: string, date: string) =>
      `${from} prosi cię o przejęcie roli właściciela organizacji „${organization}”. Jeśli potwierdzisz, zostaniesz właścicielem, a ta osoba administratorem. Prośba wygasa ${date}.`,
    waitingFor: (name: string, date: string) =>
      `Oczekiwanie na potwierdzenie przejęcia roli właściciela: ${name}. Prośba wygasa ${date}.`,
    onlyMemberTitle: "Jesteś jedynym członkiem",
    onlyMemberPartner: "Zaproś współpracowników, aby razem z tobą aktualizowali profil kadrowy, ogłoszenia i licencje.",
    onlyMemberEmployer: "Zaproś współpracowników do wspólnej pracy nad ofertami pracy i kandydatami.",
    members: "Członkowie",
    twoStep: "Weryfikacja dwuetapowa",
    showMore: "Pokaż więcej członków",
    backToFirst: "Wróć do pierwszych członków",
    invitations: "Zaproszenia",
    expired: "Wygasło",
    pendingExpires: (date: string) => `Oczekuje, wygasa ${date}`,
    noLongerValid: "Nieważne: osoba, która je wysłała, odeszła lub zmieniła rolę",
    ownership: "Własność",
    ownershipIntro: "Właściciel jest zawsze dokładnie jeden. Aby przekazać tę rolę, wybierz członka, który musi to potwierdzić.",
    teamInvitations: "Zaproszenia do zespołów",
    invitedAs: {
      admin: (organization: string, date: string) =>
        `Organizacja <strong>${organization}</strong> zaprasza cię do swojego zespołu w roli administratora. Zaproszenie jest ważne do ${date}.`,
      member: (organization: string, date: string) =>
        `Organizacja <strong>${organization}</strong> zaprasza cię do swojego zespołu w roli członka. Zaproszenie jest ważne do ${date}.`,
    },
  },
  cs: {
    title: "Tým",
    teamMember: "Člen týmu",
    aTeamMember: "člen týmu",
    notRequired: "Nevyžaduje se",
    enrolled: "Zapnuto",
    notEnrolled: "Nezapnuto",
    askedToBecomeOwner: (from: string, organization: string, date: string) =>
      `${from} vás žádá, abyste se stali vlastníkem organizace „${organization}“. Pokud to potvrdíte, stanete se vlastníkem a tato osoba správcem. Žádost platí do ${date}.`,
    waitingFor: (name: string, date: string) =>
      `Čeká se na potvrzení převzetí vlastnictví: ${name}. Žádost platí do ${date}.`,
    onlyMemberTitle: "Jste jediný člen",
    onlyMemberPartner: "Pozvěte kolegy, aby s vámi udržovali aktuální profil pracovníků, nabídky a licence.",
    onlyMemberEmployer: "Pozvěte kolegy, aby s vámi pracovali na pracovních nabídkách a uchazečích.",
    members: "Členové",
    twoStep: "Dvoufázové ověření",
    showMore: "Zobrazit další členy",
    backToFirst: "Zpět na první členy",
    invitations: "Pozvánky",
    expired: "Vypršela",
    pendingExpires: (date: string) => `Čeká na přijetí, platí do ${date}`,
    noLongerValid: "Již neplatí: odesílatel odešel nebo změnil roli",
    ownership: "Vlastnictví",
    ownershipIntro: "Vlastník je vždy právě jeden. Chcete-li roli předat, vyberte člena, který ji pak musí potvrdit.",
    teamInvitations: "Pozvánky do týmů",
    invitedAs: {
      admin: (organization: string, date: string) =>
        `Organizace <strong>${organization}</strong> vás zve do svého týmu v roli správce. Pozvánka platí do ${date}.`,
      member: (organization: string, date: string) =>
        `Organizace <strong>${organization}</strong> vás zve do svého týmu v roli člena. Pozvánka platí do ${date}.`,
    },
  },
  de: {
    title: "Team",
    teamMember: "Teammitglied",
    aTeamMember: "ein Teammitglied",
    notRequired: "Nicht erforderlich",
    enrolled: "Eingerichtet",
    notEnrolled: "Nicht eingerichtet",
    askedToBecomeOwner: (from: string, organization: string, date: string) =>
      `${from} bittet Sie, Inhaber von ${organization} zu werden. Wenn Sie bestätigen, werden Sie Inhaber und diese Person wird Administrator. Die Anfrage läuft am ${date} ab.`,
    waitingFor: (name: string, date: string) =>
      `Warten auf die Bestätigung durch ${name}, die Inhaberschaft zu übernehmen. Die Anfrage läuft am ${date} ab.`,
    onlyMemberTitle: "Sie sind das einzige Mitglied",
    onlyMemberPartner: "Laden Sie Kollegen ein, um Ihr Personalprofil, Ihre Einträge und Lizenzen gemeinsam aktuell zu halten.",
    onlyMemberEmployer: "Laden Sie Kollegen ein, um gemeinsam an Stellenangeboten und Bewerbern zu arbeiten.",
    members: "Mitglieder",
    twoStep: "Zwei-Schritt-Verifizierung",
    showMore: "Weitere Mitglieder anzeigen",
    backToFirst: "Zurück zu den ersten Mitgliedern",
    invitations: "Einladungen",
    expired: "Abgelaufen",
    pendingExpires: (date: string) => `Ausstehend, gültig bis ${date}`,
    noLongerValid: "Nicht mehr gültig, die Person, die sie gesendet hat, ist gegangen oder hat die Rolle gewechselt",
    ownership: "Inhaberschaft",
    ownershipIntro: "Es gibt immer genau einen Inhaber. Um die Rolle abzugeben, wählen Sie ein Mitglied, das dann bestätigen muss.",
    teamInvitations: "Teameinladungen",
    invitedAs: {
      admin: (organization: string, date: string) =>
        `<strong>${organization}</strong> lädt Sie ein, dem Team als Administrator beizutreten. Die Einladung ist bis ${date} gültig.`,
      member: (organization: string, date: string) =>
        `<strong>${organization}</strong> lädt Sie ein, dem Team als Mitglied beizutreten. Die Einladung ist bis ${date} gültig.`,
    },
  },
});
