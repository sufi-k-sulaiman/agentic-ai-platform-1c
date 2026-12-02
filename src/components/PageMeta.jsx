import { Helmet } from 'react-helmet-async';
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, seoPages } from '@/lib/seoConfig';
import { pagePath, slugifyPath } from '@/lib/slugs';
import { getBlogFAQs } from '@/lib/blogFAQs';

/**
 * PageMeta - Comprehensive SEO component with structured data support.
 *
 * Supports JSON-LD schemas: BreadcrumbList (auto), BlogPosting, FAQPage,
 * HowTo, Service, Course, LocalBusiness, and Article.
 *
 * @param {string} title - Page title (without site name suffix)
 * @param {string} description - Meta description
 * @param {string} url - URL path (e.g. '/about')
 * @param {string[]} [keywords] - Meta keywords
 * @param {string} [image] - Open Graph / Twitter image URL
 * @param {boolean} [noIndex] - If true, sets robots noindex
 * @param {Object} [article] - BlogPosting schema: { author, datePublished, image, section, tags }
 * @param {Array} [faq] - FAQ schema: [{ question, answer }]
 * @param {Object} [howTo] - HowTo schema: { name, description, steps: [{ name, text }] }
 * @param {Object} [service] - Service schema: { type, areaServed, provider }
 * @param {Object} [course] - Course schema: { name, provider, description, rating, reviewCount }
 * @param {Object} [localBusiness] - LocalBusiness schema: { name, address, telephone }
 * @param {Object[]} [schemas] - Additional custom JSON-LD schema objects
 * @param {Object} [collectionPage] - If true, generates CollectionPage schema
 * @param {Object} [speakable] - Speakable schema: { cssSelectors: ['h1', '.summary'] }
 * @param {Array} [breadcrumbs] - Custom breadcrumb path: [{ name, url }]
 * @param {Object} [prevNext] - Pagination: { prev: { url, title }, next: { url, title } }
 * @param {Object} [video] - VideoObject schema: { name, description, thumbnailUrl, uploadDate, duration }
 * @param {Object} [event] - Event schema: { name, startDate, endDate, location, offers }
 * @param {Object} [jobPosting] - JobPosting schema: { title, description, datePosted, location }
 * @param {Object} [product] - Product schema: { name, brand, category, offers: { price, currency }, rating, reviewCount }
 * @param {Object} [webPage] - WebPage schema overrides: { type, lastReviewed, breadcrumb }
 * @param {Object} [review] - Review schema: { author, rating, body }
 */
