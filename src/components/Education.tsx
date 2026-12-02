import React from 'react';

interface EducationRecord {
  period: string;
  degree: string;
  institution: string;
  location: string;
  grade: string;
  focus?: string;
}

const EDUCATION_RECORDS: EducationRecord[] = [
  {
    period: '2025 – July 2027 (Expected)',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'PES University',
    location: 'Bengaluru',
    grade: 'Current CGPA: 6.29',
    focus: 'Software engineering, Java backend development, database systems, and static code analysis.',
  },
  {
    period: '2022 – 2025',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'TICM, Bangalore University',
    location: 'Bengaluru',
    grade: 'Percentage: 71.85%',
    focus: 'Core programming, data structures, relational databases, and web application fundamentals.',
  },
  {
    period: '2020 – 2022',
    degree: 'Pre-University Course (PUC — PCMC)',
    institution: 'Vidhyadhama PU College',
    location: 'Bengaluru',
    grade: '74.67% (448/600) · Mathematics: 91/100',
  },
  {
    period: '2020',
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
      className="bg-[#F5F3EE] dark:bg-[#191916] text-[#191916] dark:text-[#F5F3EE] py-20 sm:py-24 border-b border-[#D8D2C7] dark:border-[#2E2D28]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#806747] dark:text-[#C4A47C]">
              04 / Education
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium tracking-tight">
              Academic background
            </h2>
            <p className="mt-4 text-sm text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
              Academic record verified against current university and school transcripts.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#D8D2C7] dark:divide-[#2E2D28] border-t border-b border-[#D8D2C7] dark:border-[#2E2D28]">
              {EDUCATION_RECORDS.map((entry) => (
                <li
                  key={entry.degree}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#806747] dark:text-[#C4A47C]">
                      {entry.period}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#191916] dark:text-[#F5F3EE]">
                      {entry.grade}
                    </p>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="font-editorial text-xl font-medium text-[#191916] dark:text-[#F5F3EE]">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[#5E5A52] dark:text-[#B2ADA3]">
                      {entry.institution}, {entry.location}
                    </p>
                    {entry.focus && (
                      <p className="mt-2.5 text-sm text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
                        {entry.focus}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
