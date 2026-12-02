import { pagePath } from '@/lib/slugs';

export function createPageUrl(pageName: string) {
    // Lowercase, hyphenated public URLs (/cyber-shield, /blog/agentic-ai-roi).
    // Legacy PascalCase routes stay reachable and self-redirect to these.
    return '/' + pagePath(pageName);
}