import { Code2 } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

import { GITHUB, LINKEDIN } from '@/lib/constants';

const SOCIAL_LINKS = [
  {
    label: 'GitHub Profile - artiomtz',
    href: GITHUB,
    text: 'GitHub',
    Icon: FiGithub,
  },
  {
    label: 'LinkedIn Profile - Artiom Tsimkin',
    href: LINKEDIN,
    text: 'LinkedIn',
    Icon: FiLinkedin,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-label='Site footer'
      className='border-t border-surface-elevated bg-bg py-10'>
      <div className='container mx-auto px-4 md:px-8'>
        <div className='flex flex-col items-center gap-6 md:grid md:grid-cols-3'>
          {/* Brand */}
          <div className='flex items-center gap-2 md:justify-self-start'>
            <Code2
              className='size-5 text-primary'
              aria-hidden='true'
            />
            <span className='font-bold text-heading'>
              artiomtz<span className='text-primary'>.</span>
            </span>
          </div>

          {/* Social Links */}
          <nav
            aria-label='Social media links'
            className='md:justify-self-center'>
            <ul className='flex items-center gap-6'>
              {SOCIAL_LINKS.map(({ label, href, text, Icon }) => (
                <li key={text}>
                  <a
                    href={href}
                    target='_blank'
                    rel='noopener noreferrer me'
                    aria-label={label}
                    className='flex items-center gap-1.5 text-sm text-subtle transition-colors hover:text-primary-hover'>
                    <Icon
                      className='size-4'
                      aria-hidden='true'
                    />
                    <span>{text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright */}
          <p className='text-center text-sm text-subtle md:justify-self-end md:text-right'>
            &copy; {currentYear} <span className='font-medium'>Artiom Tsimkin</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
