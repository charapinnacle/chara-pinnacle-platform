import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-pages";

export default {
  vacancies: "Oferty pracy",
  vacancy: "Oferta pracy",
  newVacancy: "Nowa oferta pracy",
  editVacancy: "Edytuj ofertę",
  preview: "Podgląd",
  edit: "Edytuj",
  createVacancy: "Utwórz ofertę",
  noStatus: {
    draft: "Brak wersji roboczych ofert",
    open: "Brak otwartych ofert",
    paused: "Brak wstrzymanych ofert",
    closed: "Brak zamkniętych ofert",
    filled: "Brak obsadzonych ofert",
  },
  showAll: "Pokaż wszystkie oferty",
  noneYet: "Nie ma jeszcze ofert pracy",
  noneYetManager: "Utwórz pierwszą ofertę jako wersję roboczą i obejrzyj jej podgląd, zanim stanie się publiczna.",
  noneYetMember: "Oferty pracy twojej firmy tworzy właściciel lub administrator.",
  howToAppeal: "Jak się odwołać",
  showMore: "Pokaż więcej ofert",
  backToNewest: "Wróć do najnowszych ofert",
  hidden: "Nasi moderatorzy ukryli tę ofertę, więc nie jest publiczna. Właściciel i administratorzy otrzymali uzasadnienie e-mailem.",
  appealRoute: "Aby się odwołać, postępuj zgodnie z opisem na stronie <link>Procedura skarg i sporów</link>.",
  seeDecision: "Zobacz decyzję i odwołaj się",
  editTheVacancy: "Edytuj ofertę pracy",
  applicants: "Kandydaci",
  previewAsCandidates: "Podgląd z perspektywy kandydatów",
  editDescription: (title: string, status: string) => `${title}. Status: ${status}. Zapisanie nie zmienia statusu.`,
  editDescriptionPublic: (title: string, status: string) =>
    `${title}. Status: ${status}. Zapisanie nie zmienia statusu, a strona publiczna od razu pokazuje zmiany.`,
  filledFinal: "Ta oferta jest obsadzona. Obsadzona oferta jest ostateczna, więc nie można już jej zmienić.",
  hiddenEdit:
    "Nasi moderatorzy ukryli tę ofertę. Zapisanie zmian nie przywróci jej publikacji; aby się odwołać, postępuj zgodnie z opisem na stronie <link>Procedura skarg i sporów</link>.",
  hiddenEditDecision:
    "Nasi moderatorzy ukryli tę ofertę. Zapisanie zmian nie przywróci jej publikacji; aby się odwołać, <link>zobacz decyzję i odwołaj się</link>.",
  cancelBack: "Anuluj i wróć do oferty",
  goBack: "Wróć do oferty",
  previewNotPublic: "Podgląd - niepubliczna",
  newDescription: (name: string) => `${name}. Oferta zostanie zapisana jako wersja robocza i nie będzie publiczna.`,
} satisfies Translation<typeof en>;
