export type MythEntry = {
  slug: string;
  title: string;
  category: string;
  date: string;
  markdown: string;
};

// Add each article's Markdown import and details here. The archive and article
// pages both read this list, so the slug and content stay together.
// Example import: import quietEvening from "@/content/myths/quiet-evening.md";
export const mythEntries: MythEntry[] = [
];

export function getMythEntry(slug: string) {
  return mythEntries.find((candidate) => candidate.slug === slug);
}
