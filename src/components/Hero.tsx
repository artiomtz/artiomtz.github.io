'use client';

import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { Link } from 'react-scroll';

import { GITHUB, LINKEDIN, YEARS_EXPERIENCE } from '@/lib/constants';

const SOCIAL_LINKS = [
  { href: GITHUB, label: 'GitHub profile - artiomtz', Icon: FiGithub },
  { href: LINKEDIN, label: 'LinkedIn profile - Artiom Tsimkin', Icon: FiLinkedin },
];

export default function Hero() {
  return (
    <section
      id='home'
      aria-label='Hero - Introduction'
      className='relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 xl:pt-10 xl:pb-0'>
      {/* Background Decorations */}
      <div
        className='absolute top-20 right-0 -z-10 size-96 rounded-full bg-decorative/20 blur-[100px]'
        aria-hidden='true'
      />
      <div
        className='absolute bottom-20 left-0 -z-10 size-72 rounded-full bg-secondary-deep/20 blur-[100px]'
        aria-hidden='true'
      />

      <div className='container mx-auto grid items-center gap-12 px-4 md:grid-cols-2 md:px-8'>
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}>
          <div className='mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary-soft'>
            Available for opportunities
          </div>

          <h1 className='mb-6 text-5xl leading-tight font-bold md:text-7xl'>
            Hi, I&apos;m <br />
            <span className='text-gradient'>Artiom Tsimkin</span>
          </h1>

          <p className='mb-8 max-w-lg text-xl leading-relaxed text-muted'>
            Software Engineer specializing in backend systems, distributed platforms, and enterprise applications.
            Experienced across{' '}
            <span className='font-semibold text-primary-hover'>
              fintech, cybersecurity, robotics, and embedded systems
            </span>
            , with a track record of designing{' '}
            <span className='font-semibold text-accent-soft'>reliable software that scales</span> from hardware
            integrations to large-scale business-critical platforms.
          </p>

          {/* Primary Actions */}
          <div className='mb-10 flex flex-wrap gap-4'>
            <Link
              to='projects'
              smooth
              offset={-100}
              className='cursor-pointer rounded-lg bg-decorative px-8 py-3 font-medium text-white shadow-lg shadow-decorative/20 transition-all hover:bg-primary-deep'>
              View Work
            </Link>
            <a
              href='/Artiom_Tsimkin_Resume.pdf'
              download
              className='group flex items-center gap-2 rounded-lg border border-border px-8 py-3 font-medium text-heading transition-all hover:border-primary hover:text-primary-hover'>
              <Download
                className='size-4 transition-transform group-hover:translate-y-1'
                aria-hidden='true'
              />
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div
            className='flex gap-6'
            aria-label='Social profiles'>
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a
                key={href}
                href={href}
                target='_blank'
                rel='noopener noreferrer me'
                aria-label={label}
                className='flex size-12 items-center justify-center rounded-full border border-border/50 bg-surface-elevated/50 text-muted transition-all hover:border-primary/50 hover:bg-decorative/20 hover:text-primary-hover'>
                <Icon
                  className='size-5'
                  aria-hidden='true'
                />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Code Editor Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className='relative hidden md:block'>
          <div className='group relative h-125 w-full overflow-hidden rounded-2xl border border-surface-elevated bg-surface/50'>
            <div
              className='absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-50'
              aria-hidden='true'
            />

            {/* Editor Toolbar */}
            <div className='flex items-center gap-2 border-b border-surface-elevated p-4'>
              <div
                className='size-3 rounded-full bg-danger/80'
                aria-hidden='true'
              />
              <div
                className='size-3 rounded-full bg-code-warning/80'
                aria-hidden='true'
              />
              <div
                className='size-3 rounded-full bg-success/80'
                aria-hidden='true'
              />
              <div className='ml-4 font-mono text-xs text-subtle'>Developer.tsx</div>
            </div>

            {/* Example Code */}
            <div className='space-y-4 p-6 font-mono text-sm text-muted'>
              <div>
                <span className='text-primary-hover'>const</span> <span className='text-skill-data'>developer</span> ={' '}
                <span className='text-code-punctuation'>{'{'}</span>
              </div>
              <div className='pl-6'>
                <span className='text-subtle'>name:</span>{' '}
                <span className='text-code-string'>&apos;Artiom Tsimkin&apos;</span>,
              </div>
              <div className='pl-6'>
                <span className='text-subtle'>role:</span>{' '}
                <span className='text-code-string'>&apos;Software Engineer&apos;</span>,
              </div>
              <div className='pl-6'>
                <span className='text-subtle'>currentFocus:</span>{' '}
                <span className='text-code-string'>
                  &apos;Banking cross valuation adjustment and risk calculation&apos;
                </span>
                ,
              </div>
              <div className='pl-6'>
                <span className='text-subtle'>experience: </span>
                <span className='text-code-number'>{YEARS_EXPERIENCE}</span>,
              </div>
              <div className='pl-6'>
                <span className='text-subtle'>focus:</span>{' '}
                <span className='text-code-punctuation'>
                  {"['Backend Engineering', 'Distributed Systems', 'Cloud Infrastructure', 'Enterprise Applications']"}
                </span>
              </div>
              <div>
                <span className='text-code-punctuation'>{'}'}</span>;
              </div>
              <div className='animate-pulse pt-4'>
                <span className='text-primary-hover'>developer</span>
                {'.'}
                <span className='text-skill-data'>solveComplexProblems</span>();
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
