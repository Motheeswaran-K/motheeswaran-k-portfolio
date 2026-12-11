import React, { useState } from 'react';
import {
  Download,
  Eye,
  Mail,
  Linkedin,
  Github,
  Instagram,
  Send,
  CheckCircle2,
} from 'lucide-react';

export default function ResumeAndContact({ resume, socials, name }) {
  const [formState, setFormState] = useState({
    senderName: '',
    senderEmail: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subjectText =
      formState.subject.trim() || `Portfolio Inquiry from ${formState.senderName}`;
    const bodyText = `Name: ${formState.senderName}%0D%0AEmail: ${formState.senderEmail}%0D%0A%0D%0A${encodeURIComponent(
      formState.message
    )}`;
    window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${bodyText}`;
    setSubmitted(true);
  };

  return (
    <>
      {/* RESUME SECTION */}
      <section id="resume" className="py-20 border-t border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-sky-500/20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  {resume.headline}
                </h2>
                <p className="text-slate-300 text-base sm:text-lg">{resume.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={resume.fileUrl}
                  download={resume.downloadFileName}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm sm:text-base transition-all shadow-lg shadow-sky-500/25"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Resume (PDF)</span>
                </a>

                <a
                  href={resume.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-slate-100 border border-slate-700 hover:border-sky-400/40 font-semibold text-sm sm:text-base transition-all"
                >
                  <Eye className="w-5 h-5 text-sky-400" />
                  <span>View Resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 border-t border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  Have an opportunity or an idea? Let’s connect.
                </h2>
              </div>

              <p className="text-slate-300 leading-relaxed">
                I’m open to discussing opportunities, collaborative projects, and ideas around AI, data, analytics, and technology. Feel free to reach out.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${socials.email}`}
                  className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel hover:border-sky-400/40 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400">Email</p>
                    <p className="text-sm sm:text-base font-medium text-slate-100">
                      {socials.email}
                    </p>
                  </div>
                </a>

                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel hover:border-sky-400/40 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400">LinkedIn</p>
                    <p className="text-sm sm:text-base font-medium text-slate-100">
                      linkedin.com/in/motheeswaran-k
                    </p>
                  </div>
                </a>

                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel hover:border-sky-400/40 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400">GitHub</p>
                    <p className="text-sm sm:text-base font-medium text-slate-100">
                      github.com/Motheeswaran-K
                    </p>
                  </div>
                </a>

                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel hover:border-sky-400/40 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400">Instagram</p>
                    <p className="text-sm sm:text-base font-medium text-slate-100">
                      @mothees.k.official
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="senderName"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="senderName"
                      type="text"
                      required
                      value={formState.senderName}
                      onChange={(e) =>
                        setFormState({ ...formState, senderName: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="senderEmail"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="senderEmail"
                      type="email"
                      required
                      value={formState.senderEmail}
                      onChange={(e) =>
                        setFormState({ ...formState, senderEmail: e.target.value })
                      }
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({ ...formState, subject: e.target.value })
                    }
                    placeholder="Role opportunity, collaboration, or project discussion"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    placeholder="Tell me a bit about what you're building or hiring for..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm sm:text-base transition-all shadow-lg shadow-sky-500/20"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </div>

                {submitted && (
                  <p className="flex items-center gap-2 text-sm text-emerald-400 pt-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      Message ready! You can also reach me directly at{' '}
                      <a href={`mailto:${socials.email}`} className="underline">
                        {socials.email}
                      </a>
                      .
                    </span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 py-10 bg-slate-950/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div>
            <p className="font-semibold text-slate-200">{name}</p>
            <p className="text-xs text-slate-400 mt-0.5">
              AI & Data Science | Building, learning, and creating with purpose.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors"
            >
              Instagram
            </a>
            <a href={`mailto:${socials.email}`} className="hover:text-sky-400 transition-colors">
              Email
            </a>
            <a
              href={resume.fileUrl}
              download={resume.downloadFileName}
              className="hover:text-sky-400 transition-colors"
            >
              Resume
            </a>
          </div>

          <p className="text-xs text-slate-500">
            © 2026 {name}. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
