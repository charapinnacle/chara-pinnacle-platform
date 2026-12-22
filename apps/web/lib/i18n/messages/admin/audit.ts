import { defineMessages } from "@/lib/i18n/messages";

// The audit log of the admin console: its filter and its results. Actions, entity types and ids are codes and stay as
// the database writes them.
export const en = {
  title: "Audit log",
  intro: "Every administrative action, newest first. The times are in UTC.",
  fields: {
    actor: "Actor (user id)",
    action: "Action",
    actionHint: "For example user.suspend",
    entityType: "Entity type",
    entityTypeHint: "For example profile",
    entityId: "Entity id",
    from: "From (UTC)",
    to: "To (UTC)",
  },
  empty: "No audit entries match",
  loadFailed: "The audit log could not be loaded",
  caption: "Audit log, newest first",
  columns: ["Time", "Actor", "Action", "Entity", "Reason", "Request"],
  system: "System",
  backgroundJob: (jobId: string) => `job ${jobId}`,
};

export const auditMessages = await defineMessages(en, {
  lt: () => import("./audit.lt"),
  ar: () => import("./audit.ar"),
  pl: () => import("./audit.pl"),
  cs: () => import("./audit.cs"),
  de: () => import("./audit.de"),
});
