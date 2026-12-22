"use client";

import { LoadError } from "@/components/feedback/load-error";
import { invitationErrorMessages } from "@/lib/i18n/messages/network/invitation-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function RequirementInvitationsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="grid w-full gap-section">
      <LoadError title={invitationErrorMessages(useLang()).invitationsNotLoaded} retry={retry} />
    </div>
  );
}
