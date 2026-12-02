import React from 'react';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleProjectsClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="bg-[#F5F3EE] dark:bg-[#191916] text-[#191916] dark:text-[#F5F3EE] pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-[#D8D2C7] dark:border-[#2E2D28]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top editorial baseline */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#D8D2C7] dark:border-[#2E2D28] font-mono text-xs uppercase tracking-widest text-[#77736B] dark:text-[#B2ADA3]">
          <span>Bengaluru, India</span>
          <span>MCA Candidate · Class of 2027</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pt-12 sm:pt-16 items-end">
          {/* Primary editorial headline */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#806747] dark:text-[#C4A47C] mb-5">
              Software Development Portfolio
            </p>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.03] text-[#191916] dark:text-[#F5F3EE]">
              Chandan S
            </h1>

            <p className="mt-5 font-editorial text-2xl sm:text-3xl text-[#191916] dark:text-[#F5F3EE] leading-snug">
              Aspiring Java Backend Developer
              <span className="block sm:inline text-[#77736B] dark:text-[#B2ADA3]">
                <span className="hidden sm:inline"> — </span>MCA Student at PES University
              </span>
            </p>

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
              Building practical software solutions with Java, backend technologies, and modern web
              development tools.
            </p>

            {/* Primary & secondary actions */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={handleProjectsClick}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-[#191916] text-[#F5F3EE] dark:bg-[#F5F3EE] dark:text-[#191916] hover:bg-[#806747] dark:hover:bg-[#C4A47C] transition-colors"
              >
                <span>View Projects</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>

              <a
                href="/resume.pdf"
                download="Chandan_S_Resume.pdf"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium border border-[#191916] dark:border-[#F5F3EE] text-[#191916] dark:text-[#F5F3EE] hover:bg-[#EAE6DD] dark:hover:bg-[#24231E] transition-colors"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-[#5E5A52] dark:text-[#B2ADA3] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
              >
                <span>View PDF</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right editorial profile index */}
          <div className="lg:col-span-4 lg:border-l lg:border-[#D8D2C7] dark:lg:border-[#2E2D28] lg:pl-8">
            <dl className="divide-y divide-[#D8D2C7] dark:divide-[#2E2D28] border-t border-b border-[#D8D2C7] dark:border-[#2E2D28] text-sm">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Role Target
                </dt>
                <dd className="text-right font-medium text-[#191916] dark:text-[#F5F3EE]">
                  Software Development Intern
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Education
                </dt>
                <dd className="text-right font-medium text-[#191916] dark:text-[#F5F3EE]">
                  MCA, PES University
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Core Stack
                </dt>
                <dd className="text-right font-medium text-[#191916] dark:text-[#F5F3EE]">
                  Java · REST APIs · SQL
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Profiles
                </dt>
                <dd className="flex items-center gap-4 font-medium">
                  <a
                    href="https://github.com/Chandan-1818"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <a
                    href="https://linkedin.com/in/chandans269"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
