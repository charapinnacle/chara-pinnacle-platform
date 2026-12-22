import { StatusBadge } from "@/components/feedback/status-badge";

// The text comes from the caller: the badge is drawn by the table on the server and by the board card in the browser.
export function NewBadge({ label }: { label: string }) {
  return (
    <StatusBadge status="info" className="text-caption font-semibold">
      {label}
    </StatusBadge>
  );
}
