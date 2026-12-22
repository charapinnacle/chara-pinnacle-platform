import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/public/jobs-lifecycle.lt";
import ar from "#translations/public/jobs-lifecycle.ar";
import pl from "#translations/public/jobs-lifecycle.pl";
import cs from "#translations/public/jobs-lifecycle.cs";
import de from "#translations/public/jobs-lifecycle.de";

// The changes of status an employer can make to a vacancy, with their confirmations, and the notes about a vacancy open
// for long, applications still in progress and the city a vacancy needs before it is published.
export const en = {
  publish: { label: "Publish", done: "The vacancy is published" },
  reopen: { label: "Reopen", done: "The vacancy is open again" },
  pause: { label: "Pause", done: "The vacancy is paused" },
  close: {
    label: "Close",
    done: "The vacancy is closed",
    confirm: {
      title: "Close this vacancy?",
      body: "It leaves the public pages at once and takes no new applications. You can reopen it later.",
      button: "Close vacancy",
    },
  },
  fill: {
    label: "Mark as filled",
    done: "The vacancy is marked as filled",
    confirm: {
      title: "Mark this vacancy as filled?",
      body: "This is final. A filled vacancy cannot be changed again, and it leaves the public pages at once.",
      button: "Mark as filled",
    },
  },
  staleOpen: (days: number) => `Open for more than ${days} days`,
  inProgress: (count: number) =>
    plural("en", count, { one: "1 application is still in progress", other: `${count} applications are still in progress` }),
  cityBeforePublishing: "Enter the city before publishing.",
  cityOfVacancy: "Enter the city of the vacancy.",
};

export const jobLifecycleMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-lifecycle.lt"),
  ar: () => import("./jobs-lifecycle.ar"),
  pl: () => import("./jobs-lifecycle.pl"),
  cs: () => import("./jobs-lifecycle.cs"),
  de: () => import("./jobs-lifecycle.de"),
});
