import { z } from "zod";

export const ProjectSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  division: z.enum(["Programming", "Multimedia", "SKJ"]),
  category: z.enum(["Web", "Mobile"]),
  projectLink: z.string().url().optional().or(z.literal("")),
  creationDate: z.string().transform((str) => new Date(str)),
});

export type ProjectInput = z.infer<typeof ProjectSchema>;
