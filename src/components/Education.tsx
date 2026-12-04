import React from 'react';
import { Reveal } from './Reveal';

interface EducationRecord {
  years: string;
  periodDetail: string;
  degree: string;
  institution: string;
  location: string;
  grade: string;
  focus?: string;
}

const EDUCATION_RECORDS: EducationRecord[] = [
  {
    years: '2025 – 2027',
    periodDetail: 'Expected July 2027',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'PES University',
    location: 'Bengaluru',
    grade: 'Current CGPA: 6.29',
    focus: 'Software engineering, Java backend development, database systems, and static code analysis.',
  },
  {
    years: '2022 – 2025',
    periodDetail: 'Completed',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'TICM, Bangalore University',
    location: 'Bengaluru',
    grade: 'Percentage: 71.85%',
    focus: 'Core programming, data structures, relational databases, and web application fundamentals.',
  },
  {
    years: '2020 – 2022',
    periodDetail: 'PCMC Stream',
    degree: 'Pre-University Course (PUC — PCMC)',
    institution: 'Vidhyadhama PU College',
    location: 'Bengaluru',
    grade: '74.67% (448/600) · Mathematics: 91/100',
  },
  {
    years: '2020',
    periodDetail: '10th Standard',
    degree: 'Secondary School Leaving Certificate (SSLC / 10th)',
    institution: 'Siddhartha Vidyanikethana High School',
    location: 'Bengaluru',
    grade: '79.2% (495/625)',
  },
];

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="bg-[#E2EEF6] text-[#192B38] py-20 sm:py-24 border-b border-[#D2E0E9]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <Reveal className="pb-8 border-b border-[#D2E0E9] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#527F9F]">
              05 / Education
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
              Academic Timeline
            </h2>
          </div>

          <p className="text-sm text-[#647583] max-w-md leading-relaxed">
            Academic qualifications and verified records from school through postgraduate study.
          </p>
        </Reveal>

        {/* Vertical Timeline */}
        <Reveal delay={0.05} className="pt-10 sm:pt-12">
          <ol className="space-y-0">
            {EDUCATION_RECORDS.map((entry, idx) => {
              const isLast = idx === EDUCATION_RECORDS.length - 1;
              return (
                <li
                  key={entry.degree}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-0"
                >
                  <div className="md:col-span-3 md:pr-8 md:text-right pt-0.5">
                    <p className="font-editorial text-2xl font-normal text-[#192B38]">
                      {entry.years}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#527F9F] mt-0.5">
                      {entry.periodDetail}
                    </p>
                  </div>

                  <div
                    className={`md:col-span-9 relative pl-7 md:pl-10 border-l border-[#8FB9D4] ${
                      isLast ? 'pb-2' : 'pb-10 sm:pb-12'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[4.5px] top-2 w-2 h-2 bg-[#527F9F]"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-2.5 border-b border-[#D2E0E9]">
                      <h3 className="font-editorial text-xl sm:text-2xl font-normal text-[#192B38]">
                        {entry.degree}
                      </h3>
                      <span className="font-mono text-xs bg-[#F8FAFC] border border-[#D2E0E9] px-2.5 py-0.5 text-[#527F9F] shrink-0">
                        {entry.grade}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm font-medium text-[#192B38]">
                      {entry.institution}, {entry.location}
                    </p>

                    {entry.focus && (
                      <p className="mt-1.5 text-sm text-[#647583] leading-relaxed max-w-2xl">
                        {entry.focus}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
};
