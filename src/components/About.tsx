'use client';

import { YEARS_EXPERIENCE } from '@/lib/constants';
import { motion } from 'framer-motion';
import { Cpu, Database, Globe, Server } from 'lucide-react';

const skills = [
  {
    category: 'Frontend Development',
    icon: Globe,
    iconColor: 'text-primary-hover',
    items: ['React', 'Bootstrap', 'Tailwind', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'Backend & APIs',
    icon: Server,
    iconColor: 'text-accent-soft',
    items: ['Spring', '.NET', 'Flask', 'Node.js', 'Python', 'Java', 'REST API', 'GraphQL'],
  },
  {
    category: 'Data & Cloud',
    icon: Database,
    iconColor: 'text-skill-cloud',
    items: ['MongoDB', 'Redis', 'PostgreSQL', 'Elasticsearch', 'MinIO', 'AWS', 'Azure'],
  },
  {
    category: 'DevOps & Tooling',
    icon: Cpu,
    iconColor: 'text-skill-devops',
    items: ['Kubernetes', 'Jenkins', 'Kafka', 'RabbitMQ', 'Ansible', 'Terraform'],
  },
];

const revealInitial = { opacity: 0, y: 20 };
const revealVisible = { opacity: 1, y: 0 };

export default function About() {
  return (
    <section
      id='about'
      aria-label='About Artiom Tsimkin'
      className='relative bg-surface/30 py-20'>
      <div className='container mx-auto px-4 md:px-8'>
        <motion.div
          initial={revealInitial}
          whileInView={revealVisible}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='mx-auto mb-16 max-w-4xl text-center'>
          <h2 className='mb-6 text-3xl font-bold md:text-4xl'>About Me</h2>
          <p className='text-lg leading-relaxed text-muted'>
            I&apos;m a Software Engineer with {YEARS_EXPERIENCE} years of experience building enterprise applications,
            backend services, and distributed systems across{' '}
            <span className='font-semibold text-primary-hover'>
              banking, cybersecurity, robotics, and embedded engineering
            </span>
            . Starting in hardware and embedded systems, I transitioned into software development and have since worked
            on{' '}
            <span className='font-semibold text-accent-soft'>
              full-stack applications, cloud platforms, regulatory systems, and automation tools
            </span>
            . I enjoy solving complex technical challenges involving scalability, data processing, system integration,
            and platform architecture, with a focus on building reliable software that delivers real business value.
          </p>
        </motion.div>

        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4'>
          {skills.map(({ category, icon: Icon, iconColor, items }, index) => (
            <motion.div
              key={category}
              initial={revealInitial}
              whileInView={revealVisible}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className='group rounded-xl border border-border/50 bg-surface-elevated/40 p-6 transition-colors hover:border-primary/50'>
              <div className='mb-4 flex size-12 items-center justify-center rounded-lg bg-surface/50 transition-transform group-hover:scale-110'>
                <Icon
                  className={`size-6 ${iconColor}`}
                  aria-hidden='true'
                />
              </div>
              <h3 className='mb-4 text-xl font-semibold text-heading'>{category}</h3>
              <div className='flex flex-wrap gap-2'>
                {items.map((item) => (
                  <span
                    key={item}
                    className='rounded bg-border/50 px-2 py-1 text-sm text-chip transition-colors hover:text-white'>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
