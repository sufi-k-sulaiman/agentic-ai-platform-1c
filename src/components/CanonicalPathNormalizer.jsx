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

const canonicalByLegacyPath = (() => {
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
  return map;
})();

export default function CanonicalPathNormalizer() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const canonical = canonicalByLegacyPath[pathname.toLowerCase()];
    if (!canonical || canonical === pathname) return;
    window.history.replaceState(window.history.state, '', `${canonical}${search}${hash}`);
  }, [pathname, search, hash]);

  return null;
}