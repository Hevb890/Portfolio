import { z } from "zod";

const pointSchema = z.object({
  x: z.number(),
  y: z.number(),
});

const metricSchema = z.object({
  value: z.string(),
  label: z.string(),
});

const externalLinkSchema = z.object({
  label: z.string(),
  url: z.string(),
});

const detailItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  title: z.string(),
  kind: z.enum(["article", "talk", "paper", "project", "publication", "internship", "consultancy", "fulltime"]),
  venue: z.string(),
  year: z.number(),
  summary: z.string(),
  url: z.string().optional(),
  awards: z.array(z.string()).optional(),
});

const projectItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  year: z.number(),
  status: z.enum(["Shipped", "In progress", "Prototype"]),
  role: z.string(),
  summary: z.string(),
  challenge: z.string().optional(),
  approach: z.string(),
  outcome: z.string().optional(),
  technologies: z.array(z.string()),
  links: z.array(externalLinkSchema).optional(),
});

const projectCollectionSchema = z.object({
  art: z.enum(["ai", "se"]),
  projects: z.array(projectItemSchema),
});

const graphNodeSchema = z.object({
  id: z.string(),
  kind: z.enum(["hub", "about", "projectsHub", "projects", "contact", "experience", "publication"]),
  label: z.string(),
  title: z.string(),
  summary: z.string(),
  position: pointSchema,
  metrics: z.array(metricSchema).optional(),
  links: z.array(z.string()),
  badge: z.string().optional(),
  details: z.array(detailItemSchema).optional(),
  collection: projectCollectionSchema.optional(),
  contacts: z.array(externalLinkSchema).optional(),
});

const satelliteSchema = z.object({
  label: z.string(),
  parentId: z.string(),
  offset: pointSchema,
  step: z.number().optional(),
});

export const portfolioSchema = z.object({
  owner: z.object({
    name: z.string(),
    initials: z.string(),
    role: z.string(),
  }),
  nodes: z.array(graphNodeSchema).min(1),
  satellites: z.array(satelliteSchema).optional(),
});
