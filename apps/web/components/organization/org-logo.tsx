import { logoUrl } from "@/lib/organizations/logo";
import { cn } from "@/lib/utils";

const sizes = { sm: "size-10 text-small", md: "size-14 text-body", lg: "size-20 text-h3" } as const;

// A company's logo, or the first letter of its name in its place, so every company keeps the same footprint. The image
// is decorative next to the name it belongs to, which the page always shows.
export function OrgLogo({ name, path, size = "md", className }: { name: string; path: string | null | undefined; size?: keyof typeof sizes; className?: string }) {
  const box = cn("shrink-0 overflow-hidden rounded-lg border bg-card", sizes[size], className);
  if (!path) {
    return (
      <span aria-hidden className={cn(box, "grid place-items-center font-medium text-muted-foreground")}>
        {name.trim().charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    <picture className={box}>
      <img src={logoUrl(path)} alt="" className="size-full object-contain p-1" loading="lazy" decoding="async" />
    </picture>
  );
}
