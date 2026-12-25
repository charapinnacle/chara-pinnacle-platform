import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/request-workers.lt";
import ar from "#translations/network/request-workers.ar";
import pl from "#translations/network/request-workers.pl";
import cs from "#translations/network/request-workers.cs";
import de from "#translations/network/request-workers.de";

// The public Request Workers page: how an employer asks a staffing company for workers, and the fair recruitment it keeps to.
export const en = {
  title: "Request workers",
  lead: "Employers ask a staffing company for workers in one request: the occupation, how many workers, where and from when. The staffing company answers in a conversation on the platform.",
  howHeading: "How a request works",
  steps: [
    "Open the profile of a staffing company, or of a recruitment company that offers staffing.",
    "Choose Request workforce and fill in the occupation, the number of workers, the country and city, and the start date.",
    "The platform saves a private draft requirement and invites the company to it. You complete and publish it when ready.",
    "The company replies in the conversation, and responds with its offer once the requirement is published.",
  ],
  who: "Owners and administrators of an employer on a paid plan send requests. Each request counts as one message of the plan.",
  findStaffing: "Find staffing partners",
  fairHeading: "Fair recruitment",
  fair: "Workers never pay recruitment fees or related costs. Staffing companies on the platform committed to this, and requests never ask for gender, age, nationality or other personal characteristics.",
};

export const requestWorkersMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./request-workers.lt"),
  ar: () => import("./request-workers.ar"),
  pl: () => import("./request-workers.pl"),
  cs: () => import("./request-workers.cs"),
  de: () => import("./request-workers.de"),
});
