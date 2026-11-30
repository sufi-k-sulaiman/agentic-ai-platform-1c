import React from 'react';

export default function ArticleSections({ sections }) {
  return (
    <div className="max-w-none">
      {sections.map((section, idx) => (
        <section key={idx} className="mb-12" id={`section-${idx + 1}`}>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
            {section.h}
          </h2>
          {section.p?.map((paragraph, i) => (
            <p key={i} className="text-gray-700 text-lg leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
          {section.bullets && (
            <ul className="mt-6 space-y-3">
              {section.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-gray-700 text-lg leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8B2EE5] shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}