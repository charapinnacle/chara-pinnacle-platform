import * as z from "zod";
import { env } from "@/lib/env";
import { byLang } from "@/lib/i18n/messages";
import { orgLogoMessages } from "@/lib/i18n/messages/company/org-logo";

// Company logos (20270315100000_organization_logos.sql): a public bucket of PNG, JPEG or WebP files up to 1 MiB.
export const LOGO_BUCKET = "organization-logos";
export const LOGO_MAX_BYTES = 1024 * 1024;
export const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;

export const logoFileSchema = byLang((lang) => {
  const t = orgLogoMessages(lang);
  return z.object({
    type: z.enum(LOGO_TYPES, { error: t.chooseType }),
    size: z.number().int().positive().max(LOGO_MAX_BYTES, { error: t.tooLarge }),
  });
});

export type LogoFile = z.infer<ReturnType<typeof logoFileSchema>>;

// The public address of a logo; the path is the one the database stored, so it is never built from what a visitor sends.
export function logoUrl(path: string): string {
  return `${env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${LOGO_BUCKET}/${path}`;
}
