// ---------------------------------------------------------------
// Your projects.
//
//   category: one of the keys in `categories` below
//   featured: true to show on the home page (first three)
//   org:      where the work was done, shown at the top right of the card
//   embed:    optional iframe URL (Bandcamp/SoundCloud/itch.io player)
//
// The filter on the projects page only shows categories that are in use.
// ---------------------------------------------------------------
export const categories = {
  platform: "Platform",
  delivery: "CI/CD",
  data: "Data",
  games: "Games",
  music: "Music",
} as const;

export type Category = keyof typeof categories;

export interface Project {
  name: string;
  description: string;
  category: Category;
  org?: string;
  featured?: boolean;
  url?: string;
  stack?: string[];
  links?: { label: string; url: string }[];
  embed?: string;
}

export const projects: Project[] = [
  {
    name: "Self-service cloud onboarding",
    category: "platform",
    org: "Humana",
    featured: true,
    description:
      "Led the team that built automated onboarding for Humana's cloud platform, so application teams could set themselves up. It cut application spin-up time by 78% and was adopted across hundreds of developers.",
    stack: ["Self-service", "Automation", "Cloud platform"],
  },
  {
    name: "Infrastructure Quality Framework",
    category: "delivery",
    org: "Humana",
    featured: true,
    description:
      "An automated CI/CD framework that validates infrastructure as code before it ships. I'm a co-inventor on the two US patents granted for it, in 2024 and 2025.",
    stack: ["Terraform", "Infrastructure as code", "CI/CD"],
    links: [
      { label: "US 12,026,082", url: "https://patents.justia.com/patent/12026082" },
      { label: "US 12,360,880", url: "https://patents.justia.com/patent/12360880" },
    ],
  },
  {
    name: "Istio service mesh",
    category: "platform",
    org: "Humana",
    featured: true,
    description:
      "Set up Istio in production for other teams' applications, including the ingress gateways, then ran and upgraded it. I was responsible for it for at least two years and helped teams track down errors along the way.",
    stack: ["Istio", "Kubernetes", "Argo CD"],
  },
  {
    name: "Kubernetes platform design",
    category: "platform",
    org: "Humana",
    description:
      "Contributed to the initial design of a Kubernetes platform on Azure and Google Cloud, including decisions on the AKS architecture. Helped write the first custom Terraform modules, and played a key role in choosing Argo CD and designing how it was used.",
    stack: ["AKS", "GKE", "Terraform", "Argo CD"],
  },
  {
    name: "Build and release event system",
    category: "data",
    org: "Humana",
    description:
      "Designed a system that collected, stored and processed Azure DevOps events, built the proof of concept, then led the team that extended it. It held about 500 million records and fed the data science team's build and release predictions.",
    stack: ["Azure Service Bus", "BigQuery", "Bigtable", "Azure DevOps"],
  },
  {
    name: "Anonymized data access pipeline",
    category: "data",
    org: "Khan Academy",
    description:
      "Worked with data science and engineering teams to design a secure, automated pipeline that gives access to anonymized data.",
    stack: ["Go", "Kotlin", "Java"],
  },
];
