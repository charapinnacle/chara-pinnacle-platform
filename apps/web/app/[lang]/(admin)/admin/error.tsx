"use client";

import { LoadError } from "@/components/feedback/load-error";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { useLang } from "@/lib/i18n/use-lang";

export default function AdminError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <LoadError title={adminMessages(useLang()).pageNotLoaded} retry={retry} />;
}
