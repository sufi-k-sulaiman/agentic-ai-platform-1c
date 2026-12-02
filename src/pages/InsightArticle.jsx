import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import PageMeta from '@/components/PageMeta';
import FAQSection from '@/components/seo/FAQSection';
import ArticleSections from '@/components/insights/ArticleSections';
import InsightCard from '@/components/insights/InsightCard';
import { slugifyPath } from '@/lib/slugs';
import {
  getInsightBySlug,
  getRelatedInsights,
  insightClusters,
  formatInsightDate,
} from '@/lib/insightArticles';

export default function InsightArticle() {
  const { slug } = useParams();
  const article = getInsightBySlug(slug);

  useEffect(() => {
    if (article) return;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, [article]);

  if (!article) {
    return (
      <div className="bg-white min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Article not found</h1>
          <p className="text-gray-600 mb-8">
            This insight may have been moved. Browse the full library instead.
          </p>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 bg-[#003DA5] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#00317f] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All insights
          </Link>
        </div>
      </div>
    );
  }

  const cluster = insightClusters.find((c) => c.id === article.cluster);
  const related = getRelatedInsights(article.slug, 3);
  const url = `/insights/${article.slug}`;

  return (
    <div className="bg-white">
      <PageMeta
        title={article.title}
        description={article.description}
        url={url}
        keywords={article.keywords}
        image={article.image}
        article={{
          author: article.author,
          datePublished: article.date,
          image: article.image,
          section: cluster?.name || 'Insights',
          tags: article.keywords,
        }}
        faq={article.faqs?.map((f) => ({ question: f.q, answer: f.a }))}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Insights', url: '/insights' },
          { name: article.title, url },
        ]}
      />

      <article className="max-w-3xl mx-auto px-6 pt-10 pb-16">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-[#003DA5]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/insights" className="hover:text-[#003DA5]">
            Insights
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">{cluster?.name}</span>
        </nav>

        <span className="inline-block px-3 py-1 rounded-full bg-[#003DA5]/10 text-[#003DA5] text-xs font-semibold uppercase tracking-wide mb-5">
          {cluster?.name}
        </span>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-5">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600 mb-8">
          <span>By {article.author}</span>
          <span>•</span>
          <span>{formatInsightDate(article.date)}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
        </div>

        <img
          src={article.image}
          alt={article.imageAlt}
          className="w-full aspect-[16/9] object-cover rounded-2xl mb-10"
        />

        <p className="text-xl text-gray-700 leading-relaxed mb-10">{article.lede}</p>

        <div className="bg-[#FFFDF5] border border-[#FFB605]/40 rounded-2xl p-6 mb-12">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[#003DA5] mb-4">
            Key takeaways
          </h2>
          <ul className="space-y-3">
            {article.takeaways.map((takeaway, i) => (
              <li key={i} className="flex gap-3 text-gray-800 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FFB605] shrink-0" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </div>

        <ArticleSections sections={article.sections} />

        {/* Related product links */}
        <div className="border-t border-gray-200 pt-10">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related on 1C Platform</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {article.related.map((link) => (
              <Link
                key={link.url}
                to={slugifyPath(link.url)}
                className="group flex items-center justify-between gap-2 px-4 py-3 rounded-xl border border-gray-200 hover:border-[#003DA5] hover:bg-[#003DA5]/5 transition-colors"
              >
                <span className="text-sm font-semibold text-gray-800 group-hover:text-[#003DA5]">
                  {link.label}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#003DA5]" />
              </Link>
            ))}
          </div>
        </div>
      </article>

      <FAQSection
        title="Frequently asked questions"
        subtitle={`Common questions about ${article.title.split(':')[0].toLowerCase()}.`}
        faqs={article.faqs.map((f) => ({ question: f.q, answer: f.a }))}
      />

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Keep reading</h2>
          <Link
            to="/insights"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#003DA5] hover:underline"
          >
            All insights
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {related.map((item) => (
            <InsightCard key={item.slug} article={item} />
          ))}
        </div>
      </section>
    </div>
  );
}