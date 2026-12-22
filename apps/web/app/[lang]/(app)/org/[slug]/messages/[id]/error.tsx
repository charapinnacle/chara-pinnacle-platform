"use client";

import { LoadError } from "@/components/feedback/load-error";
import { messagingLoadErrorMessages } from "@/lib/i18n/messages/network/messaging-load-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function ConversationError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const t = messagingLoadErrorMessages(useLang());
  return (
    <div className="grid w-full max-w-3xl gap-section">
      <LoadError title={t.conversation} retry={retry} />
    </div>
  );
}
