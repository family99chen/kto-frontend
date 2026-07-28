export type PatentSection = {
  heading: string;
  body: string;
};

const SECTION_ORDER = [
  "Opportunity",
  "Technology",
  "Advantages",
  "Applications",
] as const;

export function parsePatentDescription(description: string): PatentSection[] {
  const sections: PatentSection[] = [];
  const parts = description.split(/^##\s+/m).filter(Boolean);

  for (const part of parts) {
    const newline = part.indexOf("\n");
    if (newline === -1) {
      sections.push({ heading: part.trim(), body: "" });
      continue;
    }
    const heading = part.slice(0, newline).trim();
    const body = part.slice(newline + 1).trim();
    sections.push({ heading, body });
  }

  return sections.sort((a, b) => {
    const ai = SECTION_ORDER.indexOf(a.heading as (typeof SECTION_ORDER)[number]);
    const bi = SECTION_ORDER.indexOf(b.heading as (typeof SECTION_ORDER)[number]);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
}

export function trlLabel(score: number): string {
  if (!score || score <= 0) return "TRL N/A";
  return `TRL ${score}`;
}

export function excerpt(text: string, max = 160): string {
  const plain = text
    .replace(/^##\s+.+$/gm, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= max) return plain;
  return `${plain.slice(0, max).trimEnd()}…`;
}
