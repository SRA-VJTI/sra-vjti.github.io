const SHEET_ID = '1VbpdyT-QCQSP4-elPkiNcAAlTdTaA16GbHL40Wn6wrk';
const SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=0`;

// Handles quoted fields (commas, embedded newlines, escaped quotes) per RFC 4180.
export function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (c !== '\r') {
      field += c;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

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

function parsePeople(cell) {
  return (cell || '')
    .split(/[|,;]/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function normalizeUrl(cell) {
  const raw = (cell || '').trim();
  if (!raw || raw === '-' || raw.toLowerCase() === 'n/a') return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return '';
  return `https://${raw}`;
}

export function parseDateTimestamp(dateStr) {
  const raw = (dateStr || '').trim();
  if (!raw) return -Infinity;

  // Year only, e.g. "2024"
  if (/^\d{4}$/.test(raw)) {
    return Date.UTC(Number(raw), 0, 1);
  }

  // MM/YYYY or M/YYYY or MM-YYYY
  const monthYear = raw.match(/^(\d{1,2})[/-](\d{4})$/);
  if (monthYear) {
    return Date.UTC(Number(monthYear[2]), Number(monthYear[1]) - 1, 1);
  }

  // Standard dates like "21 August 2024", "August 2024", "Aug 2024", "2024-08-21"
  const parsed = Date.parse(raw);
  if (!Number.isNaN(parsed)) return parsed;

  // Fallback: extract any 4-digit year
  const yearMatch = raw.match(/\b(19|20)\d{2}\b/);
  if (yearMatch) {
    return Date.UTC(Number(yearMatch[0]), 0, 1);
  }

  return -Infinity;
}

export function sortPapersLatestFirst(papers) {
  return [...papers].sort(
    (a, b) => parseDateTimestamp(b.date) - parseDateTimestamp(a.date)
  );
}

export function parseResearchCSV(text) {
  const rows = parseCSV(text).filter((r) => r.some((cell) => cell.trim() !== ''));
  const [header, ...body] = rows;
  if (!header) return [];

  const idx = {
    name: findColumn(header, ['name', 'title', 'paper', 'paper name', 'paper title']),
    people: findColumn(header, ['people', 'people list', 'authors', 'author', 'researchers']),
    venue: findColumn(header, [
      'conference workshop',
      'conference',
      'workshop',
      'venue',
      'journal',
      'conference journal',
    ]),
    date: findColumn(header, ['month year', 'date', 'year', 'published']),
    paperLink: findColumn(header, ['paper link', 'paper url', 'paper', 'link', 'pdf', 'doi']),
    codeLink: findColumn(header, [
      'website code link',
      'website code',
      'code website link',
      'code website',
      'code link',
      'website link',
      'website',
      'code',
      'project link',
      'repo',
      'github',
    ]),
  };

  if (idx.name === -1) return [];

  const cell = (row, col) => (col >= 0 ? row[col] || '' : '');

  return body
    .filter((r) => cell(r, idx.name).trim())
    .map((r) => ({
      name: cell(r, idx.name).trim(),
      people: parsePeople(cell(r, idx.people)),
      venue: cell(r, idx.venue).trim(),
      date: cell(r, idx.date).trim(),
      paperLink: normalizeUrl(cell(r, idx.paperLink)),
      codeLink: normalizeUrl(cell(r, idx.codeLink)),
    }));
}

// Fetches the public research Google Sheet (published as CSV) and shapes rows
// to match the `papers:` entries in content/research.md, so the caller can
// swap between live and static data without touching the rendering layer.
export async function fetchResearchFromSheet() {
  const res = await fetch(SHEET_CSV_URL);
  if (!res.ok) {
    throw new Error(`Research sheet fetch failed: ${res.status}`);
  }
  const text = await res.text();
  return parseResearchCSV(text);
}
