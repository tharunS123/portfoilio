import { experience, featuredProjects, moreProjects, skills } from "./resume";

/**
 * Punched tape has eight data tracks, three on one side of the feed holes and
 * five on the other. The resume has three roles and five projects.
 */
export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const roleTracks = experience.map((r) => ({ id: slug(r.org), label: r.org }));
export const projectTracks = [...featuredProjects, ...moreProjects].map((p) => ({ id: p.slug, label: p.name }));

/**
 * Where each skill was used. Every entry is stated in resume.ts, in that role
 * or project's stack, summary or points; nothing here is inferred.
 */
const usedIn: Record<string, string[]> = {
  Python: ["dream-center-indianapolis", "chief-of-staff"],
  TypeScript: ["corteva-agriscience", "portalconnect"],
  Swift: ["aster"],
  Java: ["easy-chat"],
  SQL: ["snorkel-ai"],
  Bash: ["chief-of-staff"],
  LangGraph: ["corteva-agriscience"],
  FastAPI: ["corteva-agriscience"],
  React: ["corteva-agriscience", "signalist"],
  "Next.js": ["signalist"],
  Angular: ["portalconnect"],
  "Tailwind CSS": ["signalist"],
  "SwiftUI / AppKit": ["aster"],
  "whisper.cpp": ["aster"],
  "llama.cpp": ["aster"],
  RAG: ["corteva-agriscience"],
  PostgreSQL: ["corteva-agriscience"],
  pgvector: ["corteva-agriscience"],
  "Azure Database for PostgreSQL": ["corteva-agriscience"],
  Supabase: ["corteva-agriscience"],
  Snowflake: ["snorkel-ai"],
  dbt: ["snorkel-ai"],
  "Microsoft Entra ID": ["portalconnect"],
  "GitHub Actions": ["aster"],
  CircleCI: ["chief-of-staff"],
  "Claude Code": ["chief-of-staff"],
};

export const record = skills.map(({ group, items }) => ({
  group,
  rows: items.filter((s) => usedIn[s]).map((skill) => ({ skill, used: usedIn[skill] })),
}));

/** Skills the resume lists without tying them to a role or project. */
export const alsoListed = skills.flatMap((g) => g.items).filter((s) => !usedIn[s]);

/** Chief of Staff's eight subagents, as its first resume point lists them. */
export const specialists = [
  "UX",
  "Design systems",
  "Systems architecture",
  "Data architecture",
  "Front end",
  "Swift/macOS",
  "Voice AI",
  "Privacy",
];
