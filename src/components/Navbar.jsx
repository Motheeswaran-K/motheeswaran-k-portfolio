import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';

const primaryLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

const moreLinks = [
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Publications', href: '#publications' },
];

export default function Navbar({ name }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const dropdownRef = useRef(null);

  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [theme]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'education',
      'projects',
      'skills',
      'experience',
      'achievements',
      'certifications',
      'publications',
      'resume',
      'contact',
    ];

    const handleScroll = () => {
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isMoreActive = moreLinks.some((item) => item.href === activeHash);

  return (
    <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6">
      <div className="max-w-5xl mx-auto glass-panel rounded-2xl border border-slate-700/60 shadow-xl shadow-slate-950/30">
        <div className="px-4 sm:px-5 h-14 flex items-center justify-between gap-3">
          {/* Brand Logo (Scrolls to #home) */}
          <a href="#home" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 text-white font-extrabold text-xs flex items-center justify-center shadow-md shadow-sky-500/25 group-hover:scale-105 transition-transform">
              MK
            </span>
            <span className="font-bold text-white tracking-tight text-sm sm:text-base">
              {name}
            </span>
          </a>

          {/* Desktop 6 Core Links + More Dropdown */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/40 px-1.5 py-1 rounded-xl border border-slate-800/60">
            {primaryLinks.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-400 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            {/* More Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-all cursor-pointer ${
                  isMoreActive || moreOpen
                    ? 'bg-sky-500/15 text-sky-400 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <span>More</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-2.5 w-48 glass-panel rounded-xl border border-slate-700/70 shadow-2xl py-1.5 z-50">
                  {moreLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className={`block px-3.5 py-2 text-xs sm:text-sm transition-colors ${
                        activeHash === item.href
                          ? 'text-sky-400 bg-sky-500/10 font-semibold'
                          : 'text-slate-300 hover:text-sky-400 hover:bg-slate-800/50'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Controls: Light/Dark Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl glass-panel border border-slate-700/70 text-slate-200 hover:text-sky-400 hover:border-sky-400/40 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-sky-600" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl glass-panel border border-slate-700/70 text-slate-200 hover:text-sky-400"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <nav className="lg:hidden border-t border-slate-800/70 px-4 py-3 grid grid-cols-2 gap-1.5">
            {[...primaryLinks, ...moreLinks].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeHash === link.href
                    ? 'bg-sky-500/15 text-sky-400 font-semibold'
                    : 'text-slate-300 hover:text-sky-400 hover:bg-slate-800/50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
