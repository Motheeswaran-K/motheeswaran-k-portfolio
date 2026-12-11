import React from 'react';
import {
  Briefcase,
  Award,
  BadgeCheck,
  BookOpen,
  ExternalLink,
  Calendar,
} from 'lucide-react';

export default function ExperienceAndCredentials({
  experience,
  achievements,
  certifications,
  publications,
}) {
  return (
    <>
      {/* EXPERIENCE */}
      <section id="experience" className="py-20 border-t border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Internships & Project Leadership
            </h2>
          </div>

          <div className="space-y-6">
            {experience.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-6 sm:p-8 border-l-4 border-l-sky-400"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.role}</h3>
                    <p className="text-sky-400 font-medium flex items-center gap-2 mt-0.5">
                      <Briefcase className="w-4 h-4" />
                      <span>{item.company}</span>
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-mono text-slate-300 w-fit">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" />
                    {item.period}
                  </span>
                </div>

                <ul className="space-y-2 text-slate-300 text-sm sm:text-base">
                  {item.highlights.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-sky-400 mt-1.5 text-xs">▹</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & LEADERSHIP */}
      <section id="achievements" className="py-20 border-t border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Distinctions & Mentoring
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((ach, idx) => (
              <div key={idx} className="glass-panel glass-panel-hover rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs font-semibold">
                    {ach.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white pt-1">{ach.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{ach.description}</p>
                {ach.image && (
                  <img
                    src={ach.image}
                    alt={ach.title}
                    className="w-full h-36 object-cover rounded-xl border border-slate-800 mt-3"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="py-20 border-t border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Certifications</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
                    <BadgeCheck className="w-4 h-4" />
                    <span>{cert.issuer}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{cert.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{cert.description}</p>
                </div>

                <div>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-sky-500/20 text-sky-300 border border-slate-700 hover:border-sky-400/40 text-sm font-medium transition-colors"
                  >
                    <span>{cert.buttonLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section id="publications" className="py-20 border-t border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Publications</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {publications.map((pub, idx) => (
              <article
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-indigo-300">
                    <BookOpen className="w-4 h-4" />
                    <span>{pub.venue}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{pub.abstract}</p>
                </div>

                <div>
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    <span>Read Publication</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
