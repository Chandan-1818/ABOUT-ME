import React from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { Reveal } from './Reveal';

const SPEC_ROWS = [
  {
    code: '01',
    label: 'Primary Focus',
    value: 'Java Backend & Static Code Analysis',
  },
  {
    code: '02',
    label: 'Capstone Project',
    value: 'Regression Test Selection (JGit · JavaParser · JUnit 5)',
  },
  {
    code: '03',
    label: 'Full-Stack & Web',
    value: 'Spring Boot · React · Node.js · Python Flask · MongoDB · SQL',
  },
  {
    code: '04',
    label: 'Education',
    value: 'MCA Candidate, PES University (2025 – July 2027)',
  },
  {
    code: '05',
    label: 'Opportunities',
    value: 'Java Backend & Software Engineering Internships · Bengaluru',
  },
];

export const Hero: React.FC = () => {
  const handleScrollTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="bg-[#EDF5FA] text-[#192B38] pt-10 pb-10 sm:pt-14 sm:pb-14 border-b border-[#D2E0E9]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Balanced 2-column editorial composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column */}
          <Reveal className="lg:col-span-7 space-y-5">
            <p className="inline-block border-l-2 border-[#527F9F] bg-[#E2EEF6] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#527F9F]">
              MCA Candidate · Java Backend Developer
            </p>

            <h1 className="font-editorial font-normal text-4xl sm:text-5xl lg:text-[4.1rem] leading-[1.04] tracking-[-0.02em] text-[#192B38]">
              Building software{' '}
              <span className="italic text-[#527F9F]">with purpose.</span>
            </h1>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-editorial text-2xl sm:text-[1.75rem] text-[#192B38]">
                Chandan S.
              </p>
              <span className="text-sm sm:text-base text-[#647583]">
                — MCA Student at PES University, Bengaluru
              </span>
            </div>

            <p className="max-w-xl text-[15px] sm:text-base text-[#647583] leading-[1.7]">
              Focused on how software systems operate internally—building Java code impact
              analysis tools, RESTful backend services, and full-stack web applications with
              Spring Boot, MERN, and Python Flask.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, 'projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#192B38] text-[#F5F8FA] hover:bg-[#527F9F] transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowDown size={14} aria-hidden="true" />
              </a>

              <a
                href="https://github.com/Chandan-1818"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-sm font-medium text-[#192B38] hover:text-[#527F9F] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/chandans269/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-sm font-medium text-[#192B38] hover:text-[#527F9F] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <a
                href="/resume.pdf"
                download="Chandan_S_Resume.pdf"
                className="editorial-link text-sm text-[#647583] hover:text-[#192B38] transition-colors"
              >
                <Download size={13} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </Reveal>

          {/* Right column: Hairline typographic engineering specification sheet */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="bg-[#F8FAFC] border-t-2 border-t-[#527F9F] border-b border-b-[#D2E0E9] px-6 py-5">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D2E0E9] font-mono text-[11px] uppercase tracking-[0.14em] text-[#527F9F]">
                <span>Engineering Profile</span>
                <span>Bengaluru, IN</span>
              </div>

              <dl className="divide-y divide-[#D2E0E9]">
                {SPEC_ROWS.map((row) => (
                  <div key={row.code} className="py-3 space-y-1">
                    <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#647583]">
                      <span className="text-[#527F9F]">{row.code}</span>
                      <span>/</span>
                      <span>{row.label}</span>
                    </dt>
                    <dd className="text-sm font-medium text-[#192B38] pl-6">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Bottom hero bar */}
        <div className="mt-10 pt-5 border-t border-[#D2E0E9] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[#647583]">
            <span>
              <strong className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#527F9F] mr-2 font-medium">
                Education
              </strong>
              MCA · PES University (2025 – 2027)
            </span>
            <span>
              <strong className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#527F9F] mr-2 font-medium">
                Focus
              </strong>
              Java · Code Impact Analysis · Full-Stack APIs
            </span>
          </div>

          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, 'about')}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#527F9F] hover:text-[#192B38] transition-colors shrink-0"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
