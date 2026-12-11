import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/layout/card";
import { cn } from "@/lib/utils";

type AuthCardProps = {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  // Two columns of content (the two-step setup): the card takes the whole width of the page, see the auth layout.
  wide?: boolean;
};

export const cardDividerClassName = "border-t pt-6";

export function AuthCard({ title, description, icon: Icon, children, footer, wide }: AuthCardProps) {
  return (
    <Card
      elevated
      padding="xl"
      data-wide={wide || undefined}
      className={cn("mx-auto w-full gap-6 rounded-card", wide ? "max-w-2xl" : "max-w-lg")}
    >
      {title || Icon ? (
        <div className={cn("grid gap-2", Icon && "justify-items-center text-center")}>
          {Icon ? (
            <span
              aria-hidden
              className="mb-3 flex size-14 items-center justify-center rounded-full bg-accent text-primary"
            >
              <Icon className="size-7" />
            </span>
          ) : null}
          {title ? (
            <h1 className="text-h1 text-balance">{title}</h1>
          ) : null}
          {description ? (
            <p className={cn("text-body leading-relaxed text-muted-foreground", Icon ? "text-balance" : "text-pretty")}>
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
      {footer ? <div className={cn(cardDividerClassName, "text-body text-muted-foreground")}>{footer}</div> : null}
    </Card>
  );
}
