import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/partners-ranking.lt";
import ar from "#translations/public/partners-ranking.ar";
import pl from "#translations/public/partners-ranking.pl";
import cs from "#translations/public/partners-ranking.cs";
import de from "#translations/public/partners-ranking.de";

// The sentences of the ranking page that the pages of the job orders, Find Employers and Find Workers repeat under "How
// results are ordered". The English texts are those of lib/partners/ranking.ts, which the ranking page and its test read.
export const en = {
  jobOrders: {
    details:
      "Every listed company sees every job order, in the same order. It sees the full job order when it serves one of the job order's destination countries, lists one of its occupations and its plan includes job orders; otherwise it sees only the title, the destination and the number of workers, with what it is missing. This decides how much a company sees, never the order.",
    payment: "No employer can pay to place a job order higher, and the plan of the company looking never changes the order.",
  },
  findEmployers: {
    order:
      "The latest activity of each result comes first: for an employer, the newest publication of a job order or of a vacancy on its public page; for a job order listed on its own, its publication.",
    payment: "No employer can pay to appear higher, and the plan of the company searching decides only which filters it can use, never the order.",
  },
  findWorkers: {
    score:
      "The match score: one point for each field your keyword is found in (the occupation, the headline, the skills), and one point for each of the skills you chose that the worker lists. Without a keyword or skills, every worker scores the same.",
    updated: "The last time the worker changed a field their card shows, most recent first.",
    never:
      "No characteristic such as gender, age, nationality, religion or health is a filter or counts in the order. Whether your organisation pays, and its plan, decide only which filters it can use, never the order; workers never pay.",
  },
};

export const partnersRankingMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partners-ranking.lt"),
  ar: () => import("./partners-ranking.ar"),
  pl: () => import("./partners-ranking.pl"),
  cs: () => import("./partners-ranking.cs"),
  de: () => import("./partners-ranking.de"),
});
