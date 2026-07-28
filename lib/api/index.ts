import { companies, patents, researchers } from "@/lib/mock/data";
import {
  matchCompaniesForPatent,
  matchCompaniesForResearcher,
  matchPatentsForCompany,
} from "@/lib/mock/match";
import type {
  Company,
  CompanyListParams,
  CompanyMatch,
  Patent,
  PatentListParams,
  PatentMatch,
  Researcher,
  ResearcherListParams,
} from "@/lib/types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

async function fetchApi<T>(path: string): Promise<T | null> {
  if (!API_BASE) return null;
  const res = await fetch(`${API_BASE}${path}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`API ${path} failed: ${res.status}`);
  return res.json() as Promise<T>;
}

function filterPatents(list: Patent[], params: PatentListParams = {}): Patent[] {
  let result = [...list];
  const q = params.q?.trim().toLowerCase();
  if (q) {
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q),
    );
  }
  if (params.keyword) {
    const kw = params.keyword.toLowerCase();
    result = result.filter((p) =>
      p.keywords.some((k) => k.toLowerCase() === kw || k.toLowerCase().includes(kw)),
    );
  }
  if (params.trl) {
    const trl = Number(params.trl);
    if (!Number.isNaN(trl)) {
      result = result.filter((p) => p.trl_score === trl);
    }
  }
  if (params.ip_status) {
    const status = params.ip_status.toLowerCase();
    result = result.filter((p) => p.ip_status?.toLowerCase() === status);
  }
  return result;
}

export async function getPatents(params: PatentListParams = {}): Promise<Patent[]> {
  const query = new URLSearchParams();
  if (params.q) query.set("q", params.q);
  if (params.keyword) query.set("keyword", params.keyword);
  if (params.trl) query.set("trl", params.trl);
  if (params.ip_status) query.set("ip_status", params.ip_status);
  const qs = query.toString();

  const remote = await fetchApi<Patent[]>(`/api/patents${qs ? `?${qs}` : ""}`).catch(
    () => null,
  );
  if (remote) return remote;
  return filterPatents(patents, params);
}

export async function getPatent(slug: string): Promise<Patent | null> {
  const remote = await fetchApi<Patent>(`/api/patents/${slug}`).catch(() => null);
  if (remote) return remote;
  return patents.find((p) => p.slug === slug) ?? null;
}

export async function getResearchers(
  params: ResearcherListParams = {},
): Promise<Researcher[]> {
  const query = new URLSearchParams();
  if (params.q) query.set("q", params.q);
  const qs = query.toString();
  const remote = await fetchApi<Researcher[]>(
    `/api/researchers${qs ? `?${qs}` : ""}`,
  ).catch(() => null);
  if (remote) return remote;

  let list = [...researchers];
  const q = params.q?.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.department?.toLowerCase().includes(q) ||
        r.title?.toLowerCase().includes(q),
    );
  }
  return list;
}

export async function getResearcher(id: number): Promise<Researcher | null> {
  const remote = await fetchApi<Researcher>(`/api/researchers/${id}`).catch(
    () => null,
  );
  if (remote) return remote;
  return researchers.find((r) => r.id === id) ?? null;
}

export async function getCompanies(
  params: CompanyListParams = {},
): Promise<Company[]> {
  const query = new URLSearchParams();
  if (params.q) query.set("q", params.q);
  if (params.category) query.set("category", params.category);
  const qs = query.toString();
  const remote = await fetchApi<Company[]>(
    `/api/companies${qs ? `?${qs}` : ""}`,
  ).catch(() => null);
  if (remote) return remote;

  let list = [...companies];
  const q = params.q?.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.intro.toLowerCase().includes(q) ||
        c.categories.some((cat) => cat.toLowerCase().includes(q)),
    );
  }
  if (params.category) {
    list = list.filter(
      (c) =>
        c.category === params.category ||
        c.categories.includes(params.category!),
    );
  }
  return list;
}

export async function getCompany(slug: string): Promise<Company | null> {
  const remote = await fetchApi<Company>(`/api/companies/${slug}`).catch(
    () => null,
  );
  if (remote) return remote;
  return companies.find((c) => c.slug === slug) ?? null;
}

export async function getPatentInventors(patentId: number): Promise<Researcher[]> {
  const patent = patents.find((p) => p.id === patentId);
  if (!patent) return [];
  return researchers.filter((r) => patent.inventor_ids.includes(r.id));
}

export async function getResearcherPatents(
  researcherId: number,
): Promise<Patent[]> {
  return patents.filter((p) => p.inventor_ids.includes(researcherId));
}

export async function getMatchesForPatent(
  patentId: number,
): Promise<CompanyMatch[]> {
  const remote = await fetchApi<CompanyMatch[]>(
    `/api/patents/${patentId}/matches`,
  ).catch(() => null);
  if (remote) return remote;
  return matchCompaniesForPatent(patentId);
}

export async function getMatchesForCompany(
  companyId: number,
): Promise<PatentMatch[]> {
  const remote = await fetchApi<PatentMatch[]>(
    `/api/companies/${companyId}/matches`,
  ).catch(() => null);
  if (remote) return remote;
  return matchPatentsForCompany(companyId);
}

export async function getMatchesForResearcher(
  researcherId: number,
): Promise<CompanyMatch[]> {
  const remote = await fetchApi<CompanyMatch[]>(
    `/api/researchers/${researcherId}/matches`,
  ).catch(() => null);
  if (remote) return remote;
  return matchCompaniesForResearcher(researcherId);
}

export function getAllKeywords(): string[] {
  const set = new Set<string>();
  for (const p of patents) {
    for (const k of p.keywords) set.add(k);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

export function getCompanyCategories(): string[] {
  const set = new Set<string>();
  for (const c of companies) {
    set.add(c.category);
    for (const cat of c.categories) set.add(cat);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}
