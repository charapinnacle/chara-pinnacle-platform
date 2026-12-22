import { defineMessages } from "@/lib/i18n/messages";

// Save partner and Follow: the toggle buttons on a card, profile or page, and the rows of the saved partners and followed
// companies with their Remove (Unfollow).
export const connectionListMessages = defineMessages({
  en: {
    visitorFollow: "Follow",
    visitorLogInToFollow: "Log in to follow",
    toggle: {
      save: {
        on: "Saved",
        off: "Save partner",
        failure: "Your saved partners were not changed",
        added: (name: string) => `${name} saved`,
        removed: (name: string) => `${name} removed from your saved partners`,
      },
      follow: {
        on: "Following",
        off: "Follow",
        failure: "Your followed companies were not changed",
        added: (name: string) => `You follow ${name}`,
        removed: (name: string) => `You no longer follow ${name}`,
      },
    },
    rows: {
      saved: {
        remove: "Remove",
        at: "Saved",
        failure: "The partner was not removed",
        removed: (name: string) => `${name} removed from your saved partners`,
      },
      following: {
        remove: "Unfollow",
        at: "Followed",
        failure: "The company was not unfollowed",
        removed: (name: string) => `${name} is no longer followed`,
      },
    },
    nothingMore: "Nothing more on this page",
    backToFirst: "Back to the first page",
    nextPage: "Next page",
  },
  lt: {
    visitorFollow: "Sekti",
    visitorLogInToFollow: "Prisijunkite, kad galėtumėte sekti",
    toggle: {
      save: {
        on: "Išsaugota",
        off: "Išsaugoti partnerį",
        failure: "Jūsų išsaugoti partneriai nepakeisti",
        added: (name: string) => `Išsaugota: ${name}`,
        removed: (name: string) => `Pašalinta iš išsaugotų partnerių: ${name}`,
      },
      follow: {
        on: "Sekama",
        off: "Sekti",
        failure: "Jūsų sekamos įmonės nepakeistos",
        added: (name: string) => `Sekate: ${name}`,
        removed: (name: string) => `Nebesekate: ${name}`,
      },
    },
    rows: {
      saved: {
        remove: "Pašalinti",
        at: "Išsaugota",
        failure: "Partnerio pašalinti nepavyko",
        removed: (name: string) => `Pašalinta iš išsaugotų partnerių: ${name}`,
      },
      following: {
        remove: "Nebesekti",
        at: "Sekama nuo",
        failure: "Nepavyko nustoti sekti įmonės",
        removed: (name: string) => `Nebesekama: ${name}`,
      },
    },
    nothingMore: "Šiame puslapyje daugiau nieko nėra",
    backToFirst: "Grįžti į pirmą puslapį",
    nextPage: "Kitas puslapis",
  },
  ar: {
    visitorFollow: "متابعة",
    visitorLogInToFollow: "سجّل الدخول للمتابعة",
    toggle: {
      save: {
        on: "محفوظ",
        off: "حفظ الشريك",
        failure: "لم تتغير قائمة شركائك المحفوظين",
        added: (name: string) => `تم حفظ ${name}`,
        removed: (name: string) => `تمت إزالة ${name} من شركائك المحفوظين`,
      },
      follow: {
        on: "تتابعها",
        off: "متابعة",
        failure: "لم تتغير قائمة الشركات التي تتابعها",
        added: (name: string) => `أنت تتابع ${name}`,
        removed: (name: string) => `لم تعد تتابع ${name}`,
      },
    },
    rows: {
      saved: {
        remove: "إزالة",
        at: "حُفظ في",
        failure: "لم تتم إزالة الشريك",
        removed: (name: string) => `تمت إزالة ${name} من شركائك المحفوظين`,
      },
      following: {
        remove: "إلغاء المتابعة",
        at: "تمت المتابعة في",
        failure: "لم يتم إلغاء متابعة الشركة",
        removed: (name: string) => `لم تعد تتابع ${name}`,
      },
    },
    nothingMore: "لا يوجد المزيد في هذه الصفحة",
    backToFirst: "العودة إلى الصفحة الأولى",
    nextPage: "الصفحة التالية",
  },
  pl: {
    visitorFollow: "Obserwuj",
    visitorLogInToFollow: "Zaloguj się, aby obserwować",
    toggle: {
      save: {
        on: "Zapisano",
        off: "Zapisz partnera",
        failure: "Zapisani partnerzy nie zostali zmienieni",
        added: (name: string) => `Zapisano: ${name}`,
        removed: (name: string) => `Usunięto z zapisanych partnerów: ${name}`,
      },
      follow: {
        on: "Obserwujesz",
        off: "Obserwuj",
        failure: "Obserwowane firmy nie zostały zmienione",
        added: (name: string) => `Obserwujesz: ${name}`,
        removed: (name: string) => `Już nie obserwujesz: ${name}`,
      },
    },
    rows: {
      saved: {
        remove: "Usuń",
        at: "Zapisano",
        failure: "Nie usunięto partnera",
        removed: (name: string) => `Usunięto z zapisanych partnerów: ${name}`,
      },
      following: {
        remove: "Przestań obserwować",
        at: "Obserwujesz od",
        failure: "Nie udało się przestać obserwować firmy",
        removed: (name: string) => `Już nie obserwujesz: ${name}`,
      },
    },
    nothingMore: "Na tej stronie nie ma nic więcej",
    backToFirst: "Wróć do pierwszej strony",
    nextPage: "Następna strona",
  },
  cs: {
    visitorFollow: "Sledovat",
    visitorLogInToFollow: "Přihlaste se a sledujte",
    toggle: {
      save: {
        on: "Uloženo",
        off: "Uložit partnera",
        failure: "Vaši uložení partneři nebyli změněni",
        added: (name: string) => `Uloženo: ${name}`,
        removed: (name: string) => `Odebráno z uložených partnerů: ${name}`,
      },
      follow: {
        on: "Sledujete",
        off: "Sledovat",
        failure: "Sledované společnosti nebyly změněny",
        added: (name: string) => `Sledujete: ${name}`,
        removed: (name: string) => `Již nesledujete: ${name}`,
      },
    },
    rows: {
      saved: {
        remove: "Odebrat",
        at: "Uloženo",
        failure: "Partner nebyl odebrán",
        removed: (name: string) => `Odebráno z uložených partnerů: ${name}`,
      },
      following: {
        remove: "Přestat sledovat",
        at: "Sledováno od",
        failure: "Sledování společnosti se nepodařilo zrušit",
        removed: (name: string) => `Již nesledováno: ${name}`,
      },
    },
    nothingMore: "Na této stránce už nic není",
    backToFirst: "Zpět na první stránku",
    nextPage: "Další stránka",
  },
  de: {
    visitorFollow: "Folgen",
    visitorLogInToFollow: "Anmelden, um zu folgen",
    toggle: {
      save: {
        on: "Gespeichert",
        off: "Partner speichern",
        failure: "Ihre gespeicherten Partner wurden nicht geändert",
        added: (name: string) => `${name} gespeichert`,
        removed: (name: string) => `${name} aus Ihren gespeicherten Partnern entfernt`,
      },
      follow: {
        on: "Sie folgen",
        off: "Folgen",
        failure: "Ihre gefolgten Unternehmen wurden nicht geändert",
        added: (name: string) => `Sie folgen ${name}`,
        removed: (name: string) => `Sie folgen ${name} nicht mehr`,
      },
    },
    rows: {
      saved: {
        remove: "Entfernen",
        at: "Gespeichert am",
        failure: "Der Partner wurde nicht entfernt",
        removed: (name: string) => `${name} aus Ihren gespeicherten Partnern entfernt`,
      },
      following: {
        remove: "Nicht mehr folgen",
        at: "Gefolgt seit",
        failure: "Sie folgen dem Unternehmen weiterhin",
        removed: (name: string) => `Sie folgen ${name} nicht mehr`,
      },
    },
    nothingMore: "Auf dieser Seite gibt es nichts mehr",
    backToFirst: "Zurück zur ersten Seite",
    nextPage: "Nächste Seite",
  },
});
