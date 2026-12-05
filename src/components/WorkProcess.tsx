import React from 'react';
import { Reveal } from './Reveal';

interface ProcessStep {
  number: string;
  title: string;
  detail: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'UNDERSTAND',
    detail: 'Understand requirements, constraints, and the actual problem to be solved.',
  },
  {
    number: '02',
    title: 'ANALYZE',
    detail: 'Study the architecture, dependencies, and possible solutions before writing code.',
  },
  {
    number: '03',
    title: 'DESIGN',
    detail: 'Plan the structure, components, data models, and implementation approach.',
  },
  {
    number: '04',
    title: 'DEVELOP',
    detail: 'Build maintainable functionality using appropriate technologies and clean structure.',
  },
  {
    number: '05',
    title: 'TEST & DELIVER',
    detail: 'Verify functionality, identify issues, and deliver working, tested software.',
  },
];

export const WorkProcess: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-[#080808] text-[#F5F5F5] py-20 sm:py-28 border-b border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section header */}
        <Reveal className="pb-8 border-b border-[#292929] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C81024]">
              04 / Process
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide">
              HOW I BUILD SOFTWARE
            </h2>
          </div>
        </Reveal>

        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Short about */}
          <Reveal className="lg:col-span-5">
            <p className="text-[15px] sm:text-base text-[#A3A3A3] leading-[1.75]">
              I am an MCA student at PES University, Bengaluru, interested in Java backend
              development, software engineering, and building practical applications. I prefer
              learning through implementation—structuring data models, handling validation and edge
              cases, and writing tests to verify behavior.
            </p>
            <p className="mt-4 text-sm text-[#666666] leading-relaxed">
              Focus: Java · Static Code Analysis · Backend Engineering · Full-Stack Web Applications
            </p>
          </Reveal>

          {/* Process steps */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <ol className="relative">
              {PROCESS_STEPS.map((step, idx) => {
                const isLast = idx === PROCESS_STEPS.length - 1;
                return (
                  <li
                    key={step.number}
                    className={`relative pl-16 sm:pl-20 ${
                      isLast ? 'pb-0' : 'pb-8 sm:pb-10'
                    }`}
                  >
                    {/* Connecting line */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[1.65rem] sm:left-[2.15rem] top-10 bottom-0 w-px bg-[#292929]"
                      />
                    )}
                    {/* Number badge */}
                    <span className="absolute left-0 top-0 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 border border-[#292929] font-display text-xl sm:text-2xl text-[#C81024]">
                      {step.number}
                    </span>
                    <div className="pt-1">
                      <h3 className="font-display text-xl sm:text-2xl tracking-wide text-[#F5F5F5]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-[15px] text-[#A3A3A3] leading-relaxed max-w-xl">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
