import React from 'react';

interface FocusArea {
  index: string;
  title: string;
  summary: string;
}

const FOCUS_AREAS: FocusArea[] = [
  {
    index: '01',
    title: 'Java Backend Development',
    summary:
      'Strengthening core Java, object-oriented design, and Spring Boot fundamentals for structured server-side applications.',
  },
  {
    index: '02',
    title: 'Software Testing & Regression Selection',
    summary:
      'Applying JUnit 5 and impact-based regression selection so code changes are checked reliably without unnecessary overhead.',
  },
  {
    index: '03',
    title: 'Static Code Analysis & Dependency Tracking',
    summary:
      'Working with AST parsing (JavaParser), Git revision diffs (JGit), and call-graph traversal to understand how changes propagate.',
  },
  {
    index: '04',
    title: 'REST APIs & Database-Driven Systems',
    summary:
      'Designing clean API contracts, schema validation, authentication isolation, and SQL/MongoDB persistence layers.',
  },
];

export const CurrentFocus: React.FC = () => {
  return (
    <section
      id="focus"
      className="bg-[#191916] dark:bg-[#121210] text-[#F5F3EE] py-20 sm:py-24 border-b border-[#2E2D28]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C4A47C]">
              06 / Current Focus
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#F5F3EE]">
              Practical engineering areas
            </h2>
            <p className="mt-4 text-sm text-[#B2ADA3] leading-relaxed">
              Preparing for Java backend and software development internship opportunities through
              hands-on implementation and testing.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-[#2E2D28] pt-8">
              {FOCUS_AREAS.map((area) => (
                <div key={area.index} className="border-l border-[#2E2D28] pl-5">
                  <span className="font-mono text-xs text-[#C4A47C]">{area.index}</span>
                  <h3 className="mt-1.5 font-editorial text-xl font-medium text-[#F5F3EE]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#B2ADA3] leading-relaxed">{area.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
