import { ChevronDown } from "lucide-react";
import { jobOrderCopy } from "@/lib/partners/ranking";

// The ordering of the marketplace (the job orders section of /legal/ranking), told in place so a partner stays in its
// dashboard; the ranking page stays the public statement.
export function JobOrderOrdering() {
  return (
    <details className="group">
      <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-body font-medium">
        How job orders are ordered
        <ChevronDown aria-hidden className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="grid max-w-[65ch] gap-2 pb-2 text-small leading-relaxed text-muted-foreground">
        <p>Newest first, by the time the employer published the job order. Job orders published at the same moment keep a fixed order.</p>
        <p>{jobOrderCopy.details}</p>
        <p>{jobOrderCopy.payment}</p>
      </div>
    </details>
  );
}
