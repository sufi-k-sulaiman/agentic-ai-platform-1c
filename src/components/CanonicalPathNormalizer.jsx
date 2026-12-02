import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PAGES } from '@/pages.config';
import { pagePath } from '@/lib/slugs';

/**
 * Collapses every legacy or differently-cased URL onto the canonical
 * lowercase, hyphenated one (/CyberShield and /cyber-shield both resolve to
 * /cyber-shield), so search engines see a single URL per page.
 */
const EXTRA_PAGES = [
  'AIAutomation',
  'Top100Questions',
  'BlogEcommerceAIAutomation',
  'BlogDigitalCommerceStrategy',
  'BlogTechTrendsEnterpriseAI',
  'AuthorSufiKhanSulaiman',
  'Insights',
];

// Built lazily: PAGES lives in pages.config, which imports Layout, which renders
// this component. Reading PAGES at module scope would hit it before it is
// initialised and crash the whole bundle on load.
let canonicalByLegacyPath = null;

const getCanonicalMap = () => {
  if (canonicalByLegacyPath) return canonicalByLegacyPath;
  const map = {};
  const names = new Set([...Object.keys(PAGES || {}), ...EXTRA_PAGES]);
  names.forEach((name) => {
    const slug = pagePath(name);
    if (!slug) {
      map['/home'] = '/';
      return;
    }
    map[`/${name}`.toLowerCase()] = `/${slug}`;
  });
  canonicalByLegacyPath = map;
  return map;
};

export default function CanonicalPathNormalizer() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const canonical = getCanonicalMap()[pathname.toLowerCase()];
    if (!canonical || canonical === pathname) return;
    window.history.replaceState(window.history.state, '', `${canonical}${search}${hash}`);
  }, [pathname, search, hash]);

  return null;
}