import React from 'react';
import { Reveal } from './Reveal';

interface EducationRecord {
  years: string;
  degree: string;
  institution: string;
  location: string;
  detail: string;
}

const EDUCATION: EducationRecord[] = [
  {
    years: '2025 – 2027',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'PES University',
    location: 'Bengaluru, Karnataka',
    detail: 'Expected Graduation: July 2027 · Current CGPA: 6.29',
  },
  {
    years: '2022 – 2025',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'TICM, Bangalore University',
    location: 'Bengaluru, Karnataka',
    detail: 'Completed · Percentage: 71.85%',
  },
  {
    years: '2020 – 2022',
    degree: 'Pre-University Course (PUC — PCMC)',
    institution: 'Vidhyadhama PU College',
    location: 'Bengaluru, Karnataka',
    detail: '74.67% (448/600) · Mathematics: 91/100',
  },
];

interface SkillGroup {
  category: string;
  items: string[];
}

const SKILLS: SkillGroup[] = [
  { category: 'PROGRAMMING', items: ['Java', 'JavaScript', 'Python', 'SQL'] },
  {
    category: 'BACKEND',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'Flask', 'REST APIs', 'JWT'],
  },
  { category: 'FRONTEND', items: ['HTML', 'CSS', 'React'] },
  { category: 'DATABASE', items: ['MySQL', 'MongoDB', 'SQLite', 'PostgreSQL'] },
  {
    category: 'TOOLS',
    items: ['Git', 'GitHub', 'Maven', 'JUnit', 'JGit', 'JavaParser'],
  },
];

export const EducationSkills: React.FC = () => {
  return (
    <section
      id="skills"
      className="bg-[#080808] text-[#F5F5F5] py-20 sm:py-28 border-b border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section header */}
        <Reveal className="pb-8 border-b border-[#292929] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C81024]">
              02 / Profile
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide">
              EDUCATION &amp; SKILLS
            </h2>
          </div>
        </Reveal>

        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* LEFT — EDUCATION */}
          <Reveal className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#C81024] mb-8">
              Education
            </h3>
            <ol className="space-y-8">
              {EDUCATION.map((entry) => (
                <li
                  key={entry.degree}
                  className="border-l border-[#292929] pl-6 relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[3px] top-1.5 w-1.5 h-1.5 bg-[#C81024]"
                  />
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3A3A3] mb-1">
                    {entry.years}
                  </p>
                  <h4 className="font-display text-xl sm:text-2xl tracking-wide text-[#F5F5F5] leading-tight">
                    {entry.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[#F5F5F5]">
                    {entry.institution}
                  </p>
                  <p className="text-xs text-[#A3A3A3]">{entry.location}</p>
                  <p className="mt-1 text-xs text-[#666666]">{entry.detail}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* RIGHT — SKILLS */}
          <Reveal delay={0.06} className="lg:col-span-6 lg:border-l lg:border-[#292929] lg:pl-12">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#C81024] mb-8">
              Technical Skills
            </h3>
            <div className="space-y-7">
              {SKILLS.map((group) => (
                <div key={group.category}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C81024] mb-3">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center px-3 py-1.5 border border-[#292929] font-mono text-xs tracking-wide text-[#F5F5F5] hover:border-[#C81024] hover:text-[#C81024] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
