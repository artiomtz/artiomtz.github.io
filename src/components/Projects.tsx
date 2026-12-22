'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FolderKanban, Tag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Project {
  title: string;
  role: string;
  desc: string;
  fullDesc?: string[];
  tags: string[];
  links?: { label: string; url: string }[];
}

const PROJECTS: Project[] = [
  {
    title: 'Banking Trade Viewer',
    role: 'Full Stack Software Engineer',
    desc: 'A distributed platform built for capital markets teams to search, retrieve, and analyze large volumes of trading data in real time. The platform replaced a legacy synchronization process with an architecture optimized for performance, storage efficiency, and operational simplicity.',
    fullDesc: [
      'Designed and implemented an end-to-end platform using React, Flask, and Kubernetes.',
      'Built backend services responsible for aggregating and serving high-volume trading datasets.',
      'Eliminated inefficient data synchronization workflows between persistent storage volumes.',
      'Developed Kubernetes DaemonSet infrastructure to simplify deployment and data collection.',
      'Reduced storage consumption by 20% and memory utilization by 10%.',
      'Enabled near real-time access to trade reports and operational datasets.',
    ],
    tags: ['React', 'Bootstrap', 'Flask', 'Kubernetes'],
  },
  {
    title: 'Robot Hardware Testing Manager',
    role: 'Software Developer',
    desc: 'An extensible hardware validation platform built for autonomous robotics systems. The platform enabled technicians to execute, monitor, and manage diagnostic tests remotely while reducing production testing effort.',
    fullDesc: [
      'Developed a Python and ROS-based testing framework for validating robotic hardware.',
      'Built a plugin architecture allowing new tests to be added without modifying core components.',
      'Implemented command-line and user-interface tooling for technicians.',
      'Provided remote test execution and live status reporting.',
      'Reduced maintenance and production testing effort by several hours per robot platform.',
    ],
    tags: ['Python', 'Bash', 'Linux', 'ROS'],
  },
  {
    title: 'RF S-Parameters Testing Station',
    role: 'Embedded Software Engineer',
    desc: 'An embedded testing platform developed by transforming a network analyzer into a customizable RF measurement station powered by an ARM Cortex-M4 microcontroller.',
    fullDesc: [
      'Redesigned hardware architecture around an ARM Cortex-M4 platform.',
      'Developed firmware and command-line tooling in C.',
      'Integrated USB communication and flash memory management.',
      'Added support for configuring RF devices and SPI peripherals.',
      'Enabled engineers to perform complex RF measurements with improved precision at lower cost.',
    ],
    tags: ['C', 'ARM', 'RF', 'S-parameters'],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      openerRef.current?.focus();
    };
  }, [selectedProject]);

  const openProject = (project: Project, button: HTMLButtonElement) => {
    openerRef.current = button;
    setSelectedProject(project);
  };

  return (
    <section
      id='projects'
      aria-label='Featured Software Projects'
      className='bg-surface/30 py-20'>
      <div className='container mx-auto px-4 md:px-8'>
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='mb-12'>
          <div className='mb-4 flex items-center gap-4'>
            <FolderKanban
              className='size-7 shrink-0 text-primary'
              aria-hidden='true'
            />
            <h2 className='w-fit text-gradient-heading text-3xl font-bold md:text-4xl'>Featured Projects</h2>
          </div>
          <p className='max-w-2xl text-muted'>A selection of projects I&apos;ve worked on throughout my career.</p>
        </motion.div>

        {/* Project Cards */}
        <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className='group flex flex-col overflow-hidden rounded-xl border border-border/50 bg-surface-elevated/40 transition-all hover:border-primary/50'>
              <div className='flex h-48 items-center justify-center bg-linear-to-br from-surface-elevated to-surface p-8 transition-colors group-hover:to-project-accent/20'>
                <div className='text-center'>
                  <h3 className='mb-1 text-xl font-bold text-heading'>{project.title}</h3>
                  <span className='text-sm font-medium text-primary-hover'>{project.role}</span>
                </div>
              </div>

              <div className='flex grow flex-col p-6'>
                <p className='mb-6 text-sm leading-relaxed text-muted'>{project.desc}</p>
                <div className='mt-auto mb-6 flex flex-wrap gap-2'>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className='flex items-center gap-1 rounded border border-border bg-surface px-2 py-1 text-xs text-heading'>
                      <Tag
                        className='size-3'
                        aria-hidden='true'
                      />
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type='button'
                  onClick={(event) => openProject(project, event.currentTarget)}
                  className='mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-border/50 py-2 text-sm font-medium text-heading transition-all hover:bg-decorative hover:text-white'>
                  View Details{' '}
                  <ExternalLink
                    className='size-4'
                    aria-hidden='true'
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className='absolute inset-0 bg-black/60 backdrop-blur-sm'
                aria-hidden='true'
              />
              <motion.div
                role='dialog'
                aria-modal='true'
                aria-labelledby='project-modal-title'
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className='relative max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-2xl md:p-8'>
                {/* Modal Heading: Separate close button prevents title overlap on mobile */}
                <div className='mb-6 flex items-start justify-between gap-4'>
                  <div className='min-w-0'>
                    <h3
                      id='project-modal-title'
                      className='mb-2 text-2xl font-bold wrap-break-word text-main'>
                      {selectedProject.title}
                    </h3>
                    <p className='font-medium text-primary-hover'>{selectedProject.role}</p>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type='button'
                    onClick={() => setSelectedProject(null)}
                    aria-label='Close project details'
                    className='flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface-elevated transition-colors hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'>
                    <X
                      className='size-5 text-muted'
                      aria-hidden='true'
                    />
                  </button>
                </div>

                {/* Responsibilities */}
                <div className='mb-8 space-y-4'>
                  <h4 className='text-sm font-semibold tracking-wider text-subtle uppercase'>
                    Key Responsibilities &amp; Features
                  </h4>
                  <ul className='space-y-2'>
                    {selectedProject.fullDesc?.map((item) => (
                      <li
                        key={item}
                        className='flex items-start gap-3 text-heading'>
                        <span
                          className='mt-1.5 size-1.5 shrink-0 rounded-full bg-primary'
                          aria-hidden='true'
                        />
                        <span className='leading-relaxed'>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className='space-y-4'>
                  <h4 className='text-sm font-semibold tracking-wider text-subtle uppercase'>Technologies Used</h4>
                  <div className='flex flex-wrap gap-2'>
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className='rounded-md border border-border bg-surface-elevated px-3 py-1.5 text-sm text-heading'>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Related Links */}
                {selectedProject.links && selectedProject.links.length > 0 && (
                  <div className='mt-8 space-y-4 border-t border-surface-elevated pt-6'>
                    <h4 className='text-sm font-semibold tracking-wider text-subtle uppercase'>Links</h4>
                    <div className='flex flex-wrap gap-3'>
                      {selectedProject.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='flex items-center gap-2 rounded-lg border border-primary/20 bg-decorative/10 px-4 py-2 text-sm font-medium text-primary-hover transition-colors hover:border-primary/40 hover:bg-decorative/20 hover:text-primary-soft'>
                          {link.label}
                          <ExternalLink
                            className='size-4'
                            aria-hidden='true'
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
