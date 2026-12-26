import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RESUME_DATA } from '../data/resume';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#C8D9E6]/70 bg-[#FFFFFF]/90 backdrop-blur-md shadow-[0_4px_20px_-14px_rgba(47,65,86,0.2)]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#2F4156] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#567C8D]"
        >
          {RESUME_DATA.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#567C8D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#2F4156]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#567C8D] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={RESUME_DATA.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#2F4156] px-4 py-2 text-xs font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#567C8D]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            View Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C8D9E6] bg-[#FFFFFF] text-[#2F4156] md:hidden transition-colors duration-150 hover:border-[#567C8D]"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#2F4156] via-[#567C8D] to-[#C8D9E6]"
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[#C8D9E6] bg-[#FFFFFF] px-5 pb-5 pt-3 shadow-lg md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#C8D9E6]/60">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-base font-medium text-[#2F4156] transition-colors hover:text-[#567C8D]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href={RESUME_DATA.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2F4156] px-4 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#567C8D]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View Resume
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
