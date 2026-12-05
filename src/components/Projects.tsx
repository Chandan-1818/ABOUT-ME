import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface Project {
  number: string;
  type: string;
  title: string;
  description: string;
  stack: string[];
  imageUrl: string;
  imageAlt: string;
  repoUrl: string;
}

const CAPSTONE_STEPS = [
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
      'Parses Java code with JavaParser to detect changed methods, ignore comment-only changes, and flag non-method edits such as fields, imports, and constructors.',
  },
  {
    step: '03',
    title: 'Reverse Call-Graph Traversal',
    detail:
      'Constructs a name-based method dependency graph and traverses callers in reverse using depth-limited BFS to identify directly and transitively impacted methods.',
  },
  {
    step: '04',
    title: 'Selective Test Execution & Safety Verification',
    detail:
      'Maps impacted methods to JUnit 5 tests, warns on uncovered changed methods, compares overloaded methods conservatively, and verifies selection safety via Maven and a fault-injection runner.',
  },
];

const PROJECTS: Project[] = [
  {
    number: '02',
    type: 'Full-Stack MERN Application',
    title: 'Cricket Score Tracker',
    description:
      'A MERN web application for managing cricket matches, recording ball-by-ball live scoring updates, computing second-innings targets, and maintaining persistent match history and player statistics.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    imageUrl: '/images/projects/cricket-score-tracker.webp',
    imageAlt: 'Cricket stadium pitch during an active match representing live match scoring and statistics',
    repoUrl: 'https://github.com/Chandan-1818/cricket-score-tracker',
  },
  {
    number: '03',
    type: 'Authenticated MERN Application',
    title: 'TaskFlow — Multi-User To-Do Application',
    description:
      'A multi-user task management web application with JWT authentication, account-level data isolation, personalized dashboard stats, and server-side query controls.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    imageUrl: '/images/projects/taskflow-todo.jpg',
    imageAlt: 'Minimalist notebook and pen on a dark wooden desk representing task organization and planning',
    repoUrl: 'https://github.com/Chandan-1818/to-do',
  },
  {
    number: '04',
    type: 'Interactive Web Application',
    title: 'CHESS-LLM (LLM Chess Arena)',
    description:
      'An interactive browser chess application where users play against Gemini AI, featuring full legal move validation, move highlighting, timer support, adjustable AI difficulty, a hint system, and spectator AI mode.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Gemini AI'],
    imageUrl: '/images/projects/chess-llm.jpg',
    imageAlt: 'Wooden chess pieces arranged on a dark board representing chess strategy and AI gameplay',
    repoUrl: 'https://github.com/Chandan-1818/CHESS-LLM',
  },
  {
    number: '05',
    type: 'Full-Stack MERN Application',
    title: 'EXPENSE-TRACKER',
    description:
      'A full-stack personal finance and expense management web application to record income, manage expenses, and monitor overall financial balance.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Recharts'],
    imageUrl: '/images/projects/expense-tracker.webp',
    imageAlt: 'Close-up of a financial calculator keypad representing personal budgeting and expense tracking',
    repoUrl: 'https://github.com/Chandan-1818/EXPENSE-TRACKER',
  },
  {
    number: '06',
    type: 'Operating Systems Simulator',
    title: 'CPU-SCHEDULAR (SchedViz)',
    description:
      'An interactive CPU scheduling simulator built with React that visualizes process execution timelines and computes scheduling performance metrics across six classic OS algorithms.',
    stack: ['React', 'JavaScript', 'CSS3', 'localStorage'],
    imageUrl: '/images/projects/cpu-scheduler.jpg',
    imageAlt: 'Macro photograph of computer processor microchips on a circuit board representing CPU scheduling',
    repoUrl: 'https://github.com/Chandan-1818/CPU-SCHEDULAR',
  },
  {
    number: '07',
    type: 'Full-Stack Python Web Application',
    title: 'FOOD-NUTRIENTS-MEAL-PLANNER',
    description:
      'A Flask and SQLAlchemy web application for tracking health parameters and organizing nutrition and meal plans with authenticated user dashboards.',
    stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite / PostgreSQL', 'Jinja2'],
    imageUrl: '/images/projects/food-meal-planner.jpg',
    imageAlt: 'Fresh salad bowl with leafy greens and vegetables representing balanced nutrition and meal planning',
    repoUrl: 'https://github.com/Chandan-1818/FOOD-NUTRIENTS-MEAL-PLANNER',
  },
];

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-[#080808] text-[#F5F5F5] py-20 sm:py-28 border-b border-[#292929]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section header */}
        <Reveal className="pb-8 border-b border-[#292929] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C81024]">
              01 / Work
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide">
              SELECTED PROJECTS
            </h2>
          </div>
          <p className="text-sm text-[#A3A3A3] max-w-md leading-relaxed">
            Academic capstone work and personal full-stack projects spanning Java static analysis,
            Python Flask, React, and MERN systems.
          </p>
        </Reveal>

        {/* PRIMARY MCA CAPSTONE PROJECT */}
        <article className="py-14 sm:py-20 border-b border-[#292929]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-6xl sm:text-7xl leading-none text-[#C81024]">
                  01
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C81024]">
                  Primary MCA Capstone · Java Static Analysis
                </span>
              </div>
              <span className="font-mono text-xs text-[#A3A3A3]">
                Java 17 · JGit · JavaParser · Maven · JUnit 5
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-wide leading-tight text-[#F5F5F5] max-w-4xl pb-10 border-b border-[#292929]">
              Change-Sensitive Regression Test Selection Using Code Impact Analysis
            </h3>
          </Reveal>

          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C81024]">
                  Overview
                </p>
                <p className="text-[15px] sm:text-base text-[#F5F5F5] leading-[1.7]">
                  A Java command-line tool that analyzes source-code changes between Git revisions
                  and selects potentially affected regression tests using static code impact
                  analysis.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-[#C81024] bg-[#111111] pl-4 pr-4 py-3.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C81024]">
                  Problem Being Solved
                </p>
                <p className="text-sm text-[#A3A3A3] leading-relaxed">
                  Running an entire test suite after small code edits adds unnecessary overhead,
                  while naive filtering risks missing impacted tests—especially around overloaded
                  methods and non-method edits like fields, imports, or constructors.
                </p>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C81024]">
                  Technical Implementation
                </p>
                <ol className="divide-y divide-[#292929] border-t border-b border-[#292929]">
                  {CAPSTONE_STEPS.map((item) => (
                    <li key={item.step} className="py-3.5 grid grid-cols-12 gap-3 items-baseline">
                      <span className="col-span-2 sm:col-span-1 font-mono text-xs font-medium text-[#C81024]">
                        {item.step}
                      </span>
                      <div className="col-span-10 sm:col-span-11">
                        <h4 className="text-sm font-semibold text-[#F5F5F5]">{item.title}</h4>
                        <p className="mt-1 text-xs sm:text-sm text-[#A3A3A3] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <a
                  href="https://github.com/Chandan-1818/code-change-check"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] bg-[#C81024] text-[#F5F5F5] hover:bg-[#8F0B18] transition-colors"
                >
                  <span>View Repository</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-3">
              <div className="overflow-hidden border border-[#292929] bg-[#111111] aspect-[16/10]">
                <img
                  src="/images/projects/code-impact-analysis.jpg"
                  alt="Developer workstation displaying source code editor representing static code impact analysis"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A3A3A3] pt-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C81024]">
                  Java 17 · JGit · JavaParser · Maven · JUnit 5
                </span>
                <span>CLI Static Analysis Tool</span>
              </div>
            </Reveal>
          </div>
        </article>

        {/* SECONDARY PROJECTS — Editorial rows */}
        <div className="divide-y divide-[#292929]">
          {PROJECTS.map((project, index) => {
            const imageOnLeft = index % 2 === 0;
            return (
              <article key={project.number} className="py-12 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <Reveal
                    className={`lg:col-span-5 ${
                      imageOnLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="overflow-hidden border border-[#292929] bg-[#111111] aspect-[16/10]">
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </div>
                  </Reveal>

                  <Reveal
                    delay={0.05}
                    className={`lg:col-span-7 space-y-5 ${
                      imageOnLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-5xl leading-none text-[#C81024]">
                          {project.number}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3A3A3]">
                          {project.type}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#C81024]">
                        {project.stack.join(' · ')}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F5] leading-tight">
                      {project.title}
                    </h3>

                    <p className="text-[15px] text-[#A3A3A3] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-6">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-[#F5F5F5] hover:text-[#C81024] transition-colors"
                      >
                        <span>View GitHub</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
