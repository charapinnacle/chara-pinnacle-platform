import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./suspended";

export default {
  applicantsTitle: "Kandidatai",
  seeDecision: "Peržiūrėti sprendimą ir jį apskųsti",
  subjects: {
    applicants: "Ši organizacija sustabdyta, todėl jos kandidatai nepasiekiami.",
    "job orders": "Ši organizacija sustabdyta, todėl jos užsakymai nepasiekiami.",
    details: "Ši organizacija sustabdyta, todėl jos duomenys nepasiekiami.",
    matches: "Ši organizacija sustabdyta, todėl jos atitikmenys nepasiekiami.",
    responses: "Ši organizacija sustabdyta, todėl jos atsakymai nepasiekiami.",
    "saved partners": "Ši organizacija sustabdyta, todėl jos išsaugoti partneriai nepasiekiami.",
    "workforce requirements": "Ši organizacija sustabdyta, todėl jos darbuotojų poreikiai nepasiekiami.",
    "candidate submissions": "Ši organizacija sustabdyta, todėl jos pateikti kandidatai nepasiekiami.",
    "team members": "Ši organizacija sustabdyta, todėl jos komandos nariai nepasiekiami.",
    vacancies: "Ši organizacija sustabdyta, todėl jos darbo skelbimai nepasiekiami.",
    analytics: "Ši organizacija sustabdyta, todėl jos analitika nepasiekiama.",
    invitations: "Ši organizacija sustabdyta, todėl jos kvietimai nepasiekiami.",
    figures: "Ši organizacija sustabdyta, todėl jos skaičiai nepasiekiami.",
    "worker search": "Ši organizacija sustabdyta, todėl ji negali ieškoti darbuotojų.",
    "employer search": "Ši organizacija sustabdyta, todėl ji negali ieškoti darbdavių.",
  },
  noAccessTitle: "Prieigos nėra",
  noAccessHeading: "Neturite prieigos prie šio puslapio",
  noAccessDescription: "Jūsų paskyra neturi šiam puslapiui reikalingo vaidmens.",
  backToDashboard: "Grįžti į savo skydelį",
  suspendedTitle: "Paskyra sustabdyta",
  suspendedHeading: "Jūsų paskyra sustabdyta",
  suspendedDescription: "Priežastis ir kaip atsakyti rasite mūsų atsiųstame el. laiške.",
} satisfies Translation<typeof en>;
