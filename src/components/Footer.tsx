import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#192B38] text-[#F5F8FA] border-t border-[#2C4254] py-9">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <span className="font-mono text-xs uppercase tracking-[0.22em] font-medium text-[#F5F8FA]">
          CHANDAN S.
        </span>

        <div className="flex flex-wrap items-center gap-7 text-xs font-mono uppercase tracking-[0.14em]">
          <a
            href="https://github.com/Chandan-1818"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link editorial-link-dark text-[#F5F8FA] hover:text-[#8FB9D4] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/chandans269/"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link editorial-link-dark text-[#F5F8FA] hover:text-[#8FB9D4] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="/resume.pdf"
            download="Chandan_S_Resume.pdf"
            className="editorial-link editorial-link-dark text-[#F5F8FA] hover:text-[#8FB9D4] transition-colors"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#8FB9D4] hover:text-[#F5F8FA] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={12} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
