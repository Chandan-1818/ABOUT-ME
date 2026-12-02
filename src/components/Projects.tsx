import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

const PRIMARY_WORKFLOW: WorkflowStep[] = [
  {
    step: '01',
    title: 'Git Revision Comparison',
    detail:
      'Extracts commit history and file diffs between two Git revisions using JGit to locate modified Java sources.',
  },
  {
    step: '02',
    title: 'AST & Method-Level Analysis',
    detail:
      'Parses Java code with JavaParser to detect changed methods (including signature edits), ignore comment-only changes, and flag non-method edits such as fields, imports, and constructors.',
  },
  {
    step: '03',
    title: 'Reverse Call-Graph Traversal',
    detail:
      'Constructs a name-based method dependency graph and traverses callers in reverse using depth-limited BFS to find directly and transitively impacted methods.',
  },
  {
    step: '04',
    title: 'Regression Test Selection & Execution',
    detail:
      'Maps impacted methods to test cases, warns when changed methods have no covering tests, and supports selective execution through Maven and JUnit 5.',
  },
];

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-[#F5F3EE] dark:bg-[#191916] text-[#191916] dark:text-[#F5F3EE] py-20 sm:py-28 border-b border-[#D8D2C7] dark:border-[#2E2D28]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#D8D2C7] dark:border-[#2E2D28]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#806747] dark:text-[#C4A47C]">
              02 / Selected Work
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium tracking-tight">
              Featured Projects
            </h2>
          </div>
          <p className="text-sm text-[#5E5A52] dark:text-[#B2ADA3] max-w-md">
            Focused on backend logic, static source-code analysis, REST API structure, and
            database-driven applications.
          </p>
        </div>

        {/* Project 01 — Primary Featured Case Study */}
        <article className="py-14 sm:py-20 border-b border-[#D8D2C7] dark:border-[#2E2D28]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-4">
              <span className="font-editorial text-3xl sm:text-4xl text-[#806747] dark:text-[#C4A47C]">
                01
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#77736B] dark:text-[#B2ADA3]">
                Primary Featured Project · Academic Work
              </span>
            </div>
            <span className="font-mono text-xs text-[#5E5A52] dark:text-[#B2ADA3]">
              Java 17 · JGit · JavaParser · Maven · JUnit 5
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column: Summary & Links */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="font-editorial text-2xl sm:text-4xl font-medium leading-tight tracking-tight text-[#191916] dark:text-[#F5F3EE]">
                Change-Sensitive Regression Test Selection Using Code Impact Analysis
              </h3>

              <p className="text-base text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
                A Java command-line tool that analyzes source-code changes between Git revisions and
                identifies potentially affected regression tests using static code impact analysis.
              </p>

              <div className="border-l-2 border-[#806747] dark:border-[#C4A47C] pl-4 space-y-2 text-sm text-[#5E5A52] dark:text-[#B2ADA3]">
                <p className="font-medium text-[#191916] dark:text-[#F5F3EE]">
                  Conservative Impact Handling
                </p>
                <p>
                  Overloaded methods are compared together so changes are not hidden—prioritizing
                  selection safety over aggressive pruning. It also supports comparing full vs.
                  selected suite runs through Maven and includes a fault-injection runner to verify
                  selection safety.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="https://github.com/Chandan-1818/code-change-check"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#191916] text-[#F5F3EE] dark:bg-[#F5F3EE] dark:text-[#191916] hover:bg-[#806747] dark:hover:bg-[#C4A47C] transition-colors"
                >
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right column: Technical Workflow Breakdown */}
            <div className="lg:col-span-7 lg:border-l lg:border-[#D8D2C7] dark:lg:border-[#2E2D28] lg:pl-10">
              <p className="font-mono text-xs uppercase tracking-widest text-[#77736B] dark:text-[#B2ADA3] mb-6">
                Technical Workflow &amp; Architecture
              </p>

              <ol className="divide-y divide-[#D8D2C7] dark:divide-[#2E2D28] border-t border-b border-[#D8D2C7] dark:border-[#2E2D28]">
                {PRIMARY_WORKFLOW.map((item) => (
                  <li key={item.step} className="py-5 grid grid-cols-12 gap-4 items-baseline">
                    <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[#806747] dark:text-[#C4A47C]">
                      {item.step}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h4 className="text-base font-medium text-[#191916] dark:text-[#F5F3EE]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </article>

        {/* Project 02 — Alternating Layout (Implementation Left, Overview Right on Desktop) */}
        <article className="py-14 sm:py-16 border-b border-[#D8D2C7] dark:border-[#2E2D28]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-4">
              <span className="font-editorial text-2xl sm:text-3xl text-[#806747] dark:text-[#C4A47C]">
                02
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#77736B] dark:text-[#B2ADA3]">
                Full-Stack Web Application
              </span>
            </div>
            <span className="font-mono text-xs text-[#5E5A52] dark:text-[#B2ADA3]">
              React · Node.js · Express.js · MongoDB
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contributions on left for desktop alternating rhythm */}
            <div className="lg:col-span-7 order-2 lg:order-1 lg:pr-10 lg:border-r lg:border-[#D8D2C7] dark:lg:border-[#2E2D28]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#77736B] dark:text-[#B2ADA3] mb-4">
                Implemented Functionality
              </p>
              <ul className="divide-y divide-[#D8D2C7] dark:divide-[#2E2D28] border-t border-b border-[#D8D2C7] dark:border-[#2E2D28] text-sm text-[#5E5A52] dark:text-[#B2ADA3]">
                <li className="py-3.5">
                  <span className="font-medium text-[#191916] dark:text-[#F5F3EE]">
                    Match Scoring &amp; Statistics:
                  </span>{' '}
                  Tracks ball-by-ball match scoring alongside batting and bowling statistics across
                  innings.
                </li>
                <li className="py-3.5">
                  <span className="font-medium text-[#191916] dark:text-[#F5F3EE]">
                    Second-Innings Target &amp; Results:
                  </span>{' '}
                  Automatically computes second-innings target scores and final match outcomes.
                </li>
                <li className="py-3.5">
                  <span className="font-medium text-[#191916] dark:text-[#F5F3EE]">
                    REST API &amp; Validation:
                  </span>{' '}
                  CRUD REST APIs in Express.js with request payload validation and centralized error
                  handling.
                </li>
                <li className="py-3.5">
                  <span className="font-medium text-[#191916] dark:text-[#F5F3EE]">
                    Data Modeling &amp; History:
                  </span>{' '}
                  Persists match history in MongoDB using nested Mongoose schemas for matches,
                  innings, and player stats.
                </li>
              </ul>
            </div>

            {/* Summary on right */}
            <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#191916] dark:text-[#F5F3EE]">
                Cricket Score Tracker
              </h3>
              <p className="text-base text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
                A web application for managing cricket matches, recording live scoring updates,
                computing second-innings targets, and maintaining persistent match history and
                player statistics.
              </p>
              <div className="pt-2">
                <a
                  href="https://github.com/Chandan-1818/cricket-score-tracker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
                >
                  <span>github.com/Chandan-1818/cricket-score-tracker</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Project 03 — Standard Editorial Layout (Overview Left, Implementation Right) */}
        <article className="pt-14 sm:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-4">
              <span className="font-editorial text-2xl sm:text-3xl text-[#806747] dark:text-[#C4A47C]">
                03
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#77736B] dark:text-[#B2ADA3]">
                Authenticated Task Management
              </span>
            </div>
            <span className="font-mono text-xs text-[#5E5A52] dark:text-[#B2ADA3]">
              React · Node.js · Express.js · MongoDB · JWT
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#191916] dark:text-[#F5F3EE]">
                TaskFlow — Multi-User To-Do Application
              </h3>
              <p className="text-base text-[#5E5A52] dark:text-[#B2ADA3] leading-relaxed">
                A multi-user task management application designed to organize individual tasks with
                account-level data isolation, authentication, and server-side query controls.
              </p>
              <div className="pt-2">
                <a
                  href="https://github.com/Chandan-1818/to-do"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
                >
                  <span>github.com/Chandan-1818/to-do</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-[#D8D2C7] dark:lg:border-[#2E2D28] lg:pl-10">
              <p className="font-mono text-xs uppercase tracking-widest text-[#77736B] dark:text-[#B2ADA3] mb-4">
                Implemented Functionality
              </p>
              <ul className="divide-y divide-[#D8D2C7] dark:divide-[#2E2D28] border-t border-b border-[#D8D2C7] dark:border-[#2E2D28] text-sm text-[#5E5A52] dark:text-[#B2ADA3]">
                <li className="py-3.5">
                  <span className="font-medium text-[#191916] dark:text-[#F5F3EE]">
                    Authentication &amp; Isolation:
                  </span>{' '}
                  JWT authentication, bcrypt password hashing, protected routes, and per-user data
                  isolation with database queries scoped to the signed-in user.
                </li>
                <li className="py-3.5">
                  <span className="font-medium text-[#191916] dark:text-[#F5F3EE]">
                    Task Lifecycle &amp; Organization:
                  </span>{' '}
                  Task creation, updating, and deletion supporting categories, priorities, due
                  dates, and dashboard statistics.
                </li>
                <li className="py-3.5">
                  <span className="font-medium text-[#191916] dark:text-[#F5F3EE]">
                    Server-Side Querying &amp; Validation:
                  </span>{' '}
                  REST APIs supporting server-side search, filtering, sorting, pagination, and
                  request payload validation.
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
