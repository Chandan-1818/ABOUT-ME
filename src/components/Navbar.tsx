import React, { useEffect, useState } from 'react';
import { Menu, X, Download, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8D2C7] dark:border-[#2E2D28] bg-[#F5F3EE]/95 dark:bg-[#191916]/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-editorial text-xl font-medium tracking-tight text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] transition-colors shrink-0"
        >
          Chandan S
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm transition-colors ${
                  isActive
                    ? 'text-[#191916] dark:text-[#F5F3EE] font-medium'
                    : 'text-[#5E5A52] dark:text-[#B2ADA3] hover:text-[#191916] dark:hover:text-[#F5F3EE]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#806747] dark:bg-[#C4A47C]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right utilities */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/resume.pdf"
            download="Chandan_S_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border border-[#191916] dark:border-[#F5F3EE] text-[#191916] dark:text-[#F5F3EE] hover:bg-[#191916] hover:text-[#F5F3EE] dark:hover:bg-[#F5F3EE] dark:hover:text-[#191916] transition-colors"
          >
            <Download size={13} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 text-[#5E5A52] dark:text-[#B2ADA3] hover:text-[#191916] dark:hover:text-[#F5F3EE] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 text-[#191916] dark:text-[#F5F3EE] hover:text-[#806747] dark:hover:text-[#C4A47C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#D8D2C7] dark:border-[#2E2D28] bg-[#F5F3EE] dark:bg-[#191916]"
        >
          <div className="max-w-6xl mx-auto px-5 py-4 flex flex-col divide-y divide-[#D8D2C7]/60 dark:divide-[#2E2D28]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-3 text-sm flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-[#806747] dark:text-[#C4A47C] font-medium'
                      : 'text-[#191916] dark:text-[#F5F3EE]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#806747] dark:text-[#C4A47C]">
                      Current
                    </span>
                  )}
                </a>
              );
            })}
            <div className="pt-4 pb-1 flex items-center gap-4">
              <a
                href="/resume.pdf"
                download="Chandan_S_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#191916] text-[#F5F3EE] dark:bg-[#F5F3EE] dark:text-[#191916]"
              >
                <Download size={13} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-wider text-[#806747] dark:text-[#C4A47C] underline underline-offset-4"
              >
                Open PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
