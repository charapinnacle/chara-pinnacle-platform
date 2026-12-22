"use client";

import { LoadError } from "@/components/feedback/load-error";
import { notificationsMessages } from "@/lib/i18n/messages/worker/notifications";
import { useLang } from "@/lib/i18n/use-lang";

export default function NotificationsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="w-full">
      <LoadError title={notificationsMessages(useLang()).loadError} retry={retry} />
    </div>
  );
}
