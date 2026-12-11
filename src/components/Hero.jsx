import React from 'react';
import { ArrowDownRight, Download, Mail, Github, Linkedin, Instagram, Sparkles } from 'lucide-react';

export default function Hero({ profile, resume }) {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
    >
      {/* Subtle Cosmic Orbital Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full border border-sky-500/10 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-36 left-1/2 -translate-x-1/2 w-[480px] h-[480px] rounded-full border border-indigo-400/10 opacity-50"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs sm:text-sm tracking-widest uppercase text-sky-400 font-semibold">
              {profile.eyebrow}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              {profile.mainHeadline}
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
              {profile.shortIntro}
            </p>

            {/* Interested Areas */}
            {profile.interestedAreas && profile.interestedAreas.length > 0 && (
              <div className="space-y-2 pt-1">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Interested Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.interestedAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs sm:text-sm font-medium"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm sm:text-base transition-all shadow-lg shadow-sky-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={resume.fileUrl}
                download={resume.downloadFileName}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel hover:bg-slate-800/80 text-slate-100 font-semibold text-sm sm:text-base transition-all border border-slate-700/80 hover:border-sky-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Download className="w-4 h-4 text-sky-400" />
                <span>Download Resume (PDF)</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 font-medium text-sm sm:text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Connect:
              </span>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-lg glass-panel text-slate-300 hover:text-sky-400 hover:border-sky-400/40 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-lg glass-panel text-slate-300 hover:text-sky-400 hover:border-sky-400/40 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="p-2.5 rounded-lg glass-panel text-slate-300 hover:text-sky-400 hover:border-sky-400/40 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${profile.socials.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-lg glass-panel text-slate-300 hover:text-sky-400 hover:border-sky-400/40 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Profile Card (Easily replaceable photo via public/assets/) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-cyan-400/30 blur-xl opacity-75"
              />
              <div className="relative glass-panel rounded-3xl p-5 border border-slate-700/70 shadow-2xl">
                <div className="aspect-square rounded-2xl overflow-hidden bg-slate-900/90 border border-slate-800 relative">
                  <img
                    src={profile.photoUrl}
                    alt={profile.photoAlt}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = '/assets/profile-placeholder.svg';
                    }}
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-white">{profile.name}</h2>
                    <p className="text-xs text-slate-400">
                      B.Tech AI & Data Science • Kongu Engineering College
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-500/15 border border-indigo-400/25 text-indigo-300 font-mono text-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    2026
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
