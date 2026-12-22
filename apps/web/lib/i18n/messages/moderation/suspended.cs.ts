import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./suspended";

export default {
  applicantsTitle: "Uchazeči",
  seeDecision: "Zobrazit rozhodnutí a odvolat se",
  subjects: {
    applicants: "Tato organizace je pozastavena, takže její uchazeči nejsou k dispozici.",
    "job orders": "Tato organizace je pozastavena, takže její zakázky nejsou k dispozici.",
    details: "Tato organizace je pozastavena, takže její údaje nejsou k dispozici.",
    matches: "Tato organizace je pozastavena, takže její shody nejsou k dispozici.",
    responses: "Tato organizace je pozastavena, takže její odpovědi nejsou k dispozici.",
    "saved partners": "Tato organizace je pozastavena, takže její uložení partneři nejsou k dispozici.",
    "workforce requirements": "Tato organizace je pozastavena, takže její požadavky na pracovní sílu nejsou k dispozici.",
    "candidate submissions": "Tato organizace je pozastavena, takže její předložení kandidátů nejsou k dispozici.",
    "team members": "Tato organizace je pozastavena, takže členové jejího týmu nejsou k dispozici.",
    vacancies: "Tato organizace je pozastavena, takže její nabídky práce nejsou k dispozici.",
    analytics: "Tato organizace je pozastavena, takže její analytika není k dispozici.",
    invitations: "Tato organizace je pozastavena, takže její pozvánky nejsou k dispozici.",
    figures: "Tato organizace je pozastavena, takže její údaje nejsou k dispozici.",
    "worker search": "Tato organizace je pozastavena, takže nemůže hledat pracovníky.",
    "employer search": "Tato organizace je pozastavena, takže nemůže hledat zaměstnavatele.",
  },
  noAccessTitle: "Bez přístupu",
  noAccessHeading: "K této stránce nemáte přístup",
  noAccessDescription: "Váš účet nemá roli, kterou tato stránka vyžaduje.",
  backToDashboard: "Zpět na přehled",
  suspendedTitle: "Účet pozastaven",
  suspendedHeading: "Váš účet je pozastaven",
  suspendedDescription: "Důvody a postup, jak reagovat, najdete v e-mailu, který jsme vám poslali.",
} satisfies Translation<typeof en>;
