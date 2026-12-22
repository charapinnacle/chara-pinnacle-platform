import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-actions.lt";
import ar from "#translations/company/org-actions.ar";
import pl from "#translations/company/org-actions.pl";
import cs from "#translations/company/org-actions.cs";
import de from "#translations/company/org-actions.de";

// The refusals of the server actions of the organisation, its logo, its company page and its team.
export const en = {
  organizationLimitReached: "You have reached the number of organisations one account can own.",
  checkValue: "Check this value.",
  partnerTypeUnavailable: "Registration for recruitment and staffing companies is not open at the moment.",
  legalNameLocked: "The legal name cannot be changed once a payment has been started for the company.",
  profileSuspended: "This organisation is suspended, so its profile cannot be changed.",
  imageNotArrived: "The image did not arrive. Choose it again.",
  companyPageReleaseOff: "The company page cannot be changed at the moment.",
  companyPageSuspended: "This organisation is suspended, so its company page cannot be changed.",
  teamRefusals: {
    use_transfer_ownership: "The owner cannot be changed here. Transfer ownership instead.",
    cannot_remove_owner: "The owner cannot be removed. Transfer ownership first.",
    not_a_member: "This person is no longer a member of the team.",
    new_owner: "Choose another member of the team as the new owner.",
    no_pending_transfer: "No ownership transfer is waiting. It may have expired or been cancelled.",
    organization_suspended: "This organisation is suspended, so its team cannot be changed.",
  } as Record<string, string>,
  teamRateLimited: "You have sent many invitations in the last hour. Try again later.",
  alreadyMember: "This person is already a member of the team.",
  emailUnconfirmed: "Confirm your email address first, then open the invitation link again.",
  alreadyInTeam: "You are already a member of this team.",
  invitationInvalid:
    "This invitation is not valid for your account. It may have expired, been replaced, or been sent to another email address.",
};

export const orgActionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-actions.lt"),
  ar: () => import("./org-actions.ar"),
  pl: () => import("./org-actions.pl"),
  cs: () => import("./org-actions.cs"),
  de: () => import("./org-actions.de"),
});
