import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/audit.lt";
import ar from "#translations/admin/audit.ar";
import pl from "#translations/admin/audit.pl";
import cs from "#translations/admin/audit.cs";
import de from "#translations/admin/audit.de";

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

export const auditMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./audit.lt"),
  ar: () => import("./audit.ar"),
  pl: () => import("./audit.pl"),
  cs: () => import("./audit.cs"),
  de: () => import("./audit.de"),
});
