/**
 * URL slug standard: lowercase, hyphenated.
 *
 * Page names are PascalCase (CyberShield, BlogAgenticAIROI). This module turns
 * them into the public URL slug, so every link, canonical tag and sitemap entry
 * derives from one source of truth.
 */

// Recognised acronyms, so runs of capitals split sensibly: AIROI -> ai-roi
const ACRONYMS = [
  'AI', 'ROI', 'API', 'ERP', 'CRM', 'LLM', 'SOC', 'GDPR', 'HIPAA', 'ISO', 'UX', 'UI',
  'B2B', 'SaaS', 'SEO', 'GEO', 'KPI', 'SQL', 'RAG', 'NLP', 'BI', 'HR', 'IT', 'OT',
  'SDK', 'CLI', 'MFA', 'SSO', 'PDF', 'RPA', 'GPU', 'CPU', 'IoT', 'BPM', 'ETL',
  'MVP', 'TCO', 'NPS', 'CAC', 'LTV', 'POC', 'POV', 'PaaS', 'EU', 'US', '3D', 'GPT',
];

const SORTED_ACRONYMS = [...ACRONYMS].sort((a, b) => b.length - a.length);

// Pages whose public URL is not a straight slug of the page name.
const SLUG_OVERRIDES = {
  Home: '',
  Top100Questions: 'top-100-questions',
  AuthorSufiKhanSulaiman: 'author/sufi-khan-sulaiman',
};

const CONNECTORS = ['vs', 'and', 'or', 'for', 'to', 'in', 'of', 'the', 'with'];

const isConnectorAt = (text, index) =>
  CONNECTORS.some(
    (word) =>
      text.startsWith(word, index) &&
      (index + word.length === text.length || /[A-Z]/.test(text[index + word.length]))
  );

export function toSlug(name = '') {
  const text = String(name).replace(/[^A-Za-z0-9]+/g, '');
  if (!text) return '';

  const words = [];
  let i = 0;

  while (i < text.length) {
    const acronym = SORTED_ACRONYMS.find((candidate) => text.startsWith(candidate, i));

    if (acronym) {
      const next = text[i + acronym.length];
      const afterNext = text[i + acronym.length + 1];
      // Accept the acronym when it ends the name, runs into another capital,
      // is pluralised ("APIs" -> apis), or is followed by a connector word
      // ("AIvsTraditional" -> ai-vs-traditional).
      const plural = next === 's' && (afterNext === undefined || /[A-Z]/.test(afterNext));
      if (plural) {
        words.push(acronym + 's');
        i += acronym.length + 1;
        continue;
      }
      if (next === undefined || /[A-Z0-9]/.test(next) || isConnectorAt(text, i + acronym.length)) {
        words.push(acronym);
        i += acronym.length;
        continue;
      }
    }

    if (/[A-Z]/.test(text[i])) {
      let end = i + 1;
      while (end < text.length && /[a-z0-9]/.test(text[end])) end += 1;
      words.push(text.slice(i, end));
      i = end;
      continue;
    }

    let end = i;
    while (end < text.length && /[a-z0-9]/.test(text[end])) end += 1;
    words.push(text.slice(i, end));
    i = end;
  }

  return words.map((word) => word.toLowerCase()).join('-');
}

/** Public path (no leading slash) for a page name. Home is the root. */
export function pagePath(pageName = '') {
  if (Object.prototype.hasOwnProperty.call(SLUG_OVERRIDES, pageName)) {
    return SLUG_OVERRIDES[pageName];
  }
  // Blog articles live under /blog/<slug>
  if (/^Blog[A-Z]/.test(pageName)) {
    return `blog/${toSlug(pageName.slice(4))}`;
  }
  return toSlug(pageName);
}

/** Canonicalise a path that is a single PascalCase page name. Other paths pass through. */
export function slugifyPath(path = '/') {
  if (!path || path === '/') return '/';
  const segments = path.split('/').filter(Boolean);
  if (segments.length === 1 && /^[A-Z]/.test(segments[0])) {
    return `/${pagePath(segments[0])}`;
  }
  return path;
}