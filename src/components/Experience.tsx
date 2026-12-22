'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { BriefcaseBusiness, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const JOBS = [
  {
    role: 'Software Engineer',
    company: 'Scotiabank',
    period: 'Jan 2024 - Present',
    tech: [
      'Spring',
      'Flask',
      'Node.js',
      'Redis',
      'PostgreSQL',
      'Elasticsearch',
      'MinIO',
      'Apache Kafka',
      'RabbitMQ',
      'Ansible',
      'Terraform',
    ],
    summary:
      'Worked within capital markets technology, developing systems that support regulatory compliance, trade processing, market data access, and operational workflows for trading and risk teams.',
    points: [
      'Designed and deployed a distributed, end-to-end platform for accessing high-volume trading data using React and Flask in a Kubernetes environment, achieving a 20% reduction in disk usage and 10% lower memory consumption through optimized data handling.',
      'Resolved Redis capacity constraints by implementing Apache Avro serialization and gzip compression for data streamed via Apache Kafka, reducing overall storage utilization by 20%.',
      'Implemented counterparty compliance and trade verification services using Java and Spring Boot, backed by PostgreSQL and RabbitMQ messaging, ensuring adherence to internal controls and regulatory requirements.',
      'Automated regulatory reporting pipelines using Python, Bash, and Jupyter Notebooks, orchestrated with Apache Airflow and integrated with MinIO for scheduled data processing to meet Canadian regulatory compliance standards.',
      'Deployed, configured, and maintained third-party trading software on Red Hat Enterprise Linux, leveraging Docker, Liquibase, and Jenkins to streamline system integration, deployments, and lifecycle management.',
      'Extended the Associated Person regulatory report to support Canadian jurisdictional requirements, analyzing Elasticsearch data with Pandas to ensure compliance with Canadian Securities Administrators regulations.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Qohash',
    period: 'Jul 2022 - Sep 2023',
    tech: ['Spring', 'Redis', 'MongoDB', 'PostgreSQL', 'Neo4j', 'Grafana', 'Apache Kafka', 'Kubernetes'],
    summary:
      'Built cybersecurity products focused on data protection, event processing, and large-scale monitoring systems that helped organizations identify and secure sensitive information.',
    points: [
      'Worked on replacing AWS Kinesis with Apache Kafka, resulting in a 20% improvement in startup and operational performance, improved maintainability and testability, and reduced annual infrastructure costs.',
      'Implemented a real-time record interceptor in Kotlin to support multi-tenancy and added Grafana-based monitoring and metrics, improving system visibility and performance.',
      'Migrated applications to Spring Boot 3, enhancing functionality while preserving backward compatibility.',
      'Improved unit, integration, and end-to-end test coverage using Kotest and Karate, strengthening system reliability and release confidence.',
    ],
  },
  {
    role: 'Web Developer',
    company: 'Entripy Custom Clothing • Co-op',
    period: 'Sep 2021 - Dec 2021',
    tech: ['Angular', '.NET', 'PostgreSQL', 'SpecFlow', 'Selenium'],
    summary:
      'Developed e-commerce and business management software that supported online ordering, customization, and operational workflows for large-scale apparel production and fulfillment.',
    points: [
      'Developed full-stack features for a web application using TypeScript, Angular, and RESTful APIs, delivering responsive UI components and integrating third-party libraries to enhance functionality.',
      'Improved test coverage by authoring C# unit tests and end-to-end tests with SpecFlow and Selenium, reducing reported production bugs by 15%.',
    ],
  },
  {
    role: 'Application Developer',
    company: 'QBuild Software • Co-op',
    period: 'Sep 2020 - Dec 2020',
    tech: ['JavaScript', 'JQuery', 'Kendo UI', '.NET', 'MSSQL'],
    summary:
      'Contributed to an enterprise construction management platform used by contractors and project teams to manage operations, workflows, and business processes.',
    points: [
      'Delivered front-end features using Kendo UI for jQuery while addressing technical debt in a legacy enterprise application, significantly improving performance and user experience.',
      'Resolved critical defects and implemented new features by developing robust backend services using C# and SQL.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Clearpath • Co-op',
    period: 'Jan 2020 - Apr 2020',
    tech: ['Python', 'Bash', 'Git', 'Linux', 'ROS'],
    summary:
      'Developed testing and automation tools for autonomous robotic platforms, improving validation, maintenance, and production workflows for robotics engineering teams.',
    points: [
      'Designed and developed a testing manager using Python and ROS for self-driving robots, reducing production testing and field maintenance efforts by several hours.',
      'Implemented a plugin manager framework to streamline adding new tests, improving system scalability and maintainability.',
    ],
  },
  {
    role: 'Embedded Software Engineer',
    company: 'Redline Communications • Co-op',
    period: 'May 2019 - Aug 2019',
    tech: ['C', 'Git', 'ARM', 'RF', 'S-parameters'],
    summary:
      'Designed embedded software and testing solutions for wireless communication systems, enabling accurate RF validation and hardware integration.',
    points: [
      'Upgraded the S-parameter test set of a network analyzer to an ARM Cortex-M4 processor, enabling customizable functionality and high-precision measurements at reduced cost.',
      'Added USB interfacing to the ARM platform and developed a C-based CLI to control RF components, configure SPI devices, manage converter thresholds, and write to flash memory, simplifying complex test execution for engineers.',
    ],
  },
  {
    role: 'System Support Engineer',
    company: 'Ministry of the Attorney General • Co-op',
    period: 'Sep 2018 - Dec 2018',
    tech: ['Bash', 'PowerShell', '.NET', 'Linux'],
    summary:
      'Supported government infrastructure and operational systems through automation, scripting, and reliability improvements for critical business services.',
    points: [
      'Developed PowerShell automation scripts for system procedures and backups, accelerating operational workflows by up to 200%.',
      'Created a Bash-based automated backup tool, reducing reliance on manual backups and improving operational reliability.',
    ],
  },
  {
    role: 'Quality Assurance Engineer',
    company: 'Ministry of Education • Co-op',
    period: 'Jan 2018 - Apr 2018',
    tech: ['Bash', 'SQL', 'Git', 'Linux'],
    summary:
      'Performed quality assurance and deployment validation for large-scale government applications, helping ensure system stability and reliability across releases.',
    points: [
      'Managed and executed SQL-based test scripts in an Oracle database to ensure reliable and smooth daily deployments.',
      'Performed end-to-end application testing across frontend, backend, and database layers using UFT and PL/SQL.',
    ],
  },
  {
    role: 'Research and Development Engineer',
    company: 'Air Force • Military Service',
    period: 'Jul 2013 - Jun 2016',
    tech: ['FPGA', 'VHDL', 'OrCAD', 'Embedded Software', 'Board design', 'Digital circuits', 'Hardware testing'],
    summary:
      'Contributed to military research and development projects focused on communication systems, FPGA design, embedded electronics, and hardware validation for mission-critical environments.',
    points: [
      'Developed VHDL code in ISE for Xilinx Virtex FPGAs and verified functionality using test benches, building expertise in board design and simulation.',
      'Collaborated with senior engineers to design circuits in OrCAD, constructed wire-wrap prototypes, and tested them on mockup systems, ensuring reliable operation in high-stakes military environments.',
      'Contributed to hardware and software projects, communicating effectively with experts in various domains, to enable secure and seamless communication between air, land, and satellite assets.',
      'Utilized electronic tools such as multimeters, oscilloscopes, signal generators, and logic analyzers to test and repair circuits.',
    ],
  },
] as const;

export default function Experience() {
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  const toggleExpand = (jobId: string) => {
    setExpandedJob((current) => (current === jobId ? null : jobId));
  };

  return (
    <section
      id='experience'
      aria-label='Professional Experience'
      className='relative py-20'>
      <div className='container mx-auto px-4 md:px-8'>
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='mb-12'>
          <div className='mb-4 flex items-center gap-4'>
            <BriefcaseBusiness
              className='size-7 text-primary'
              aria-hidden='true'
            />
            <h2 className='w-fit text-gradient-heading text-3xl font-bold md:text-4xl'>Professional Experience</h2>
          </div>

          <div className='h-1 w-20 rounded-full bg-primary' />
        </motion.div>

        {/* Experience Timeline */}
        <div className='relative ml-4 space-y-8 border-l-2 border-surface-elevated md:ml-10'>
          {JOBS.map((job, index) => {
            const jobId = `${job.company}-${job.period}`;
            const isExpanded = expandedJob === jobId;
            const detailsId = `job-details-${index}`;

            return (
              <motion.div
                key={jobId}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className='relative pl-8 md:pl-12'>
                {/* Timeline Dot */}
                <div className='absolute -left-2.25 top-0 z-10 size-4 rounded-full border-2 border-primary bg-surface' />

                <div className='rounded-xl border border-border/50 bg-surface-elevated/20 p-6 transition-colors hover:bg-surface-elevated/40'>
                  <div className='mb-2 flex flex-col gap-4 md:flex-row md:items-start md:justify-between'>
                    <div>
                      <h3 className='text-xl font-bold text-main'>{job.role}</h3>
                      <p className='text-lg font-medium text-primary-hover'>{job.company}</p>
                    </div>
                    <div className='flex items-center gap-2 whitespace-nowrap rounded-full bg-surface/50 px-3 py-1.5 text-sm text-subtle'>
                      <Calendar
                        className='size-4'
                        aria-hidden='true'
                      />
                      {job.period}
                    </div>
                  </div>

                  <p className='mb-4 text-sm font-medium text-muted'>{job.summary}</p>

                  <div className='mb-4 flex flex-wrap gap-2'>
                    {job.tech.map((technology) => (
                      <span
                        key={technology}
                        className='rounded-full border border-border bg-surface/30 px-2 py-1 text-xs text-muted'>
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Responsibilities Toggle */}
                  <button
                    type='button'
                    aria-expanded={isExpanded}
                    aria-controls={isExpanded ? detailsId : undefined}
                    onClick={() => toggleExpand(jobId)}
                    className='mt-2 flex cursor-pointer items-center gap-2 rounded-sm text-sm font-medium text-muted transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'>
                    {isExpanded ? 'Hide Responsibilities' : 'View Responsibilities'}
                    {isExpanded ? (
                      <ChevronUp
                        className='size-4'
                        aria-hidden='true'
                      />
                    ) : (
                      <ChevronDown
                        className='size-4'
                        aria-hidden='true'
                      />
                    )}
                  </button>

                  {/* Responsibilities List */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={detailsId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className='overflow-hidden'>
                        <ul className='mt-4 space-y-3 border-t border-border/50 pt-4'>
                          {job.points.map((point) => (
                            <li
                              key={point}
                              className='flex items-start gap-3 text-sm leading-relaxed text-heading'>
                              <span
                                className='mt-1.5 size-1.5 shrink-0 rounded-full bg-primary'
                                aria-hidden='true'
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
