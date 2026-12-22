import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./suspended";

export default {
  applicantsTitle: "Kandydaci",
  seeDecision: "Zobacz decyzję i odwołaj się",
  subjects: {
    applicants: "Ta organizacja jest zawieszona, więc jej kandydaci są niedostępni.",
    "job orders": "Ta organizacja jest zawieszona, więc jej zlecenia są niedostępne.",
    details: "Ta organizacja jest zawieszona, więc jej dane są niedostępne.",
    matches: "Ta organizacja jest zawieszona, więc jej dopasowania są niedostępne.",
    responses: "Ta organizacja jest zawieszona, więc jej odpowiedzi są niedostępne.",
    "saved partners": "Ta organizacja jest zawieszona, więc jej zapisani partnerzy są niedostępni.",
    "workforce requirements": "Ta organizacja jest zawieszona, więc jej zapotrzebowania kadrowe są niedostępne.",
    "candidate submissions": "Ta organizacja jest zawieszona, więc jej zgłoszenia kandydatów są niedostępne.",
    "team members": "Ta organizacja jest zawieszona, więc członkowie jej zespołu są niedostępni.",
    vacancies: "Ta organizacja jest zawieszona, więc jej oferty pracy są niedostępne.",
    analytics: "Ta organizacja jest zawieszona, więc jej analityka jest niedostępna.",
    invitations: "Ta organizacja jest zawieszona, więc jej zaproszenia są niedostępne.",
    figures: "Ta organizacja jest zawieszona, więc jej dane liczbowe są niedostępne.",
    "worker search": "Ta organizacja jest zawieszona, więc nie może wyszukiwać pracowników.",
    "employer search": "Ta organizacja jest zawieszona, więc nie może wyszukiwać pracodawców.",
  },
  noAccessTitle: "Brak dostępu",
  noAccessHeading: "Nie masz dostępu do tej strony",
  noAccessDescription: "Twoje konto nie ma roli wymaganej na tej stronie.",
  backToDashboard: "Wróć do pulpitu",
  suspendedTitle: "Konto zawieszone",
  suspendedHeading: "Twoje konto jest zawieszone",
  suspendedDescription: "Powody i sposób odpowiedzi znajdziesz w wysłanej do Ciebie wiadomości e-mail.",
} satisfies Translation<typeof en>;
