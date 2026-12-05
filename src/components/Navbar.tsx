import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'contact', label: 'CONTACT' },
] as const;

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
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
    <header className="sticky top-0 z-40 border-b border-[#292929] bg-[#080808]/90 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-6"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-display text-lg tracking-wide text-[#F5F5F5] hover:text-[#C81024] transition-colors shrink-0"
        >
          CHANDAN S.
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-[12px] font-medium tracking-[0.12em] transition-colors ${
                  isActive
                    ? 'text-[#F5F5F5]'
                    : 'text-[#A3A3A3] hover:text-[#F5F5F5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[22px] h-[2px] bg-[#C81024]"
                  />
                )}
              </a>
            );
          })}

          <span
            className="hidden xl:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A3A3]"
            aria-label="Open to opportunities"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C81024] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C81024]" />
            </span>
            OPEN TO OPPORTUNITIES
          </span>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-1.5 text-[#F5F5F5] hover:text-[#C81024] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#292929] bg-[#080808]"
        >
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col divide-y divide-[#292929]">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-4 flex items-baseline justify-between transition-colors ${
                    isActive ? 'text-[#C81024]' : 'text-[#F5F5F5]'
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-[#666666]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-2xl tracking-wide">{item.label}</span>
                  </span>
                  {isActive && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C81024]">
                      Current
                    </span>
                  )}
                </a>
              );
            })}
            <div className="pt-5 pb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A3A3]">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C81024]" />
              </span>
              Open to opportunities
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
