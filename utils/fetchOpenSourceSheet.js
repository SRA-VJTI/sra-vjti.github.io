import { parseCSV } from './fetchResearchSheet';

const SHEET_ID = '1H4D__lUpKynPVgzySGjCiX2DuA4HCj6aygi68v6M5fo';
const SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=0`;

function normalizeHeader(h) {
  return (h || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function findColumn(headers, candidates) {
  const normalized = headers.map(normalizeHeader);
  for (const candidate of candidates) {
    const idx = normalized.indexOf(candidate);
    if (idx !== -1) return idx;
  }
  return -1;
}

function normalizeUrl(cell) {
  const raw = (cell || '').trim();
  if (!raw || raw === '-' || raw.toLowerCase() === 'n/a') return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return '';
  return `https://${raw}`;
}

export function parseOpenSourceCSV(text) {
  const rows = parseCSV(text).filter((r) => r.some((cell) => cell.trim() !== ''));
  const [header, ...body] = rows;
  if (!header) return [];

  const idx = {
    contributor: findColumn(header, ['contributor', 'name', 'student', 'author']),
    year: findColumn(header, ['year', 'date']),
    organization: findColumn(header, ['organization', 'org']),
    program: findColumn(header, ['program', 'programme', 'event']),
    description: findColumn(header, ['description', 'desc', 'summary', 'project']),
    pr: findColumn(header, ['pr link', 'pr', 'pull request', 'report', 'link']),
    github: findColumn(header, ['github link', 'github', 'profile', 'repo']),
  };

  if (idx.contributor === -1 || idx.year === -1) return [];

  const cell = (row, col) => (col >= 0 ? row[col] || '' : '');

  return body
    .filter((r) => cell(r, idx.contributor).trim())
    .map((r) => ({
      contributor: cell(r, idx.contributor).trim(),
      year: cell(r, idx.year).trim(),
      organization: cell(r, idx.organization).trim(),
      program: cell(r, idx.program).trim(),
      description: cell(r, idx.description).trim(),
      pr: normalizeUrl(cell(r, idx.pr)),
      github: normalizeUrl(cell(r, idx.github)),
    }));
}

export async function fetchOpenSourceFromSheet() {
  const res = await fetch(SHEET_CSV_URL);
  if (!res.ok) {
    throw new Error(`Open Source sheet fetch failed: ${res.status}`);
  }
  const text = await res.text();
  return parseOpenSourceCSV(text);
}
