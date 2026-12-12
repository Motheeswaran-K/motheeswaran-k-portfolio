import React from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ExperienceAndCredentials from './components/ExperienceAndCredentials';
import ResumeAndContact from './components/ResumeAndContact';

export default function App() {
  const {
    profile,
    resume,
    about,
    education,
    projects,
    skillCategories,
    experience,
    achievements,
    certifications,
    publications,
  } = portfolioData;

  return (
    <div className="min-h-screen cosmic-bg starfield text-slate-100 relative">
      <Navbar name={profile.name} />
      <main>
        <Hero profile={profile} resume={resume} />
        <About about={about} />
        <Education education={education} />
        <Projects projects={projects} />
        <Skills skillCategories={skillCategories} />
        <ExperienceAndCredentials
          experience={experience}
          achievements={achievements}
          certifications={certifications}
          publications={publications}
        />
        <ResumeAndContact
          resume={resume}
          socials={profile.socials}
          name={profile.name}
        />
      </main>
    </div>
  );
}
