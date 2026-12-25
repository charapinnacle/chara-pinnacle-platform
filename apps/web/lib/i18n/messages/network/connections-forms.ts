import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/connections-forms.lt";
import ar from "#translations/network/connections-forms.ar";
import pl from "#translations/network/connections-forms.pl";
import cs from "#translations/network/connections-forms.cs";
import de from "#translations/network/connections-forms.de";

// The dialogs of the connection actions: Invite to job (to a worker), Send inquiry and Request workforce (to a partner).
export const en = {
  cancel: "Cancel",
  messageOptional: "Message (optional)",
  invite: {
    button: "Invite to job",
    buttonLabel: (worker: string) => `Invite to job: ${worker}`,
    title: "Invite to apply to a vacancy",
    failure: "The invitation was not sent",
    sentTitle: "Invitation sent",
    sentDescription: "The worker can apply from the conversation.",
    intro: "The worker sees the vacancy with an Apply button. Applying works as for any vacancy: the worker chooses what to share.",
    vacancy: "Vacancy",
    vacancyPlaceholder: "Select an open vacancy",
    submit: "Send invitation",
  },
  inquiry: {
    button: "Send inquiry",
    to: (partner: string) => ` to ${partner}`,
    title: (partner: string) => `Send an inquiry to ${partner}`,
    failure: "The inquiry was not sent",
    sentTitle: "Inquiry sent",
    sentDescription: (partner: string) => `${partner} can reply in the conversation.`,
    openConversation: (partner: string) => `Open the conversation with ${partner}`,
    intro: (partner: string, sender: string) =>
      `${partner} sees ${sender}'s name and your inquiry, and answers in a conversation. An inquiry counts as one message of your plan.`,
    yourInquiry: "Your inquiry",
    submit: "Send inquiry",
  },
  workforce: {
    button: "Request workforce",
    from: (partner: string) => ` from ${partner}`,
    title: (partner: string) => `Request workforce from ${partner}`,
    failure: "The workforce request was not sent",
    sentTitle: "Workforce request sent",
    sentDescription: "A draft requirement was created. Complete and publish it so the partner can respond.",
    intro: (partner: string) =>
      `${partner} is invited to a private draft requirement with these details and sees your organisation's name. It can reply in the conversation and responds once you publish the requirement.`,
    occupation: "Occupation",
    occupationPlaceholder: "Select an occupation",
    noOccupation: "No matching occupation",
    quantity: "Number of workers",
    destination: "Country of work",
    destinationPlaceholder: "Select a country",
    noCountry: "No matching country",
    city: "City or region",
    cityPlaceholder: "Type a city or region",
    noSuggestion: "No suggestion",
    startDate: "Start date",
    submit: "Send request",
  },
};

export const connectionFormsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./connections-forms.lt"),
  ar: () => import("./connections-forms.ar"),
  pl: () => import("./connections-forms.pl"),
  cs: () => import("./connections-forms.cs"),
  de: () => import("./connections-forms.de"),
});
