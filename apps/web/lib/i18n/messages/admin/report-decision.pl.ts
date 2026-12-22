import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./report-decision";

export default {
  words: {
    in_review: {
      open: "Oznacz jako rozpatrywane",
      title: "Przejmij zgłoszenie do rozpatrzenia",
      confirm: "Oznacz jako rozpatrywane",
      done: "Zgłoszenie jest rozpatrywane",
    },
    actioned: {
      open: "Oznacz jako załatwione",
      title: "Oznacz zgłoszenie jako załatwione",
      confirm: "Oznacz jako załatwione",
      done: "Zgłoszenie oznaczono jako załatwione",
    },
    dismissed: { open: "Odrzuć", title: "Odrzuć zgłoszenie", confirm: "Odrzuć zgłoszenie", done: "Zgłoszenie odrzucono" },
    hide: { open: "Ukryj", title: "Ukryj", confirm: "Ukryj", done: "Ukryto. Zgłoszenie jest załatwione" },
    hide_in_effect: {
      open: "Ukryj (już ukryte)",
      title: "Zamknij zgłoszenie: już ukryte",
      confirm: "Zamknij jako załatwione",
      done: "Zgłoszenie jest załatwione. Element był już ukryty",
    },
    suspend_organization: {
      open: "Zawieś organizację",
      title: "Zawieś organizację",
      confirm: "Zawieś organizację",
      done: "Organizacja jest zawieszona. Zgłoszenie jest załatwione",
    },
    suspend_in_effect: {
      open: "Zawieś organizację (już zawieszona)",
      title: "Zamknij zgłoszenie: już zawieszona",
      confirm: "Zamknij jako załatwione",
      done: "Zgłoszenie jest załatwione. Organizacja była już zawieszona",
    },
    dismiss: { open: "Odrzuć", title: "Odrzuć zgłoszenie", confirm: "Odrzuć zgłoszenie", done: "Zgłoszenie odrzucono" },
  },
  inReviewAudience: "Ten tekst zostaje w dzienniku audytu; zgłaszający go nie widzi.",
  affectedAudience: "Ten tekst otrzymają właściciel i administratorzy organizacji wraz z informacją o możliwości odwołania.",
  reporterReads: (reference: string) => `Zgłaszający przeczyta go wraz z wynikiem w sekcji Moje zgłoszenia (${reference}).`,
  reporterVisitor: "Zgłaszający nie ma konta, więc tekst zostaje tylko w rejestrze.",
  reasonHint: (counter: string) => `Wymagane, od 10 do 2000 znaków. ${counter}.`,
  reason: "Powód",
  statementOfReasons: "Uzasadnienie",
  note: "Notatka",
  organisation: "Organizacja",
  failure: "Nie zapisano decyzji",
  reported: {
    message: {
      intro:
        "Wiadomość i dziesięć wiadomości wokół niej może przeczytać tylko administrator ds. zaufania i bezpieczeństwa, który przejął to zgłoszenie do rozpatrzenia. Każde otwarcie jest rejestrowane.",
      button: "Pokaż zgłoszoną wiadomość",
      heading: "Zgłoszona wiadomość w rozmowie",
      marker: "Zgłoszona wiadomość",
    },
    contact_request: {
      intro:
        "Prośbę o kontakt może przeczytać tylko administrator ds. zaufania i bezpieczeństwa, który przejął to zgłoszenie do rozpatrzenia. Każde otwarcie jest rejestrowane.",
      button: "Pokaż zgłoszoną prośbę o kontakt",
      heading: "Zgłoszona prośba o kontakt",
      marker: "Zgłoszona prośba o kontakt",
    },
  },
  openFailure: "Nie udało się otworzyć",
  candidate: "Kandydat",
  formerMember: (organization: string) => `Były członek, ${organization}`,
  member: (name: string, organization: string) => `${name}, ${organization}`,
  memberOf: (organization: string) => `Członek organizacji ${organization}`,
  fileFailure: "Nie udało się otworzyć pliku",
  fileOpening: "Plik się otwiera",
  open: "Otwórz",
} satisfies Translation<typeof en>;
