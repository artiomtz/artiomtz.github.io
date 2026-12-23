'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';

const NAV_LINKS = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Experience', to: 'experience' },
  { name: 'Projects', to: 'projects' },
  { name: 'Personal Projects', to: 'opensource' },
  { name: 'Education', to: 'education' },
  { name: 'Contact', to: 'contact' },
];

const SCROLL_DURATION = 500;
const SCROLL_OFFSET = -100;
const HEADER_SCROLL_THRESHOLD = 50;
const ACTIVE_SECTION_OFFSET = 110;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    let frameId: number | null = null;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'instant' });

    const updateHeader = () => {
      setScrolled(window.scrollY > HEADER_SCROLL_THRESHOLD);

      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const lastSection = NAV_LINKS.at(-1)?.to;

      if (lastSection && atBottom && document.getElementById(lastSection)) {
        setActiveSection(lastSection);
        return;
      }

      const position = window.scrollY + ACTIVE_SECTION_OFFSET;
      let currentSection = NAV_LINKS[0].to;

      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.to);
        if (section && section.getBoundingClientRect().top + window.scrollY <= position) {
          currentSection = link.to;
        }
      }

      setActiveSection(currentSection);
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        updateHeader();
      });
    };

    updateHeader();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const navigationClasses = (section: string) =>
    `cursor-pointer transition-colors ${
      activeSection === section
        ? 'font-semibold text-primary-hover'
        : 'font-medium text-heading hover:text-primary-hover'
    }`;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-surface/50 py-4 shadow-lg backdrop-blur-md' : 'bg-transparent py-6'
      }`}>
      <div className='container mx-auto flex items-center justify-between px-4 md:px-8'>
        {/* Brand */}
        <button
          type='button'
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label='Go to top of page'
          className='flex cursor-pointer items-center gap-2'>
          <Code2
            className='size-8 text-primary'
            aria-hidden='true'
          />
          <span className='text-xl font-bold tracking-tight'>
            artiomtz<span className='text-primary'>.</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label='Main navigation'
          className='hidden gap-8 md:flex'>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth
              duration={SCROLL_DURATION}
              offset={SCROLL_OFFSET}
              onClick={() => setActiveSection(link.to)}
              aria-current={activeSection === link.to ? 'location' : undefined}
              className={`text-sm ${navigationClasses(link.to)}`}>
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type='button'
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls='mobile-nav'
          className='cursor-pointer text-heading transition-colors hover:text-main xl:hidden'>
          {isOpen ? <X aria-hidden='true' /> : <Menu aria-hidden='true' />}
        </button>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              id='mobile-nav'
              aria-label='Mobile navigation'
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className='absolute top-full left-0 flex w-full flex-col gap-4 bg-surface/95 p-4 shadow-xl backdrop-blur-md xl:hidden'>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={SCROLL_DURATION}
                  offset={SCROLL_OFFSET}
                  onClick={() => {
                    setActiveSection(link.to);
                    setIsOpen(false);
                  }}
                  aria-current={activeSection === link.to ? 'location' : undefined}
                  className={`${navigationClasses(link.to)} block py-2 text-center`}>
                  {link.name}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
