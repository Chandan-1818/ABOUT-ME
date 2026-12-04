import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const ids = ['home', ...NAV_ITEMS.map((item) => item.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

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
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.08, 0.25, 0.5],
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
    <header className="sticky top-0 z-40 border-b border-[#D2E0E9] bg-[#EDF5FA]">
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-6"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-mono text-xs uppercase tracking-[0.22em] font-medium text-[#192B38] hover:text-[#527F9F] transition-colors shrink-0"
        >
          CHANDAN S.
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
                className={`relative py-1 text-[13px] tracking-wide transition-colors ${
                  isActive
                    ? 'text-[#192B38] font-semibold'
                    : 'text-[#647583] hover:text-[#192B38]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#527F9F]"
                  />
                )}
              </a>
            );
          })}

          <span aria-hidden="true" className="h-3.5 w-px bg-[#D2E0E9]" />

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link font-mono text-[11px] uppercase tracking-[0.14em] text-[#192B38] hover:text-[#527F9F] transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-1.5 text-[#192B38] hover:text-[#527F9F] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#D2E0E9] bg-[#F8FAFC]"
        >
          <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col divide-y divide-[#D2E0E9]">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-3.5 flex items-baseline justify-between transition-colors ${
                    isActive ? 'text-[#527F9F] font-medium' : 'text-[#192B38]'
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-[#647583]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-editorial text-2xl">{item.label}</span>
                  </span>
                  {isActive && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#527F9F]">
                      Current
                    </span>
                  )}
                </a>
              );
            })}
            <div className="pt-4 pb-1 flex flex-wrap items-center gap-6">
              <a
                href="/resume.pdf"
                download="Chandan_S_Resume.pdf"
                className="editorial-link font-mono text-xs uppercase tracking-[0.14em] text-[#192B38]"
              >
                Download Resume
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-mono text-xs uppercase tracking-[0.14em] text-[#527F9F]"
              >
                <span>Open PDF</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
