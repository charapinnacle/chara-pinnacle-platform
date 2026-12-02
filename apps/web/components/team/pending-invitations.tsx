import { Notice } from "@/components/forms/notice";
import { AcceptInvitationButton } from "@/components/team/accept-invitation-button";
import { acceptInvitationById } from "@/lib/actions/team";
import { listMyInvitations } from "@/lib/dal/team";
import { formatDate } from "@/lib/i18n/format";
import { roleLabels } from "@/lib/validation/team";

// The invitations to a person who already has a company account, so that one lost to spam still reaches them. It shows
// nothing when there are none, and nothing when they cannot be read, so that a failure here never takes the page with it.
export async function PendingInvitations() {
  let invitations;
  try {
    invitations = await listMyInvitations();
  } catch (error) {
    console.error("The invitations could not be read", { cause: error instanceof Error ? error.cause : undefined });
    return null;
  }
  if (invitations.length === 0) return null;

  return (
    <Notice tone="info" role="status" aria-label="Team invitations">
      <ul className="grid gap-4">
        {invitations.map((invitation) => (
          <li key={invitation.id} className="flex flex-wrap items-center justify-between gap-3">
            <p>
              <strong className="wrap-anywhere">{invitation.organizationName}</strong> invited you to join its team as{" "}
              {roleLabels[invitation.role].toLowerCase()}. The invitation is valid until {formatDate(invitation.expiresAt)}.
            </p>
            <div className="w-full sm:w-auto">
              <AcceptInvitationButton accept={acceptInvitationById.bind(null, invitation.id)} />
            </div>
          </li>
        ))}
      </ul>
    </Notice>
  );
}
