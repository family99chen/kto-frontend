import { companies, patents, researchers } from "@/lib/mock/data";
import type {
  Company,
  CompanyMatch,
  MatchReason,
  Patent,
  PatentMatch,
} from "@/lib/types";

/** Maps company HKSTP categories to patent keyword / theme signals. */
const CATEGORY_SIGNALS: Record<string, string[]> = {
  "Biomedical Technology": [
    "bioinformatics",
    "biomarkers",
    "cancer",
    "diagnostics",
    "genomic",
    "gene",
    "immunotherapy",
    "medical",
    "molecular",
    "precision medicine",
    "rna",
    "clinical",
  ],
  "Information Communications Technology": [
    "machine learning",
    "data mining",
    "cybersecurity",
    "encryption",
    "cryptography",
    "network security",
    "augmented reality",
    "virtual reality",
    "pattern recognition",
    "search",
    "ai",
  ],
  "Green Technology": [
    "carbon",
    "co₂",
    "co2",
    "green fuel",
    "renewable",
    "sustainable",
    "energy storage",
    "recycling",
    "catalysis",
  ],
  Electronics: [
    "oled",
    "display",
    "consumer electronics",
    "power electronics",
    "electric vehicles",
    "wireless charging",
    "semiconductor",
    "optoelectronic",
    "electronics",
  ],
  "Material and Precision Engineering": [
    "ceramic",
    "coating",
    "alloy",
    "material",
    "precision",
    "mesoporous",
    "thin film",
  ],
};

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

function patentCorpus(patent: Patent): string {
  return normalize(
    [patent.title, patent.description, ...patent.keywords].join(" "),
  );
}

function scorePatentCompany(
  patent: Patent,
  company: Company,
): { score: number; reasons: MatchReason[] } {
  const corpus = patentCorpus(patent);
  const reasons: MatchReason[] = [];
  let score = 0;

  const keywordHits = patent.keywords.filter((kw) => {
    const n = normalize(kw);
    return (
      company.categories.some((c) => normalize(c).includes(n) || n.includes(normalize(c))) ||
      CATEGORY_SIGNALS[company.category]?.some((sig) => n.includes(sig) || corpus.includes(sig))
    );
  });

  for (const category of company.categories) {
    const signals = CATEGORY_SIGNALS[category] ?? [normalize(category)];
    const hits = signals.filter((sig) => corpus.includes(sig));
    if (hits.length > 0) {
      score += 28 + Math.min(hits.length, 4) * 8;
      reasons.push({
        label: "Sector alignment",
        detail: `Fits ${category} via ${hits.slice(0, 2).join(", ")}`,
      });
    }
  }

  const sharedKeywords = patent.keywords.filter((kw) => {
    const n = normalize(kw);
    return signalsOverlap(n, company);
  });

  if (sharedKeywords.length > 0) {
    score += sharedKeywords.length * 12;
    reasons.push({
      label: "Shared focus",
      detail: sharedKeywords.slice(0, 3).join(", "),
    });
  } else if (keywordHits.length > 0) {
    score += keywordHits.length * 10;
    reasons.push({
      label: "Shared focus",
      detail: keywordHits.slice(0, 3).join(", "),
    });
  }

  if (patent.trl_score >= 3) {
    score += 8;
    reasons.push({
      label: "Readiness",
      detail: `TRL ${patent.trl_score} suggests nearer-term collaboration potential`,
    });
  } else if (patent.ip_status?.toLowerCase().includes("granted")) {
    score += 6;
    reasons.push({
      label: "IP status",
      detail: "Granted IP strengthens licensing and partnership pathways",
    });
  }

  // Deduplicate reason labels keeping first detail
  const seen = new Set<string>();
  const uniqueReasons = reasons.filter((r) => {
    if (seen.has(r.label)) return false;
    seen.add(r.label);
    return true;
  });

  return { score: Math.min(score, 98), reasons: uniqueReasons.slice(0, 3) };
}

function signalsOverlap(keyword: string, company: Company): boolean {
  const hay = normalize(
    [company.name, company.intro, ...company.categories, company.category].join(
      " ",
    ),
  );
  const tokens = keyword.split(/[^a-z0-9⁺₂]+/i).filter((t) => t.length > 3);
  return tokens.some((t) => hay.includes(t.toLowerCase()));
}

export function matchCompaniesForPatent(
  patentId: number,
  limit = 6,
): CompanyMatch[] {
  const patent = patents.find((p) => p.id === patentId);
  if (!patent) return [];

  return companies
    .map((company) => {
      const { score, reasons } = scorePatentCompany(patent, company);
      return { company, score, patent_id: patent.id, reasons };
    })
    .filter((m) => m.score >= 24 && m.reasons.length > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function matchPatentsForCompany(
  companyId: number,
  limit = 6,
): PatentMatch[] {
  const company = companies.find((c) => c.id === companyId);
  if (!company) return [];

  return patents
    .map((patent) => {
      const { score, reasons } = scorePatentCompany(patent, company);
      const inventors = researchers.filter((r) =>
        patent.inventor_ids.includes(r.id),
      );
      return {
        patent,
        score,
        company_id: company.id,
        reasons,
        inventors,
      };
    })
    .filter((m) => m.score >= 24 && m.reasons.length > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function matchCompaniesForResearcher(
  researcherId: number,
  limit = 6,
): CompanyMatch[] {
  const owned = patents.filter((p) => p.inventor_ids.includes(researcherId));
  const byCompany = new Map<number, CompanyMatch>();

  for (const patent of owned) {
    for (const match of matchCompaniesForPatent(patent.id, 8)) {
      const existing = byCompany.get(match.company.id);
      if (!existing || match.score > existing.score) {
        byCompany.set(match.company.id, match);
      }
    }
  }

  return [...byCompany.values()]
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
