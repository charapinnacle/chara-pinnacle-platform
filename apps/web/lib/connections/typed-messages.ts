import type { Database } from "@chara-pinnacle/db-types";
import { formatCount, formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { typedMessageMessages } from "@/lib/i18n/messages/network/connections-typed-messages";

export type ConnectionKind = Database["public"]["Enums"]["connection_kind"];
export type ConnectionStatus = Database["public"]["Enums"]["connection_status"];

// One connection of a conversation as list_conversation_connections answers it (FR-P2, V71).
export type ConversationConnection = {
  id: string;
  messageId: string | null;
  kind: ConnectionKind;
  status: ConnectionStatus;
  sentByMe: boolean;
  jobId: string | null;
  jobTitle: string | null;
  jobPlace: string | null;
  jobOpen: boolean;
  requirementTitle: string | null;
  occupation: string | null;
  quantity: number | null;
  destination: string | null;
  startDate: string | null;
};

const connectionKinds: readonly ConnectionKind[] = ["inquiry", "request_workforce", "invite_to_job", "submit_candidate"];

// The cue next to the chip text, so a status never rests on colour alone (NFR-U3).
export type StatusCue = "waiting" | "replied" | "done" | "declined";

function statusChip(kind: ConnectionKind, status: ConnectionStatus, lang: Locale): { text: string; cue: StatusCue } {
  const chips = typedMessageMessages(lang).chips;
  if (status === "sent") return { text: kind === "invite_to_job" ? chips.notAppliedYet : chips.waiting, cue: "waiting" };
  if (status === "answered") return { text: chips.answered, cue: "replied" };
  if (status === "declined") return { text: chips.declined, cue: "declined" };
  if (kind === "invite_to_job") return { text: chips.applied, cue: "done" };
  if (kind === "request_workforce") return { text: chips.responded, cue: "done" };
  return { text: chips.accepted, cue: "done" };
}

// Apply names the vacancy apart from its words, so its title is shown as the employer wrote it.
// Decline cannot be undone, so it is confirmed in a dialog first (confirm: what the other side then reads).
export type TypedMessageAction =
  | { type: "apply"; jobId: string; vacancy: string }
  | { type: "decline"; label: string; confirm: string };

export type TypedMessageCard =
  | { kind: "text" }
  | {
      kind: ConnectionKind;
      connectionId: string;
      label: string;
      chip: { text: string; cue: StatusCue };
      details: string[];
      // What the reader may do now (NFR-U4), or why nothing.
      actions: TypedMessageAction[];
      note: string | null;
    };

// The card of a typed message (FR-P2 AC10): its fixed label, the status chip with a cue, what it is about and the reader's
// next action. Apply is the worker's only, on an invitation still waiting while the vacancy takes applications; the
// receiving side may decline what waits for its answer. A message of an unknown kind, or whose connection the reader
// cannot see, is a plain text message without actions. Its words are in lang.
export function typedMessageCard(
  messageKind: string,
  connection: ConversationConnection | undefined,
  reader: "worker" | "organization",
  lang: Locale,
): TypedMessageCard {
  if (!connection || messageKind !== connection.kind || !(connectionKinds as readonly string[]).includes(messageKind)) return { kind: "text" };
  const t = typedMessageMessages(lang);
  const { kind, status, sentByMe } = connection;
  const waiting = status === "sent";
  const actions: TypedMessageAction[] = [];
  let note: string | null = null;
  if (kind === "invite_to_job" && reader === "worker" && waiting) {
    if (connection.jobOpen && connection.jobId) {
      actions.push({ type: "apply", jobId: connection.jobId, vacancy: connection.jobTitle ?? t.thisVacancy });
    } else {
      note = t.noLongerOpen;
    }
  } else if (kind === "invite_to_job" && waiting && !connection.jobOpen) {
    note = t.noLongerOpen;
  }
  if (waiting && !sentByMe && (kind !== "invite_to_job" || reader === "worker")) {
    actions.push({ type: "decline", label: t.declineLabels[kind], confirm: t.declineConsequences[kind] });
  }
  return {
    kind,
    connectionId: connection.id,
    label: t.kinds[kind],
    chip: statusChip(kind, status, lang),
    details: cardDetails(connection, lang),
    actions,
    note,
  };
}

function cardDetails(connection: ConversationConnection, lang: Locale): string[] {
  if (connection.kind === "invite_to_job") {
    return [connection.jobTitle, connection.jobPlace].filter((value): value is string => Boolean(value));
  }
  if (connection.kind === "request_workforce") {
    return [
      connection.occupation && connection.quantity ? `${formatCount(connection.quantity, lang)} × ${connection.occupation}` : connection.occupation,
      connection.destination,
      connection.startDate ? typedMessageMessages(lang).from(formatDate(connection.startDate, lang)) : null,
    ].filter((value): value is string => Boolean(value));
  }
  return [];
}
