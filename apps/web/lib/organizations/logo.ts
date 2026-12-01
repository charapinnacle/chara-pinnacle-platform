import * as z from "zod";
import { env } from "@/lib/env";

// Company logos (20270315100000_organization_logos.sql): a public bucket of PNG, JPEG or WebP files up to 1 MiB.
export const LOGO_BUCKET = "organization-logos";
export const LOGO_MAX_BYTES = 1024 * 1024;
export const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;
export const LOGO_FILE_RULE = "A PNG, JPG or WebP image of up to 1 MB, square works best.";

export const logoFileSchema = z.object({
  type: z.enum(LOGO_TYPES, { error: "Choose a PNG, JPG or WebP image." }),
  size: z.number().int().positive().max(LOGO_MAX_BYTES, { error: "Choose an image of up to 1 MB." }),
});

export type LogoFile = z.infer<typeof logoFileSchema>;

// The public address of a logo; the path is the one the database stored, so it is never built from what a visitor sends.
export function logoUrl(path: string): string {
  return `${env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${LOGO_BUCKET}/${path}`;
}
