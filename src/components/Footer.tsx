import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#191916] dark:bg-[#121210] text-[#F5F3EE] border-t border-[#2E2D28] py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#2E2D28]">
          <div>
            <p className="font-editorial text-2xl font-medium text-[#F5F3EE]">Chandan S</p>
            <p className="mt-1 text-sm text-[#B2ADA3]">
              Aspiring Java Backend Developer · MCA Student at PES University, Bengaluru
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a
              href="https://github.com/Chandan-1818"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F3EE] hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/chandans269"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F3EE] hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:chandan895121@gmail.com"
              className="text-[#F5F3EE] hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
            >
              Email
            </a>
            <a
              href="/resume.pdf"
              download="Chandan_S_Resume.pdf"
              className="text-[#F5F3EE] hover:text-[#C4A47C] underline underline-offset-4 transition-colors"
            >
              Resume
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B2ADA3]">
          <p>&copy; {currentYear} Chandan S. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-[#B2ADA3] hover:text-[#C4A47C] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
