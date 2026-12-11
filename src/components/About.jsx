import React from 'react';
import { Compass } from 'lucide-react';

export default function About({ about }) {
  return (
    <section id="about" className="py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{about.headline}</h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
            {about.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-sky-400 flex items-center gap-2">
              <Compass className="w-4 h-4" />
              <span>Quick Facts</span>
            </h3>
            <dl className="divide-y divide-slate-800/80">
              {about.quickFacts.map((fact, idx) => (
                <div key={idx} className="py-3 first:pt-1 last:pb-1">
                  <dt className="text-xs font-mono uppercase text-slate-400">{fact.label}</dt>
                  <dd className="text-sm sm:text-base font-medium text-slate-100 mt-0.5">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
