import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

export default function Education({ education = [] }) {
  if (!education.length) return null;

  return (
    <section id="education" className="py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
            Academic Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Education</h2>
        </div>

        <div className="grid md:grid-cols-1 gap-6">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-700/70 hover:border-sky-400/40 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-5 border-b border-slate-800/80">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-400/25 text-sky-400 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {item.degree}
                    </h3>
                    <p className="text-slate-200 font-medium mt-1">
                      {item.institution}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-400">
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-sky-400/80" />
                          {item.location}
                        </span>
                      )}
                      {item.period && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-sky-400/80" />
                          {item.period}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {item.score && (
                  <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-400/25 text-sky-300 text-sm font-mono font-semibold shrink-0">
                    <Award className="w-4 h-4 text-sky-400" />
                    <span>{item.score}</span>
                  </div>
                )}
              </div>

              {item.highlights && item.highlights.length > 0 && (
                <ul className="mt-5 space-y-2.5 text-slate-300 text-sm sm:text-base">
                  {item.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
