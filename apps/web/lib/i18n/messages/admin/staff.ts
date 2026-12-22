import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/staff.lt";
import ar from "#translations/admin/staff.ar";
import pl from "#translations/admin/staff.pl";
import cs from "#translations/admin/staff.cs";
import de from "#translations/admin/staff.de";

// The staff page of the console: the list of platform roles, granting and revoking a role, and the refusals of those
// actions and of publishing a legal document (lib/actions/admin-staff.ts).
export const en = {
  title: "Staff",
  intro: "Roles of the people who run the platform. A revoked role stays in the list as history. Staff must verify with two steps to use the console.",
  noRoles: "No staff roles yet",
  caption: "Platform staff roles, newest first",
  columns: {
    person: "Person",
    role: "Role",
    grantedBy: "Granted by",
    granted: "Granted",
    revoked: "Revoked",
    mfa: "Two-step verification",
    lastSignIn: "Last sign-in",
    action: "Action",
  },
  platformTeam: "Set up by the platform team",
  active: "Active",
  enrolled: "Enrolled",
  notEnrolled: "Not enrolled",
  never: "Never",
  olderEntries: "Show older entries",
  newestEntries: "Back to the newest entries",
  grant: {
    open: "Grant a role",
    title: "Grant a platform role",
    failure: "The role was not granted",
    done: "The role is granted. The person is signed out and signs in again.",
    email: "Email address of the person",
    role: "Role",
    chooseRole: "Choose a role",
    submit: "Grant role",
  },
  revoke: {
    open: (role: string, person: string) => `Revoke<hidden> ${role} of ${person}</hidden>`,
    title: "Revoke a platform role",
    failure: "The role was not revoked",
    done: "The role is revoked",
    notice: (person: string, role: string) => `<person>${person}</person> loses the role ${role} and is signed out.`,
    submit: "Revoke role",
  },
  refusals: {
    reasonLength: "Give a reason of 10 to 500 characters.",
    noAccount: "No account has this email address",
    ownAccount: "You cannot give a role to yourself",
    alreadyHeld: "This person already has this role",
    noActiveAccount: "This person has no active account with a confirmed email address",
    lastAdministrator: "The last administrator cannot be revoked.",
    alreadyRevoked: "This role was already revoked.",
    notHeld: "This person does not hold this role.",
  },
  legalRefusals: {
    slug: "This is not a valid document name",
    title: "Enter a title of 3 to 200 characters.",
    body: "Enter the text of the document.",
    changeSummary: "Describe the change in 10 to 1000 characters.",
    current: "This text is already the current version of the document.",
  },
};

export const staffMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./staff.lt"),
  ar: () => import("./staff.ar"),
  pl: () => import("./staff.pl"),
  cs: () => import("./staff.cs"),
  de: () => import("./staff.de"),
});
