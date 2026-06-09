import { z } from "zod";

export const NODE_TYPES = ["company", "segment", "function"] as const;

export const RELATIONSHIP_KINDS = [
  "supplies",
  "competes",
  "funds",
  "depends_on",
  "partners",
] as const;

const slug = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "ids must be stable kebab-case slugs");

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "asOf must be an ISO date (YYYY-MM-DD)");

export const keyPlayerSchema = z.object({
  name: z.string().min(1),
  ticker: z.string().min(1).optional(),
  role: z.string().min(1),
  position: z.string().min(1).optional(),
});

export const relationshipSchema = z.object({
  to: slug,
  kind: z.enum(RELATIONSHIP_KINDS),
  note: z.string().min(1).optional(),
});

export const linkSchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
});

export const nodeSchema = z.object({
  id: slug,
  name: z.string().min(1),
  layer: z.number().int().min(1).max(13),
  type: z.enum(NODE_TYPES),
  oneLiner: z.string().min(1),
  function: z.string().min(1),
  serves: z.array(slug),
  suppliedBy: z.array(slug),
  keyPlayers: z.array(keyPlayerSchema),
  chokepointMoat: z.string().min(1),
  economics: z.string().min(1),
  risks: z.string().min(1),
  currentDynamics: z.string().min(1),
  howToTrack: z.array(z.string().min(1)),
  learnMore: z.array(linkSchema),
  relationships: z.array(relationshipSchema),
  sources: z.array(linkSchema).min(1),
  asOf: isoDate,
});

export type EcosystemNode = z.infer<typeof nodeSchema>;
export type KeyPlayer = z.infer<typeof keyPlayerSchema>;
export type Relationship = z.infer<typeof relationshipSchema>;
