import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface SecondaryProject {
  number: string;
  type: string;
  title: string;
  description: string;
  highlights: string[];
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
      'Parses Java code with JavaParser to detect changed methods (including signature edits), ignore comment-only changes, and flag non-method edits such as fields, imports, and constructors.',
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

const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    number: '02',
    type: 'Interactive Web Application',
    title: 'CHESS-LLM (LLM Chess Arena)',
    description:
      'An interactive browser chess application where users play against Gemini AI, featuring full legal move validation, move highlighting, timer support, adjustable AI difficulty, a hint system, and spectator AI mode.',
    highlights: [
      'Full chessboard move validation, legal move highlighting, and game timer controls.',
      'Gemini AI opponent move generation with configurable difficulty levels, hints, and spectator mode.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Gemini AI'],
    imageUrl: '/images/projects/chess-llm.jpg',
    imageAlt: 'Wooden chess pieces arranged on a dark board representing chess strategy and AI gameplay',
    repoUrl: 'https://github.com/Chandan-1818/CHESS-LLM',
  },
  {
    number: '03',
    type: 'Full-Stack MERN Application',
    title: 'EXPENSE-TRACKER',
    description:
      'A full-stack personal finance and expense management web application to record income, manage expenses, and monitor overall financial balance.',
    highlights: [
      'Express.js REST API with JWT and cookie authentication, Helmet, input validation, and MongoDB persistence.',
      'React frontend featuring category management, Recharts spending analytics, TanStack Query, notifications, and reports.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Recharts', 'TanStack Query'],
    imageUrl: '/images/projects/expense-tracker.webp',
    imageAlt: 'Close-up of a financial calculator keypad representing personal budgeting and expense tracking',
    repoUrl: 'https://github.com/Chandan-1818/EXPENSE-TRACKER',
  },
  {
    number: '04',
    type: 'Operating Systems Simulator',
    title: 'CPU-SCHEDULAR (SchedViz)',
    description:
      'An interactive CPU scheduling simulator built with React that visualizes process execution timelines and computes scheduling performance metrics across six classic OS algorithms.',
    highlights: [
      'Implements FCFS, SJF, SRTF, Round Robin, Priority, and Preemptive Priority algorithms with animated Gantt charts and ready-queue traces.',
      'Computes average turnaround time, waiting time, CPU utilization, and throughput with MongoDB-style localStorage history.',
    ],
    stack: ['React', 'JavaScript', 'CSS3', 'localStorage'],
    imageUrl: '/images/projects/cpu-scheduler.jpg',
    imageAlt: 'Macro photograph of computer processor microchips on a circuit board representing CPU scheduling',
    repoUrl: 'https://github.com/Chandan-1818/CPU-SCHEDULAR',
  },
  {
    number: '05',
    type: 'Full-Stack Python Web Application',
    title: 'FOOD-NUTRIENTS-MEAL-PLANNER',
    description:
      'A Flask and SQLAlchemy web application for tracking health parameters and organizing nutrition and meal plans with authenticated user dashboards.',
    highlights: [
      'User registration and login with email OTP verification, CAPTCHA checks, password reset, and Werkzeug password hashing.',
      'SQLAlchemy database models storing user profiles and health data across SQLite (development) and PostgreSQL (production), plus an admin dashboard.',
    ],
    stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite / PostgreSQL', 'HTML / Jinja2'],
    imageUrl: '/images/projects/food-meal-planner.jpg',
    imageAlt: 'Fresh salad bowl with leafy greens and vegetables representing balanced nutrition and meal planning',
    repoUrl: 'https://github.com/Chandan-1818/FOOD-NUTRIENTS-MEAL-PLANNER',
  },
  {
    number: '06',
    type: 'Full-Stack MERN Application',
    title: 'Cricket Score Tracker',
    description:
      'A MERN web application for managing cricket matches, recording ball-by-ball live scoring updates, computing second-innings targets, and maintaining persistent match history and player statistics.',
    highlights: [
      'Tracks team rosters, ball-by-ball scoring, batting and bowling stats, and automatic second-innings target outcomes.',
      'Express.js CRUD APIs with payload validation and nested Mongoose schemas in MongoDB.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    imageUrl: '/images/projects/cricket-score-tracker.webp',
    imageAlt: 'Cricket stadium pitch during an active match representing live match scoring and statistics',
    repoUrl: 'https://github.com/Chandan-1818/cricket-score-tracker',
  },
  {
    number: '07',
    type: 'Authenticated MERN Application',
    title: 'TaskFlow — Multi-User To-Do Application',
    description:
      'A multi-user task management web application with JWT authentication, account-level data isolation, personalized dashboard stats, and server-side query controls.',
    highlights: [
      'JWT authentication, bcrypt password hashing, protected routes, and queries scoped strictly to the signed-in user.',
      'Supports priorities, categories, due dates, server-side search, filtering, sorting, and pagination.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    imageUrl: '/images/projects/taskflow-todo.jpg',
    imageAlt: 'Minimalist notebook and pen on a dark wooden desk representing task organization and planning',
    repoUrl: 'https://github.com/Chandan-1818/to-do',
  },
];

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-[#F8FAFC] text-[#192B38] py-20 sm:py-28 border-b border-[#D2E0E9]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Section header */}
        <Reveal className="pb-8 border-b border-[#D2E0E9] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#527F9F]">
              03 / Projects
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
              Selected Engineering Work
            </h2>
          </div>

          <p className="text-sm text-[#647583] max-w-md leading-relaxed">
            Academic capstone work and personal full-stack projects spanning Java static analysis,
            Python Flask, React, and MERN systems.
          </p>
        </Reveal>

        {/* PRIMARY MCA CAPSTONE PROJECT — Strongest Visual Emphasis */}
        <article className="py-14 sm:py-20 border-b border-[#D2E0E9]">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-baseline gap-3">
                <span className="font-editorial italic text-4xl sm:text-5xl text-[#527F9F]">
                  01
                </span>
                <span className="border-l-2 border-[#8FB9D4] pl-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#527F9F]">
                  Primary MCA Capstone Project · Java Static Analysis
                </span>
              </div>
              <span className="font-mono text-xs text-[#647583]">
                Java 17 · JGit · JavaParser · Maven · JUnit 5
              </span>
            </div>

            <h3 className="font-editorial text-3xl sm:text-4xl lg:text-[2.95rem] font-normal leading-[1.08] tracking-[-0.015em] text-[#192B38] max-w-4xl pb-10 border-b border-[#D2E0E9]">
              Change-Sensitive Regression Test Selection Using Code Impact Analysis
            </h3>
          </Reveal>

          {/* Two-column editorial capstone composition */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Overview, Problem, Implementation, Links */}
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#527F9F]">
                  Overview
                </p>
                <p className="text-[15px] sm:text-base text-[#192B38] leading-[1.7]">
                  A Java command-line tool that analyzes source-code changes between Git revisions
                  and selects potentially affected regression tests using static code impact
                  analysis.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-[#8FB9D4] bg-[#EDF5FA] pl-4 pr-4 py-3.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#527F9F]">
                  Problem Being Solved
                </p>
                <p className="text-sm text-[#647583] leading-relaxed">
                  Running an entire test suite after small code edits adds unnecessary overhead,
                  while naive filtering risks missing impacted tests—especially around overloaded
                  methods and non-method edits like fields, imports, or constructors.
                </p>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#527F9F]">
                  Technical Implementation
                </p>
                <ol className="divide-y divide-[#D2E0E9] border-t border-b border-[#D2E0E9]">
                  {CAPSTONE_STEPS.map((item) => (
                    <li key={item.step} className="py-3.5 grid grid-cols-12 gap-3 items-baseline">
                      <span className="col-span-2 sm:col-span-1 font-mono text-xs font-medium text-[#527F9F]">
                        {item.step}
                      </span>
                      <div className="col-span-10 sm:col-span-11">
                        <h4 className="text-sm font-semibold text-[#192B38]">{item.title}</h4>
                        <p className="mt-1 text-xs sm:text-sm text-[#647583] leading-relaxed">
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
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-[#192B38] text-[#F5F8FA] hover:bg-[#527F9F] transition-colors"
                >
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            {/* Right: Large representative software engineering visual */}
            <Reveal delay={0.08} className="lg:col-span-6 space-y-3">
              <div className="overflow-hidden border border-[#D2E0E9] bg-[#EDF5FA] aspect-[16/10]">
                <img
                  src="/images/projects/code-impact-analysis.jpg"
                  alt="Developer workstation displaying source code editor representing static code impact analysis"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#647583] pt-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#527F9F]">
                  Java 17 · JGit · JavaParser · Maven · JUnit 5
                </span>
                <span>CLI Static Analysis Tool</span>
              </div>
            </Reveal>
          </div>
        </article>

        {/* SECONDARY PROJECTS — Alternating Two-Column Editorial Layouts */}
        <div className="divide-y divide-[#D2E0E9]">
          {SECONDARY_PROJECTS.map((project, index) => {
            const imageOnLeft = index % 2 === 0;
            return (
              <article key={project.number} className="py-12 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Image column */}
                  <Reveal
                    className={`lg:col-span-5 ${
                      imageOnLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="overflow-hidden border border-[#D2E0E9] bg-[#EDF5FA] aspect-[16/10]">
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </div>
                  </Reveal>

                  {/* Text & metadata column */}
                  <Reveal
                    delay={0.05}
                    className={`lg:col-span-7 space-y-5 ${
                      imageOnLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3">
                        <span className="font-editorial italic text-3xl text-[#527F9F]">
                          {project.number}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#647583]">
                          {project.type}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#527F9F]">
                        {project.stack.join(' · ')}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#192B38] leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-[15px] text-[#192B38] leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 text-sm text-[#647583] border-l-2 border-[#8FB9D4] pl-4">
                      {project.highlights.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-1 flex flex-wrap items-center gap-6">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-sm font-medium text-[#192B38] hover:text-[#527F9F] transition-colors"
                      >
                        <span>View GitHub</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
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
