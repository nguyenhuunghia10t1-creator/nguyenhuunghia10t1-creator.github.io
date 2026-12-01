import { marked } from 'marked';
import qaRaw from '../../content/evidence/qa-bank.json';
import ledgerRaw from '../../content/evidence/ledger.json';

export interface KpiItem {
  label: string;
  value: string;
  sub: string;
  badge: string;
}

export interface BmcBlockData {
  id: string;
  code: string;
  title: string;
  speaker: string;
  mssv: string;
  nextSpeaker: string;
  headline: string;
  tagline: string;
  bmcSummary: string;
  kpis: KpiItem[];
  highlights: string[];
  bodyMarkdown: string;
  bodyHtml: string;
  sourceFile: string;
}

export interface QaItem {
  id: string;
  block: string;
  tags: string[];
  question: string;
  shortAnswer: string;
  evidence: string[];
  guardrail: string;
}

export interface EvidenceBadgeDef {
  code: string;
  label: string;
  color: string;
  desc: string;
}

export interface ContradictionItem {
  old: string;
  issue: string;
  fix: string;
}

export interface LedgerEntry {
  id: string;
  category: string;
  summary: string;
  implication: string;
}

// Browser-native lightweight YAML frontmatter parser tailored for content/bmc/*.md
function parseFrontmatter(raw: string): { meta: Record<string, unknown>; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: normalized };

  const yamlText = match[1];
  const body = match[2].trim();
  const lines = yamlText.split('\n');
  const meta: Record<string, unknown> = {};

  let currentArrayKey: string | null = null;
  let currentObjectItem: Record<string, string> | null = null;

  const stripQuotes = (s: string) => {
    const t = s.trim();
    if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
      return t.slice(1, -1);
    }
    return t;
  };

  for (const rawLine of lines) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue;

    // Nested property inside an array of objects (e.g. "    value: ...")
    const nestedProp = rawLine.match(/^\s{4,}([a-zA-Z0-9_]+):\s*(.*)$/);
    if (nestedProp && currentArrayKey && currentObjectItem) {
      currentObjectItem[nestedProp[1]] = stripQuotes(nestedProp[2]);
      continue;
    }

    // Start of object item inside array (e.g. "  - label: ...")
    const arrayObjStart = rawLine.match(/^\s{2,}-\s+([a-zA-Z0-9_]+):\s*(.*)$/);
    if (arrayObjStart && currentArrayKey) {
      const arr = (meta[currentArrayKey] as unknown[]) ?? [];
      currentObjectItem = { [arrayObjStart[1]]: stripQuotes(arrayObjStart[2]) };
      arr.push(currentObjectItem);
      meta[currentArrayKey] = arr;
      continue;
    }

    // Simple string item inside array (e.g. '  - "Some text"')
    const arrayStrItem = rawLine.match(/^\s{2,}-\s+(.*)$/);
    if (arrayStrItem && currentArrayKey) {
      currentObjectItem = null;
      const arr = (meta[currentArrayKey] as string[]) ?? [];
      arr.push(stripQuotes(arrayStrItem[1]));
      meta[currentArrayKey] = arr;
      continue;
    }

    // Top-level key: value or key: (array start)
    const topKey = rawLine.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (topKey) {
      const key = topKey[1];
      const val = topKey[2].trim();
      currentObjectItem = null;
      if (val === '') {
        currentArrayKey = key;
        meta[key] = [];
      } else {
        currentArrayKey = null;
        meta[key] = stripQuotes(val);
      }
    }
  }

  return { meta, body };
}

const rawModules = import.meta.glob('../../content/pitch/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const parsedBlocks: BmcBlockData[] = Object.entries(rawModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, raw]) => {
    const { meta, body } = parseFrontmatter(raw);
    const html = marked.parse(body, { async: false }) as string;
    const fileName = path.split('/').pop() ?? path;
    return {
      id: String(meta.id ?? fileName.replace('.md', '')),
      code: String(meta.code ?? ''),
      title: String(meta.title ?? ''),
      speaker: String(meta.speaker ?? ''),
      mssv: String(meta.mssv ?? ''),
      nextSpeaker: String(meta.nextSpeaker ?? ''),
      headline: String(meta.headline ?? ''),
      tagline: String(meta.tagline ?? ''),
      bmcSummary: String(meta.bmcSummary ?? ''),
      kpis: Array.isArray(meta.kpis) ? (meta.kpis as KpiItem[]) : [],
      highlights: Array.isArray(meta.highlights) ? (meta.highlights as string[]) : [],
      bodyMarkdown: body,
      bodyHtml: html,
      sourceFile: `content/pitch/${fileName}`,
    };
  });

export function getAllBmcBlocks(): BmcBlockData[] {
  return parsedBlocks;
}

export function getBmcBlock(id: string): BmcBlockData {
  const found = parsedBlocks.find((b) => b.id === id);
  if (!found) {
    throw new Error(`Missing BMC Markdown block: ${id}`);
  }
  return found;
}

export const qaBank: QaItem[] = qaRaw as QaItem[];
export const evidenceBadges: EvidenceBadgeDef[] = ledgerRaw.badges as EvidenceBadgeDef[];
export const contradictionLog: ContradictionItem[] = ledgerRaw.contradictions as ContradictionItem[];
export const evidenceLedger: LedgerEntry[] = ledgerRaw.ledger as LedgerEntry[];
