import React from 'react';

interface SkillGroup {
  category: string;
  items: string[];
  note?: string;
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['Java', 'SQL', 'JavaScript'],
  },
  {
    category: 'Backend Development',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'REST API Development'],
  },
  {
    category: 'Frontend Development',
    items: ['React', 'HTML', 'CSS'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'MongoDB', 'Oracle Database'],
    note: 'Oracle Database exposure through Oracle Database Explorer training.',
  },
  {
    category: 'Development & Testing Tools',
    items: ['Git', 'GitHub', 'Maven', 'JUnit 5'],
  },
  {
    category: 'Core Engineering Concepts',
    items: ['Object-Oriented Programming', 'Regression Testing', 'Code & Dependency Analysis'],
  },
];

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="bg-[#EAE6DD] dark:bg-[#201F1B] text-[#191916] dark:text-[#F5F3EE] py-20 sm:py-24 border-b border-[#D8D2C7] dark:border-[#2E2D28]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#806747] dark:text-[#C4A47C]">
              03 / Technical Skills
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium tracking-tight">
              Languages, frameworks &amp; tooling
            </h2>
            <p className="mt-4 text-sm text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
              Technologies applied across academic coursework, backend tooling, and full-stack
              projects.
            </p>
          </div>

          <div className="lg:col-span-8">
            <dl className="divide-y divide-[#D8D2C7] dark:divide-[#2E2D28] border-t border-b border-[#D8D2C7] dark:border-[#2E2D28]">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <dt className="sm:col-span-5 font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                    {group.category}
                  </dt>
                  <dd className="sm:col-span-7">
                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-base font-medium text-[#191916] dark:text-[#F5F3EE]">
                      {group.items.map((item, idx) => (
                        <span key={item} className="inline-flex items-center">
                          {item}
                          {idx < group.items.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="ml-5 text-[#D8D2C7] dark:text-[#3F3D36]"
                            >
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                    {group.note && (
                      <p className="mt-1.5 text-xs text-[#77736B] dark:text-[#B2ADA3]">
                        {group.note}
                      </p>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
