import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

const GithubIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.41 1.02.01 2.04.14 3 .41 2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58C20.57 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z" />
  </svg>
);

const LinkedinIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

export const Hero: React.FC = () => {
  const handleScrollTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative bg-[#080808] text-[#F5F5F5] overflow-hidden border-b border-[#292929]"
    >
      {/* Giant background PORTFOLIO type */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
      >
        <span className="font-display text-[22vw] sm:text-[20vw] lg:text-[18rem] leading-none tracking-tight text-[#C81024] opacity-[0.12] whitespace-nowrap">
          PORTFOLIO
        </span>
      </div>

      {/* Red accent vertical bar */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-1 bg-[#C81024]"
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 pt-16 sm:pt-20 lg:pt-28 pb-20 sm:pb-28 lg:pb-32">
        {/* Top meta row */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-10 sm:mb-14">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
            MCA STUDENT · JAVA DEVELOPER
          </span>
          <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C81024] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C81024]" />
            </span>
            BENGALURU, INDIA
          </span>
        </Reveal>

        {/* Name */}
        <Reveal>
          <h1 className="font-display text-[18vw] sm:text-[15vw] lg:text-[12rem] leading-[0.85] tracking-tight text-[#F5F5F5]">
            CHANDAN
            <br />
            <span className="text-[#C81024]">S.</span>
          </h1>
        </Reveal>

        {/* Title row */}
        <Reveal delay={0.08} className="mt-8 sm:mt-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-lg sm:text-xl tracking-wide">
            <span className="text-[#C81024]">MCA STUDENT</span>
            <span className="text-[#666666]">/</span>
            <span className="text-[#C81024]">JAVA DEVELOPER</span>
            <span className="text-[#666666]">/</span>
            <span className="text-[#F5F5F5]">ASPIRING SOFTWARE ENGINEER</span>
          </div>
        </Reveal>

        {/* Intro + actions */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal delay={0.12} className="lg:col-span-7">
            <p className="text-[15px] sm:text-base text-[#A3A3A3] leading-[1.75] max-w-2xl">
              I&apos;m an MCA student at PES University, Bengaluru, focused on Java development,
              backend engineering, static code analysis, and full-stack applications. I enjoy
              understanding how software systems work internally and building practical solutions
              through clean, structured development.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 lg:justify-end">
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, 'projects')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] bg-[#C81024] text-[#F5F5F5] hover:bg-[#8F0B18] transition-colors"
            >
              <span>View Projects</span>
              <ArrowDown size={14} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] border border-[#292929] text-[#F5F5F5] hover:border-[#C81024] hover:text-[#C81024] transition-colors"
            >
              <span>Contact Me</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* Social links row */}
        <Reveal delay={0.2} className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4">
          <a
            href="https://github.com/Chandan-1818"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
          >
            <GithubIcon size={15} />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/chandans269/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
          >
            <LinkedinIcon size={15} />
            <span>LinkedIn</span>
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
          >
            <ArrowUpRight size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>
        </Reveal>
      </div>

      {/* Bottom hairline bar */}
      <div className="relative border-t border-[#292929]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#666666]">
            PES UNIVERSITY · EXPECTED GRADUATION JULY 2027
          </span>
          <a
            href="#projects"
            onClick={(e) => handleScrollTo(e, 'projects')}
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C81024] hover:text-[#F5F5F5] transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown size={11} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