export default function PageMeta({
  title,
  description,
  url,
  keywords = [],
  image,
  noIndex = false,
  article,
  faq,
  howTo,
  service,
  course,
  localBusiness,
  collectionPage = false,
  schemas = [],
  speakable,
  breadcrumbs,
  prevNext,
  video,
  event,
  jobPosting,
  product,
  webPage,
  review,
}) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const siteUrl = SITE_URL;
  // Resolve the canonical to this page's real route. Routes are PascalCase page names;
  // many pages pass a lowercase/kebab `url`, which would canonicalize to a URL that 404s.
  const normalizePath = (p) => (p || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const matchedPage = (url && url !== '/')
    ? Object.values(seoPages).find(
        (p) => normalizePath(p.pageName) === normalizePath(url) || normalizePath(p.url) === normalizePath(url)
      )
    : null;
  const canonicalPath = (() => {
    if (!url || url === '/') return '/';
    // Canonical URLs are always lowercase and hyphenated.
    if (matchedPage) return '/' + pagePath(matchedPage.pageName);
    return slugifyPath(url);
  })();
  // Each page's own summary wins; the site tagline is only a last resort.
  const resolvedDescription = description || matchedPage?.description || SITE_DESCRIPTION;
  const fullUrl = `${siteUrl}${canonicalPath}`;
  const ogImage = (image && !image.includes('unsplash.com')) ? image : 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68fe34ce85471ea8927c980f/01840dc23_1C-logo.png';
  const robotsContent = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  // BreadcrumbList structured data
  const breadcrumbJsonLd = breadcrumbs
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${siteUrl}${slugifyPath(item.url)}`,
        })),
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: title, item: fullUrl },
        ],
      };

  // BlogPosting structured data
  const articleJsonLd = article
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description,
        image: article.image || ogImage,
        datePublished: article.datePublished,
        dateModified: article.dateModified || article.datePublished,
        author: {
          '@type': 'Person',
          name: article.author || '1C Platform Team',
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: SITE_NAME,
          logo: {
            '@type': 'ImageObject',
            url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68fe34ce85471ea8927c980f/01840dc23_1C-logo.png',
          },
        },
        mainEntityOfPage: fullUrl,
        url: fullUrl,
        ...(article.section ? { articleSection: article.section } : {}),
        ...(article.tags ? { keywords: article.tags.join(', ') } : {}),
        ...(article.wordCount ? { wordCount: article.wordCount } : {}),
        ...(article.timeRequired ? { timeRequired: article.timeRequired } : {}),
      }
    : null;

  // Auto-lookup FAQs from registry for blog posts that don't pass their own
  const effectiveFaq = faq && faq.length > 0 ? faq : (url && url.startsWith('/Blog') ? getBlogFAQs(url.slice(1)) : []);

  // FAQPage structured data
  const faqJsonLd =
    effectiveFaq && effectiveFaq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: effectiveFaq.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }
      : null;

  // HowTo structured data
  const howToJsonLd = howTo
    ? {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: howTo.name || title,
        description: howTo.description || description,
        step: howTo.steps.map((step, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: step.name,
          text: step.text,
          url: `${fullUrl}#step-${idx + 1}`,
        })),
      }
    : null;

  // Service structured data
  const serviceJsonLd = service
    ? {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: service.type || 'AI Platform Service',
        provider: {
          '@type': 'Organization',
          name: SITE_NAME,
        },
        areaServed: service.areaServed || 'Worldwide',
        description,
        url: fullUrl,
        ...(service.provider ? { provider: { '@type': 'Organization', name: service.provider } } : {}),
      }
    : null;

  // Course structured data
  const courseJsonLd = course
    ? {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: course.name || title,
        description: course.description || description,
        provider: {
          '@type': 'Organization',
          name: course.provider || SITE_NAME,
        },
        url: fullUrl,
        ...(course.rating
          ? {
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: course.rating,
                reviewCount: course.reviewCount || 1,
              },
            }
          : {}),
      }
    : null;

  // LocalBusiness structured data
  const localBusinessJsonLd = localBusiness
    ? {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: localBusiness.name || SITE_NAME,
        description,
        url: fullUrl,
        ...(localBusiness.address
          ? {
              address: {
                '@type': 'PostalAddress',
                streetAddress: localBusiness.address.street || '',
                addressLocality: localBusiness.address.locality || '',
                addressRegion: localBusiness.address.region || '',
                postalCode: localBusiness.address.postalCode || '',
                addressCountry: localBusiness.address.country || 'CA',
              },
            }
          : {}),
        ...(localBusiness.telephone ? { telephone: localBusiness.telephone } : {}),
      }
    : null;

  // CollectionPage structured data (a full object passed in is used as-is)
  const collectionPageJsonLd = collectionPage
    ? typeof collectionPage === 'object'
      ? { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, url: fullUrl, ...collectionPage }
      : {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          description,
          url: fullUrl,
        }
    : null;

  // Speakable structured data (for voice search optimization)
  const speakableJsonLd = speakable
    ? {
        '@context': 'https://schema.org',
        '@type': 'Speakable',
        url: fullUrl,
        cssSelector: speakable.cssSelectors || ['h1'],
      }
    : null;

  // VideoObject structured data
  const videoJsonLd = video
    ? {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: video.name || title,
        description: video.description || description,
        thumbnailUrl: video.thumbnailUrl || [ogImage],
        uploadDate: video.uploadDate,
        ...(video.duration ? { duration: video.duration } : {}),
        url: fullUrl,
      }
    : null;

  // Event structured data
  const eventJsonLd = event
    ? {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: event.name || title,
        description: event.description || description,
        startDate: event.startDate,
        ...(event.endDate ? { endDate: event.endDate } : {}),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: event.attendanceMode || 'https://schema.org/OfflineEventAttendanceMode',
        location: event.location
          ? {
              '@type': event.location.type || 'Place',
              name: event.location.name,
              ...(event.location.address
                ? {
                    address: {
                      '@type': 'PostalAddress',
                      ...event.location.address,
                    },
                  }
                : {}),
            }
          : { '@type': 'Place', name: 'Online' },
        ...(event.offers
          ? {
              offers: {
                '@type': 'Offer',
                price: event.offers.price || '0',
                priceCurrency: event.offers.currency || 'USD',
                availability: 'https://schema.org/InStock',
                url: fullUrl,
              },
            }
          : {}),
        url: fullUrl,
      }
    : null;

  // JobPosting structured data
  const jobPostingJsonLd = jobPosting
    ? {
        '@context': 'https://schema.org',
        '@type': 'JobPosting',
        title: jobPosting.title,
        description: jobPosting.description,
        datePosted: jobPosting.datePosted,
        ...(jobPosting.validThrough ? { validThrough: jobPosting.validThrough } : {}),
        hiringOrganization: {
          '@type': 'Organization',
          name: SITE_NAME,
        },
        jobLocation: jobPosting.location
          ? {
              '@type': 'Place',
              address: {
                '@type': 'PostalAddress',
                ...jobPosting.location,
              },
            }
          : {
              '@type': 'Place',
              address: { '@type': 'PostalAddress', addressCountry: 'CA' },
            },
        ...(jobPosting.employmentType
          ? { employmentType: jobPosting.employmentType }
          : { employmentType: 'FULL_TIME' }),
      }
    : null;

  // Product structured data
  const productJsonLd = product
    ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name || title,
        description: product.description || description,
        brand: {
          '@type': 'Brand',
          name: product.brand || SITE_NAME,
        },
        ...(product.category ? { category: product.category } : {}),
        ...(product.offers
          ? {
              offers: {
                '@type': 'Offer',
                price: product.offers.price || '0',
                priceCurrency: product.offers.currency || 'USD',
                availability: 'https://schema.org/InStock',
                url: fullUrl,
              },
            }
          : {}),
        ...(product.rating
          ? {
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: product.rating,
                reviewCount: product.reviewCount || 1,
              },
            }
          : {}),
      }
    : null;

  // WebPage structured data (base schema for all pages)
  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': webPage?.type || 'WebPage',
    name: title,
    description,
    url: fullUrl,
    inLanguage: 'en',
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: SITE_NAME,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: SITE_NAME,
    },
    ...(webPage?.lastReviewed ? { lastReviewed: webPage.lastReviewed } : {}),
  };

  // Review structured data
  const reviewJsonLd = review
    ? {
        '@context': 'https://schema.org',
        '@type': 'Review',
        itemReviewed: {
          '@type': 'SoftwareApplication',
          name: review.itemName || title,
        },
        author: {
          '@type': 'Person',
          name: review.author || '1C Platform Team',
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: review.rating || 5,
          bestRating: 5,
        },
        ...(review.body ? { reviewBody: review.body } : {}),
      }
    : null;

  // Collect all JSON-LD schemas
  const allSchemas = [
    webPageJsonLd,
    breadcrumbJsonLd,
    articleJsonLd,
    faqJsonLd,
    howToJsonLd,
    serviceJsonLd,
    courseJsonLd,
    localBusinessJsonLd,
    collectionPageJsonLd,
    speakableJsonLd,
    videoJsonLd,
    eventJsonLd,
    jobPostingJsonLd,
    productJsonLd,
    reviewJsonLd,
    ...schemas,
  ].filter(Boolean);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <meta name="keywords" content={keywords.join(', ')} />
      <meta name="robots" content={robotsContent} />

      {/* Open Graph */}
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={image ? title : '1C Platform - Agentic AI for Enterprise'} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_US" />
      {article?.author && <meta property="article:author" content={article.author} />}
      {article?.datePublished && <meta property="article:published_time" content={article.datePublished} />}
      {article?.section && <meta property="article:section" content={article.section} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />

      {/* hreflang */}
      <link rel="alternate" href={fullUrl} hrefLang="en" />
      <link rel="alternate" href={fullUrl} hrefLang="x-default" />

      {/* Pagination prev/next */}
      {prevNext?.prev && <link rel="prev" href={`${siteUrl}${prevNext.prev.url}`} />}
      {prevNext?.next && <link rel="next" href={`${siteUrl}${prevNext.next.url}`} />}

      {/* JSON-LD Structured Data */}
      {allSchemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}