import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { seoPages } from '@/lib/seoConfig';

/**
 * Collapses case-variant duplicates of the same page (/cities vs /Cities) onto
 * the registry's canonical casing, so search engines see one URL per page.
 */
const canonicalByLowerPath = (() => {
  const map = {};
  Object.values(seoPages).forEach((page) => {
    if (page?.url) map[page.url.toLowerCase()] = page.url;
  });
  return map;
})();

export default function CanonicalPathNormalizer() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const canonical = canonicalByLowerPath[pathname.toLowerCase()];
    if (!canonical || canonical === pathname) return;
    window.history.replaceState(window.history.state, '', `${canonical}${search}${hash}`);
  }, [pathname, search, hash]);

  return null;
}