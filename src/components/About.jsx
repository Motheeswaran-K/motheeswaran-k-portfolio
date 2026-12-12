import React from 'react';

export default function About({ about }) {
  return (
    <section id="about" className="py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{about.headline}</h2>
        </div>

        <div className="max-w-3xl space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
          {about.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
