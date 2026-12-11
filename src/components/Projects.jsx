import React, { useState } from 'react';
import { Github, ExternalLink, FileText, ChevronDown, ChevronUp, Layers } from 'lucide-react';

export default function Projects({ projects }) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Engineering & Analytics Builds
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Focused on retrieval-augmented AI, reproducible analytics, layered data pipelines, ML explainability, and structured delivery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;
            const isCompleted = project.status.toLowerCase() === 'completed';

            return (
              <article
                key={project.id}
                className="glass-panel glass-panel-hover rounded-2xl flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Project Preview Image (Replaceable in public/assets/) */}
                  <div className="h-40 bg-slate-900/90 border-b border-slate-800/80 relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="w-full h-full object-cover opacity-85"
                      onError={(e) => {
                        e.currentTarget.src = '/assets/project-placeholder.svg';
                      }}
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md border border-slate-700/80 font-mono text-xs text-slate-300">
                      #{project.number}
                    </div>
                    <div
                      className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium border backdrop-blur-md ${
                        isCompleted
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                          : 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                      }`}
                    >
                      {project.status}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-4">
                    <div>
                      <p className="text-xs font-mono text-sky-400">{project.subtitle}</p>
                      <h3 className="text-xl font-bold text-white mt-1">{project.title}</h3>
                    </div>

                    <p className="text-sm text-slate-200 font-medium leading-relaxed">
                      {project.oneLineSummary}
                    </p>

                    <p className="text-sm text-slate-400 leading-relaxed">{project.description}</p>

                    {/* Expandable Key Features */}
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleExpand(project.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>{isExpanded ? 'Hide architecture scope' : 'View key features'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {isExpanded && (
                        <ul className="mt-3 space-y-1.5 text-xs text-slate-300 border-l-2 border-sky-500/40 pl-3">
                          {project.features.map((feat, i) => (
                            <li key={i}>• {feat}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/70 text-xs font-mono text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Links (Only rendered when present) */}
                <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-800/70 flex items-center gap-4 text-xs font-medium">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-400 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-400 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.links.caseStudy && (
                    <a
                      href={project.links.caseStudy}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-400 transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Case Study</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
