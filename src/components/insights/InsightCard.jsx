import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { formatInsightDate } from '@/lib/insightArticles';

export default function InsightCard({ article }) {
  return (
    <Link
      to={`/insights/${article.slug}`}
      className="group flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#8B2EE5] hover:shadow-lg transition-all"
    >
      <div className="aspect-[16/9] overflow-hidden bg-gray-100">
        <img
          src={article.image}
          alt={article.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
      </div>
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span>{formatInsightDate(article.date)}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {article.readTime}
          </span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 leading-snug mb-2 group-hover:text-[#8B2EE5] transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{article.description}</p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#8B2EE5]">
          Read article
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}