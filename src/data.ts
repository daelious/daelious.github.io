// ---------------------------------------------------------------
// Your projects. These are EXAMPLES — replace them with your own.
//
//   category: "ai" | "infra" | "games" | "music"
//   featured: true to show on the home page
//   embed:    optional iframe URL (Bandcamp/SoundCloud/itch.io player)
// ---------------------------------------------------------------
export const categories = {
  ai: "AI",
  infra: "DevOps",
  games: "Games",
  music: "Music",
} as const;

export type Category = keyof typeof categories;

export interface Project {
  name: string;
  description: string;
  category: Category;
  status?: string;
  featured?: boolean;
  url?: string;
  stack?: string[];
  links?: { label: string; url: string }[];
  embed?: string;
}

export const projects: Project[] = [
  {
    name: "LLM Gateway",
    category: "ai",
    status: "In progress",
    featured: true,
    description:
      "A self-hosted gateway that routes prompts across model providers with rate limiting, cost tracking, caching and request tracing — treating LLM calls like any other production dependency.",
    stack: ["Python", "FastAPI", "Redis", "OpenTelemetry", "Docker"],
    links: [{ label: "Code", url: "https://github.com/daelious" }],
  },
  {
    name: "RAG over runbooks",
    category: "ai",
    status: "Prototype",
    featured: true,
    description:
      "Retrieval-augmented assistant that answers on-call questions from internal runbooks and post-mortems, with citations and an eval harness to catch regressions.",
    stack: ["Python", "Embeddings", "pgvector", "Evals"],
    links: [{ label: "Code", url: "https://github.com/daelious" }],
  },
  {
    name: "Ephemeral preview environments",
    category: "infra",
    status: "Shipped",
    featured: true,
    description:
      "Spin up a full-stack environment per pull request and tear it down on merge. Infrastructure as code, GitOps deploys, zero manual steps.",
    stack: ["Terraform", "Kubernetes", "Argo CD", "GitHub Actions"],
  },
  {
    name: "Observability starter kit",
    category: "infra",
    status: "Shipped",
    description:
      "Opinionated metrics, logs and traces setup for small teams — dashboards and alerts that page on symptoms, not noise.",
    stack: ["Prometheus", "Grafana", "Loki", "OpenTelemetry"],
  },
  {
    name: "Untitled jam game",
    category: "games",
    status: "Jam build",
    description:
      "A small game made over a weekend game jam. Short, strange, and playable in the browser.",
    stack: ["Godot", "GDScript"],
    links: [{ label: "Play", url: "https://itch.io" }],
  },
  {
    name: "Late-night sessions",
    category: "music",
    status: "Ongoing",
    description: "Electronic tracks and sketches made after the terminal closes for the day.",
    stack: ["DAW", "Synths"],
    // embed: "https://bandcamp.com/EmbeddedPlayer/album=XXXX/size=small/",
  },
];
