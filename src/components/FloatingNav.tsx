import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MagneticLinkButton } from './Magnetic';

interface FloatingNavProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT ME' },
  { id: 'works', label: 'RECENT WORKS' },
  { id: 'pricing', label: 'PRICING' },
];

export const FloatingNav: React.FC<FloatingNavProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2">
      <div
        className={`glass-nav flex items-center justify-between gap-6 rounded-full px-5 py-2.5 md:px-6 md:py-3 transition-all duration-300 ${
          scrolled ? 'shadow-[0_18px_46px_-14px_rgba(17,17,19,0.14)] bg-white/85' : ''
        }`}
      >
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-display text-lg md:text-xl font-semibold tracking-tight text-[#111113] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] rounded-md"
        >
          Jhaizel Jacela
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative text-[12px] font-medium tracking-[0.09em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] rounded-sm py-1 ${
                  isActive
                    ? 'text-[#7A101E]'
                    : 'text-[#111113]/75 hover:text-[#111113]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#7A101E] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="hidden md:flex items-center shrink-0">
          <MagneticLinkButton href="#connect" variant="primary" size="sm">
            LET’S CONNECT
          </MagneticLinkButton>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#111113] hover:bg-black/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile floating glass dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden mt-2.5 glass-nav rounded-2xl p-4 flex flex-col gap-1.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={handleLinkClick}
                className={`px-4 py-3 rounded-xl text-xs font-medium tracking-[0.09em] transition-colors ${
                  isActive
                    ? 'bg-[#7A101E]/8 text-[#7A101E]'
                    : 'text-[#111113] hover:bg-black/[0.04]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2 flex justify-stretch">
            <MagneticLinkButton
              href="#connect"
              onClick={handleLinkClick}
              variant="primary"
              size="md"
              className="w-full"
            >
              LET’S CONNECT
            </MagneticLinkButton>
          </div>
        </nav>
      )}
    </header>
  );
};
