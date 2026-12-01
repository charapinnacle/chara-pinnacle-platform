import { ChevronDown } from "lucide-react";

// How a list in the dashboard is ordered, told in place so the company stays in its dashboard; the public ranking page
// (/legal/ranking) stays the full statement.
export function HowOrdered({ title, paragraphs }: { title: string; paragraphs: readonly string[] }) {
  return (
    <details className="group">
      <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-body font-medium">
        {title}
        <ChevronDown aria-hidden className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="grid max-w-[65ch] gap-2 pb-2 text-small leading-relaxed text-muted-foreground">
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </details>
  );
}
