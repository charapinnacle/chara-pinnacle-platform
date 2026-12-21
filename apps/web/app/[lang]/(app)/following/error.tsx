"use client";

import { LoadError } from "@/components/feedback/load-error";
import { workerPageErrorMessages } from "@/lib/i18n/messages/worker/page-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function FollowingError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="w-full">
      <LoadError title={workerPageErrorMessages(lang).following} retry={retry} />
    </div>
  );
}
