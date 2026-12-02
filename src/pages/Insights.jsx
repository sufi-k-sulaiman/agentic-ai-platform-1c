import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import PageMeta from '@/components/PageMeta';
import InsightCard from '@/components/insights/InsightCard';
import { insightArticles, insightClusters } from '@/lib/insightArticles';

export default function Insights() {
  return (
    <div className="bg-white">
      <PageMeta
        title="Insights: Data Center & Agentic AI Operations"
        description="In-depth guides on AI data center operations, monitoring, maintenance, agentic AI platforms, autonomy, and automation ROI."
        url="/insights"
        keywords={[
          'data center operations',
          'ai data center software',
          'agentic ai platform',
          'enterprise ai automation',
          'agentic observability',
        ]}
        collectionPage
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Insights', url: '/insights' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#FFFDF5] border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003DA5]/10 text-[#003DA5] text-sm font-semibold mb-6">
            <BookOpen className="w-4 h-4" />
            Insights
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Field guides for autonomous operations
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl leading-relaxed">
            Practical, engineering-led articles on running AI data centers and deploying agentic
            systems in production — written for the people who have to make it work on a Tuesday
            night.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            {insightClusters.map((cluster) => (
              <a
                key={cluster.id}
                href={`#${cluster.id}`}
                className="px-4 py-2 rounded-full border border-gray-300 text-sm font-medium text-gray-700 hover:border-[#003DA5] hover:text-[#003DA5] transition-colors"
              >
                {cluster.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Clusters */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        {insightClusters.map((cluster) => {
          const articles = insightArticles.filter((a) => a.cluster === cluster.id);
          if (articles.length === 0) return null;
          return (
            <section key={cluster.id} id={cluster.id} className="mb-20 scroll-mt-24">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  {cluster.name}
                </h2>
                <p className="text-gray-600 max-w-3xl">{cluster.description}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <InsightCard key={article.slug} article={article} />
                ))}
              </div>
            </section>
          );
        })}

        {/* CTA */}
        <section className="bg-gradient-to-br from-[#003DA5] to-[#0052D4] rounded-2xl p-10 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Want this applied to your facility or process?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            We run a two-week assessment on your own telemetry or workflow data and show you the
            first three decisions worth automating.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 bg-white text-[#003DA5] font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition-colors"
            >
              Book an assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/data-centers"
              className="inline-flex items-center gap-2 border border-white/40 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-colors"
            >
              Data center solutions
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}