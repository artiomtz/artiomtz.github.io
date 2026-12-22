'use client';

import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';

const EDUCATION = [
  {
    degree: 'Bachelor of Applied Science in Computer Engineering',
    school: 'University of Waterloo',
    year: '2017 - 2022',
    details:
      'Studied software engineering, computer systems, networking, operating systems, algorithms, digital logic, and computer architecture.',
  },
  {
    degree: 'College Diploma in Computer Engineering',
    school: 'Kinneret College',
    year: '2011 - 2013',
    details: 'Focused on embedded systems, digital electronics, hardware design, and computer architecture.',
  },
];

export default function Education() {
  return (
    <section
      id='education'
      aria-label='Academic Background'
      className='bg-surface/30 py-20'>
      <div className='container mx-auto px-4 md:px-8'>
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='mb-12 text-center'>
          <h2 className='mb-4 flex items-center justify-center gap-4 text-3xl font-bold md:text-4xl'>
            <GraduationCap
              className='size-10 text-primary'
              aria-hidden='true'
            />
            Education
          </h2>
          <div className='mx-auto h-1 w-20 rounded-full bg-primary' />
        </motion.div>

        {/* Education Entries */}
        <div className='mx-auto max-w-4xl space-y-8'>
          {EDUCATION.map((education, index) => (
            <motion.div
              key={education.school}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className='flex flex-col items-start gap-6 rounded-xl border border-border/50 bg-surface-elevated/40 p-6 transition-colors md:flex-row md:items-center hover:border-primary/30'>
              <div className='shrink-0 rounded-lg bg-primary/10 p-4'>
                <Award
                  className='size-8 text-primary-hover'
                  aria-hidden='true'
                />
              </div>

              <div className='grow'>
                <h3 className='mb-1 text-xl font-bold text-main'>{education.degree}</h3>
                <p className='mb-2 font-medium text-primary-hover'>{education.school}</p>
                <p className='text-sm text-muted'>{education.details}</p>
              </div>

              <div className='flex shrink-0 items-center gap-2 rounded-full border border-surface-elevated bg-surface/50 px-4 py-2 text-subtle'>
                <Calendar
                  className='size-4'
                  aria-hidden='true'
                />
                <span>{education.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
