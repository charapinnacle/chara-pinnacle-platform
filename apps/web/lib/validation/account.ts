import * as z from "zod";

export const displayNameSchema = z.object({
  name: z.string().trim().max(100, { error: "Use 100 characters or fewer." }),
});

export type DisplayNameInput = z.infer<typeof displayNameSchema>;
