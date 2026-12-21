"use client";

import { Bell, BellRing, Bookmark, BookmarkCheck } from "lucide-react";
import { useOptimistic, useState } from "react";
import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { setFollowing, setSavedPartner } from "@/lib/actions/connections";
import { connectionListMessages } from "@/lib/i18n/messages/network/connections-list";
import { useLang } from "@/lib/i18n/use-lang";

type ConnectionToggleProps = { name: string; active: boolean } & (
  | { kind: "save"; partnerId: string; organizationId: string }
  | { kind: "follow"; organizationId: string }
);

const ICONS = { save: [Bookmark, BookmarkCheck], follow: [Bell, BellRing] } as const;

// Save partner and Follow (FR-L4 AC9): a toggle button whose pressed state and label change at once, and go back with a
// toast when the database refuses or the request fails. Not disabled while a call runs, so a keyboard user keeps the
// focus; a press that arrives meanwhile is ignored.
export function ConnectionToggle(props: ConnectionToggleProps) {
  const { kind, name } = props;
  const text = connectionListMessages(useLang()).toggle[kind];
  const [active, setActive] = useState(props.active);
  const [shown, show] = useOptimistic(active);
  const { pending, run } = useActionCall(text.failure);

  function toggle() {
    if (pending) return;
    const next = !active;
    run(async () => {
      show(next);
      const result =
        props.kind === "save"
          ? await setSavedPartner(props.partnerId, props.organizationId, next)
          : await setFollowing(props.organizationId, next);
      if (!result.message) setActive(next);
      return result;
    }, next ? text.added(name) : text.removed(name));
  }

  const label = shown ? text.on : text.off;
  const Icon = ICONS[kind][shown ? 1 : 0];
  return (
    <FormButton
      type="button"
      variant="secondary"
      className="w-auto"
      aria-busy={pending || undefined}
      aria-pressed={shown}
      aria-label={`${label}: ${name}`}
      onClick={toggle}
    >
      <Icon aria-hidden className="size-4" />
      {label}
    </FormButton>
  );
}
