import React from 'react';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-[#EAE6DD] dark:bg-[#201F1B] text-[#191916] dark:text-[#F5F3EE] py-20 sm:py-24 border-b border-[#D8D2C7] dark:border-[#2E2D28]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Section label */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#806747] dark:text-[#C4A47C]">
              01 / About
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#191916] dark:text-[#F5F3EE]">
              Practical engineering grounded in fundamentals
            </h2>
          </div>

          {/* Editorial prose */}
          <div className="lg:col-span-8 space-y-6 text-base sm:text-lg leading-relaxed text-[#5E5A52] dark:text-[#B2ADA3]">
            <p className="text-[#191916] dark:text-[#F5F3EE] font-medium">
              I am an MCA student at PES University, Bengaluru, interested in Java backend
              development, software engineering, and building practical applications. I focus on
              understanding how applications work internally, implementing backend functionality, and
              developing maintainable software.
            </p>

            <p>
              Alongside my coursework, I build academic and personal projects spanning static code
              impact analysis in Java, RESTful API design, and database-backed web applications. I
              prefer learning through implementation—structuring data models, handling validation
              and edge cases, and writing tests to verify behavior—rather than stopping at
              surface-level theory.
            </p>

            <div className="pt-6 border-t border-[#D8D2C7] dark:border-[#2E2D28] grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Backend Focus
                </p>
                <p className="mt-1.5 font-medium text-[#191916] dark:text-[#F5F3EE]">
                  Java, Spring Boot, Node.js, and structured REST APIs
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Data &amp; Testing
                </p>
                <p className="mt-1.5 font-medium text-[#191916] dark:text-[#F5F3EE]">
                  MySQL, MongoDB, JUnit 5, and regression impact analysis
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#77736B] dark:text-[#B2ADA3]">
                  Academic Status
                </p>
                <p className="mt-1.5 font-medium text-[#191916] dark:text-[#F5F3EE]">
                  MCA at PES University · Expected July 2027
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
