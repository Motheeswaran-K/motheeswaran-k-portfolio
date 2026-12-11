import React from 'react';
import { Cpu, Database, Server, Cloud, ClipboardCheck } from 'lucide-react';

const icons = [Cpu, Database, Server, Cloud, ClipboardCheck];

export default function Skills({ skillCategories }) {
  return (
    <section id="skills" className="py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-2">
            03 // Technical & Delivery Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Skills & Tooling</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const IconComponent = icons[idx % icons.length];
            return (
              <div key={category.title} className="glass-panel rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
