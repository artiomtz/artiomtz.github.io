'use client';

import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

import { GITHUB } from '@/lib/constants';

const PROJECTS = [
  {
    name: 'pass-plz',
    repo: 'artiomtz/pass-plz',
    url: `${GITHUB}/pass-plz`,
    tags: ['Spring', 'React', 'Tailwind CSS', 'PostgreSQL'],
    desc: 'A personal password manager built with Spring Boot, React, and PostgreSQL to explore authentication, security, and full-stack application development.',
    defaultStars: '5',
  },
  {
    name: 'pickle-bot',
    repo: 'artiomtz/pickle-bot',
    url: `${GITHUB}/pickle-bot`,
    tags: ['FastAPI', 'Python', 'SQLite', 'LLM'],
    desc: 'An AI chatbot with memory, web search, and spontaneous posting. Built with FastAPI and a Discord frontend.',
    defaultStars: '3',
  },
  {
    name: 'feed-me',
    repo: 'artiomtz/feed-me',
    url: `${GITHUB}/feed-me`,
    tags: ['React', 'Django', 'Redis', 'GraphQL'],
    desc: 'A recipe discovery application that suggests meals based on available ingredients, built with React, Django, GraphQL, and Redis.',
    defaultStars: '2',
  },
];

const revealInitial = { opacity: 0, y: 20 };
const revealVisible = { opacity: 1, y: 0 };

type GitHubRepoStats = {
  stargazers_count?: number;
};

export default function OpenSource() {
  const [stars, setStars] = useState<Record<string, string>>(() =>
    Object.fromEntries(PROJECTS.map((project) => [project.repo, project.defaultStars]))
  );

  useEffect(() => {
    const controller = new AbortController();

    const fetchStars = async (repo: string) => {
      try {
        const response = await fetch(`https://api.github.com/repos/${repo}`, {
          signal: controller.signal,
        });

        if (!response.ok) return;

        const data: GitHubRepoStats = await response.json();
        if (typeof data.stargazers_count === 'number' && Number.isFinite(data.stargazers_count)) {
          setStars((current) => ({ ...current, [repo]: String(data.stargazers_count) }));
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.warn(`Could not fetch GitHub stars for ${repo}:`, error);
        }
      }
    };

    PROJECTS.forEach((project) => {
      void fetchStars(project.repo);
    });

    return () => controller.abort();
  }, []);

  return (
    <section
      id='opensource'
      aria-label='Personal Projects'
      className='relative overflow-hidden py-20'>
      {/* Background Decoration */}
      <div
        className='absolute top-1/2 left-0 -z-10 size-96 rounded-full bg-decorative/10 blur-[100px]'
        aria-hidden='true'
      />

      <div className='container mx-auto px-4 md:px-8'>
        {/* Section Heading */}
        <motion.div
          initial={revealInitial}
          whileInView={revealVisible}
          viewport={{ once: true }}
          className='mb-12'>
          <div className='mb-4 flex items-center gap-4'>
            <FolderGit2
              className='size-7 text-primary'
              aria-hidden='true'
            />
            <h2 className='w-fit text-gradient-heading text-3xl font-bold md:text-4xl'>Personal Projects</h2>
          </div>
          <p className='max-w-2xl text-lg text-muted'>
            Small personal projects built for learning, experimentation, and exploring.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className='grid gap-6 md:grid-cols-3'>
          {PROJECTS.map((project, index) => (
            <motion.a
              key={project.repo}
              href={project.url}
              target='_blank'
              rel='noopener noreferrer'
              initial={revealInitial}
              whileInView={revealVisible}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className='group relative overflow-hidden rounded-xl border border-border/50 bg-surface/50 p-6 transition-all hover:border-primary/50 hover:bg-surface-elevated/50'>
              <div
                className='absolute inset-0 bg-linear-to-br from-decorative/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100'
                aria-hidden='true'
              />

              <div className='relative z-10 flex h-full flex-col'>
                <div className='mb-4 flex items-start justify-between'>
                  <div className='rounded-lg bg-primary/10 p-3 text-primary-hover transition-colors group-hover:text-primary-soft'>
                    <FolderGit2
                      className='size-6'
                      aria-hidden='true'
                    />
                  </div>
                  <ExternalLink
                    className='size-5 text-subtle transition-colors group-hover:text-primary-hover'
                    aria-hidden='true'
                  />
                </div>

                <h3 className='mb-2 text-xl font-bold text-heading transition-colors group-hover:text-main'>
                  {project.name}
                </h3>
                <p className='mb-6 grow text-sm leading-relaxed text-muted'>{project.desc}</p>

                <div className='mb-4 flex flex-wrap gap-2'>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className='rounded border border-border/50 bg-surface-elevated px-2 py-1 text-xs text-heading'>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className='flex items-center gap-4 border-t border-surface-elevated pt-4 text-xs font-medium text-subtle'>
                  <span className='flex items-center gap-1 transition-colors group-hover:text-code-warning/80'>
                    <Star
                      className='size-3'
                      aria-hidden='true'
                    />
                    {stars[project.repo] ?? project.defaultStars}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
