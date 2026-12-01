import { Card } from "@/components/layout/card";

// A group of the Settings page: a heading over a card of rows, each a setting with what it is set to and its action.
export function SettingsSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-3">
      <h2 id={id} className="text-h3">
        {title}
      </h2>
      <Card padding="none" className="gap-0 divide-y">
        {children}
      </Card>
    </section>
  );
}

export function SettingsRow({
  label,
  description,
  action,
  children,
}: {
  label: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid gap-3 px-5 py-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2">
        <div className="grid min-w-0 gap-0.5">
          <p className="font-medium">{label}</p>
          {description ? <div className="text-small text-muted-foreground [overflow-wrap:anywhere]">{description}</div> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {children}
    </div>
  );
}
