// ---------------------------------------------------------------
// Site settings — edit these first.
// Leave any social link as "" to hide it.
// ---------------------------------------------------------------
export const site = {
  title: "daelious",
  description:
    "DevOps-minded software engineer moving into AI engineering. Writing about infrastructure, LLM systems, and the music and games I make for fun.",
  url: "https://keithmeyer.dev",
};

export const author = {
  name: "Keith Meyer",
  handle: "daelious",
  role: "DevOps Engineer → AI Engineer",
  email: "meyer.keith@gmail.com", // "" to hide
};

export const social = {
  github: "daelious",
  linkedin: "", // slug, e.g. "your-name"
  huggingface: "daelious",
  bluesky: "", // handle, e.g. "you.bsky.social"
  mastodon: "", // full URL
  itch: "", // itch.io username (games)
  soundcloud: "", // SoundCloud username (music)
  bandcamp: "", // Bandcamp subdomain (music)
  youtube: "", // full channel URL
};

// Shown in the hero terminal and on the Now page.
export const now = [
  "Pivoting from DevOps into AI engineering",
  "Building LLM tooling with production-grade guardrails",
  "Making music and small games after hours",
];

export const nav = [
  { label: "Blog", href: "/blog/" },
  { label: "Projects", href: "/projects/" },
  { label: "Now", href: "/now/" },
  { label: "About", href: "/about/" },
];

export function socialLinks() {
  const s = social;
  const links: { label: string; href: string }[] = [];
  if (s.github) links.push({ label: "GitHub", href: `https://github.com/${s.github}` });
  if (s.linkedin) links.push({ label: "LinkedIn", href: `https://www.linkedin.com/in/${s.linkedin}` });
  if (s.huggingface) links.push({ label: "Hugging Face", href: `https://huggingface.co/${s.huggingface}` });
  if (s.bluesky) links.push({ label: "Bluesky", href: `https://bsky.app/profile/${s.bluesky}` });
  if (s.mastodon) links.push({ label: "Mastodon", href: s.mastodon });
  if (s.itch) links.push({ label: "itch.io", href: `https://${s.itch}.itch.io` });
  if (s.soundcloud) links.push({ label: "SoundCloud", href: `https://soundcloud.com/${s.soundcloud}` });
  if (s.bandcamp) links.push({ label: "Bandcamp", href: `https://${s.bandcamp}.bandcamp.com` });
  if (s.youtube) links.push({ label: "YouTube", href: s.youtube });
  links.push({ label: "RSS", href: "/rss.xml" });
  return links;
}
