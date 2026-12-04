import React from 'react';
import { Reveal } from './Reveal';

interface SkillRow {
  code: string;
  category: string;
  items: string[];
  note?: string;
}

const TECHNICAL_INDEX: SkillRow[] = [
  {
    code: '01',
    category: 'Programming Languages',
    items: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    code: '02',
    category: 'Frontend Development',
    items: ['React', 'HTML5', 'CSS3', 'Recharts', 'TanStack Query'],
  },
  {
    code: '03',
    category: 'Backend Development',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'Flask', 'REST APIs', 'JWT'],
  },
  {
    code: '04',
    category: 'Databases',
    items: ['MySQL', 'MongoDB', 'SQLite', 'PostgreSQL', 'Oracle Database'],
    note: 'Oracle Database exposure through Oracle Database Explorer training; SQLAlchemy ORM with SQLite/PostgreSQL in Flask projects.',
  },
  {
    code: '05',
    category: 'Tools and Technologies',
    items: ['Git', 'GitHub', 'Maven', 'JUnit 5', 'JGit', 'JavaParser'],
  },
  {
    code: '06',
    category: 'Engineering Concepts',
    items: ['Object-Oriented Programming', 'Static Code Impact Analysis', 'Regression Testing', 'OS CPU Scheduling'],
  },
];

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="bg-[#E2EEF6] text-[#192B38] py-20 sm:py-24 border-b border-[#D2E0E9]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <Reveal className="pb-8 border-b border-[#D2E0E9] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#527F9F]">
              02 / Skills
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
              Technical Index
            </h2>
          </div>

          <p className="text-sm text-[#647583] max-w-md leading-relaxed">
            Technologies applied across academic coursework, backend systems, and web
            applications.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <ol className="divide-y divide-[#D2E0E9] border-b border-[#D2E0E9]">
            {TECHNICAL_INDEX.map((row) => (
              <li
                key={row.code}
                className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8 items-baseline transition-colors hover:bg-[#EDF5FA]/80 px-3 -mx-3"
              >
                <div className="lg:col-span-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#647583]">
                  <span className="text-[#527F9F] font-medium">{row.code}</span>
                  <span>/</span>
                  <span className="text-[#192B38]">{row.category}</span>
                </div>

                <div className="lg:col-span-8">
                  <p className="font-editorial text-xl sm:text-2xl font-normal text-[#192B38] leading-snug">
                    {row.items.join(' · ')}
                  </p>
                  {row.note && <p className="mt-1.5 text-xs text-[#647583]">{row.note}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
};
