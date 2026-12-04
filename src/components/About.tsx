import React from 'react';
import { Reveal } from './Reveal';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-[#F8FAFC] text-[#192B38] py-20 sm:py-24 border-b border-[#D2E0E9]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Section header */}
        <Reveal className="pb-8 border-b border-[#D2E0E9] flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#527F9F]">
              01 / About
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
              A little about me.
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#647583]">
            Bengaluru, India
          </span>
        </Reveal>

        {/* Two-column editorial layout */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start">
          <Reveal className="lg:col-span-7 lg:pr-12 space-y-5">
            <p className="font-editorial text-2xl sm:text-[1.75rem] leading-[1.35] text-[#192B38]">
              I am an MCA student at PES University, Bengaluru, interested in Java backend
              development, software engineering, and building practical applications.
            </p>

            <p className="text-[15px] sm:text-base leading-[1.75] text-[#647583]">
              I focus on understanding how applications work internally, implementing clean backend
              functionality, and developing maintainable software. Alongside my coursework, I build
              academic and personal projects spanning static code impact analysis in Java, RESTful
              API design, database-backed web systems, and interactive browser applications.
            </p>

            <p className="text-[15px] sm:text-base leading-[1.75] text-[#647583]">
              I prefer learning through implementation—structuring data models, handling validation
              and edge cases, and writing tests to verify behavior—rather than stopping at
              surface-level theory.
            </p>
          </Reveal>

          <Reveal
            delay={0.06}
            className="lg:col-span-5 lg:border-l lg:border-[#D2E0E9] lg:pl-12"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#527F9F] mb-4">
              Education &amp; Technical Focus
            </p>

            <dl className="divide-y divide-[#D2E0E9] border-t border-b border-[#D2E0E9]">
              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#647583]">
                  Postgraduate Education
                </dt>
                <dd className="mt-1 text-sm sm:text-base font-medium text-[#192B38]">
                  Master of Computer Applications (MCA)
                </dd>
                <dd className="text-xs sm:text-sm text-[#647583]">
                  PES University, Bengaluru · Expected July 2027
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#647583]">
                  Undergraduate Education
                </dt>
                <dd className="mt-1 text-sm sm:text-base font-medium text-[#192B38]">
                  Bachelor of Computer Applications (BCA)
                </dd>
                <dd className="text-xs sm:text-sm text-[#647583]">
                  TICM, Bangalore University · 2022 – 2025
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#647583]">
                  Backend &amp; Analysis
                </dt>
                <dd className="mt-1 text-sm text-[#192B38]">
                  Java, Spring Boot, Node.js, Python Flask, REST APIs, and static code analysis
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#647583]">
                  Data &amp; Testing
                </dt>
                <dd className="mt-1 text-sm text-[#192B38]">
                  MySQL, MongoDB, SQLAlchemy, JUnit 5, and regression test selection
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
