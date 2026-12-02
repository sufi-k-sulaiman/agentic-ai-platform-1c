import SupportArticle1 from '@/pages/SupportArticle1';
import SupportArticle2 from '@/pages/SupportArticle2';
import SupportArticle3 from '@/pages/SupportArticle3';
import SupportArticle4 from '@/pages/SupportArticle4';
import SupportArticle5 from '@/pages/SupportArticle5';
import SupportArticle6 from '@/pages/SupportArticle6';
import SupportArticle7 from '@/pages/SupportArticle7';
import SupportArticle8 from '@/pages/SupportArticle8';
import SupportArticle9 from '@/pages/SupportArticle9';
import SupportArticle10 from '@/pages/SupportArticle10';

/**
 * Help-centre articles served at descriptive, hyphenated URLs (/help/<slug>).
 * The legacy /SupportArticleN routes stay reachable, but each article's
 * canonical URL is the descriptive one listed here.
 */
export const helpArticles = [
  { slug: 'creating-your-first-ai-agent', pageName: 'SupportArticle1', Page: SupportArticle1 },
  { slug: 'api-authentication-guide', pageName: 'SupportArticle2', Page: SupportArticle2 },
  { slug: 'understanding-rate-limits', pageName: 'SupportArticle3', Page: SupportArticle3 },
  { slug: 'troubleshooting-common-errors', pageName: 'SupportArticle4', Page: SupportArticle4 },
  { slug: 'best-practices-for-production', pageName: 'SupportArticle5', Page: SupportArticle5 },
  { slug: 'integrating-with-third-party-services', pageName: 'SupportArticle6', Page: SupportArticle6 },
  { slug: 'monitoring-agent-performance', pageName: 'SupportArticle7', Page: SupportArticle7 },
  { slug: 'managing-your-subscription', pageName: 'SupportArticle8', Page: SupportArticle8 },
  { slug: 'team-management-and-permissions', pageName: 'SupportArticle9', Page: SupportArticle9 },
  { slug: 'data-security-and-compliance', pageName: 'SupportArticle10', Page: SupportArticle10 },
];

export const helpArticlePath = (slug) => `/help/${slug}`;