import * as z from "zod";
import { industryFormSchema } from "@/lib/validation/industries";

// The occupations editor of the console takes the same name and search words as the industries editor.
export const occupationInputSchema = industryFormSchema.extend({ code: z.string().regex(/^[0-9]{4}$/) });

export type OccupationInput = z.input<typeof occupationInputSchema>;
