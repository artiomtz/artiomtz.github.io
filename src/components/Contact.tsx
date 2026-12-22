'use client';

import { EMAIL, LINKEDIN } from '@/lib/constants';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import { FiLinkedin } from 'react-icons/fi';

const linkClassName = 'break-all text-muted transition-colors hover:text-primary-hover';
const cardClassName =
  'group flex flex-col items-center rounded-2xl border border-border/50 bg-surface-elevated/40 p-8 transition-colors hover:border-primary/50';

export default function Contact() {
  return (
    <section
      id='contact'
      aria-label='Contact Information'
      className='relative overflow-hidden bg-surface/50 py-20'>
      {/* Background Decoration */}
      <div
        aria-hidden='true'
        className='absolute top-0 left-1/2 -z-10 size-125 -translate-x-1/2 rounded-full bg-decorative/10 blur-[100px]'
      />

      <div className='container mx-auto px-4 text-center md:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='mx-auto mb-12 max-w-2xl'>
          <h2 className='mb-6 text-3xl font-bold md:text-4xl'>Get In Touch</h2>
          <p className='text-lg text-muted'>
            Interested in discussing software engineering opportunities, technical challenges, open-source projects, or
            simply connecting with fellow engineers. Feel free to reach out through email or LinkedIn.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className='mx-auto grid max-w-4xl gap-8 md:grid-cols-3'>
          <div className={cardClassName}>
            <div className='mb-4 rounded-full bg-primary/10 p-4 text-primary-hover transition-transform group-hover:scale-110'>
              <Mail
                className='size-8'
                aria-hidden='true'
              />
            </div>
            <h3 className='mb-2 text-lg font-semibold text-heading'>Email</h3>
            <a
              href={`mailto:${EMAIL}`}
              className={linkClassName}>
              {EMAIL}
            </a>
          </div>

          <div className={cardClassName}>
            <div className='mb-4 rounded-full bg-secondary/10 p-4 text-accent-soft transition-transform group-hover:scale-110'>
              <FiLinkedin
                className='size-8'
                aria-hidden='true'
              />
            </div>
            <h3 className='mb-2 text-lg font-semibold text-heading'>LinkedIn</h3>
            <a
              href={LINKEDIN}
              target='_blank'
              rel='noopener noreferrer'
              className={linkClassName}>
              in/artiom-tsimkin
            </a>
          </div>

          <div className={cardClassName}>
            <div className='mb-4 rounded-full bg-skill-data-strong/10 p-4 text-skill-data transition-transform group-hover:scale-110'>
              <MapPin
                className='size-8'
                aria-hidden='true'
              />
            </div>
            <h3 className='mb-2 text-lg font-semibold text-heading'>Location</h3>
            <a
              href='https://www.google.ca/maps/place/Toronto'
              target='_blank'
              rel='noopener noreferrer'
              className={linkClassName}>
              Toronto, Canada
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
