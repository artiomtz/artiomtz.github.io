// Centralized JSON-LD Structured Data - schema.org specifications
import { BASE_URL, EMAIL, GITHUB, LINKEDIN, YEARS_EXPERIENCE } from '@/lib/constants';

// ── Person Schema ──────────────────────────────────────────────────────────
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${BASE_URL}/#person`,
  name: 'Artiom Tsimkin',
  givenName: 'Artiom',
  familyName: 'Tsimkin',
  email: `mailto:${EMAIL}`,
  jobTitle: 'Software Engineer, Distributed Systems and Enterprise Applications',
  knowsLanguage: ['English', 'Russian'],
  url: BASE_URL,
  image: `${BASE_URL}/portfolio_hero_section.png`,
  sameAs: [GITHUB, LINKEDIN],
  description:
    'Software Engineer with experience building enterprise applications, distributed systems, cloud platforms, and backend services.',
  nationality: {
    '@type': 'Country',
    name: 'Canada',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'Scotiabank',
  },
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'University of Waterloo',
  },
  homeLocation: {
    '@type': 'Place',
    name: 'Toronto, Ontario, Canada',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Toronto',
    addressRegion: 'ON',
    addressCountry: 'CA',
  },
  subjectOf: {
    '@type': 'CreativeWork',
    name: 'Resume',
    url: `${BASE_URL}/Artiom_Tsimkin_Resume.pdf`,
  },
  knowsAbout: [
    'React',
    'TypeScript',
    'JavaScript',
    'Spring',
    'Java',
    'Python',
    'SQL',
    'Redis',
    'MongoDB',
    'PostgreSQL',
    'REST APIs',
    'GraphQL',
    'Git',
    'Linux',
    'Docker',
    'Kubernetes',
    'Jenkins',
    'RabbitMQ',
    'Apache Kafka',
    'AWS',
    'Azure',
    'Full Stack Development',
    'Software Engineering',
    'Distributed Systems',
    'Cloud Computing',
    'Backend Development',
    'Microservices',
    'System Integration',
    'Capital Markets',
    'Software Architecture',
  ],
};

// ── Profile Schema ─────────────────────────────────────────────────────────
export const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${BASE_URL}/#profile`,
  url: BASE_URL,
  name: 'Artiom Tsimkin',
  description: `Software Engineer with ${YEARS_EXPERIENCE} years of experience building enterprise applications and distributed systems across banking, cybersecurity, robotics, and embedded engineering.`,
  mainEntity: {
    '@id': `${BASE_URL}/#person`,
  },
};

// ── Organization Schema ────────────────────────────────────────────────────
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'Artiom Tsimkin Portfolio',
  url: BASE_URL,
  sameAs: [GITHUB, LINKEDIN],
};

// ── WebSite Schema ─────────────────────────────────────────────────────────
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  name: 'Artiom Tsimkin - Software Engineer Portfolio',
  url: BASE_URL,
  inLanguage: 'en-US',
  author: {
    '@id': `${BASE_URL}/#person`,
  },
  publisher: {
    '@id': `${BASE_URL}/#person`,
  },
  copyrightHolder: {
    '@id': `${BASE_URL}/#person`,
  },
  description: `Software Engineer with ${YEARS_EXPERIENCE} years of experience building enterprise applications and distributed systems across banking, cybersecurity, robotics, and embedded engineering.`,
};

// ── Projects - ItemList of CreativeWork ────────────────────────────────────
export const projectsSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${BASE_URL}/#projects`,
  name: "Artiom Tsimkin's Software Projects",
  description: 'Github projects by Artiom Tsimkin.',
  numberOfItems: 4,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'CreativeWork',
        name: 'Pass Plz',
        creator: { '@id': `${BASE_URL}/#person` },
        url: 'https://pass-plz.onrender.com/',
        codeRepository: `${GITHUB}/pass-plz`,
        license: 'https://opensource.org/licenses/MIT',
        programmingLanguage: ['TypeScript', 'Java'],
        description:
          'A personal password manager built with Spring Boot, React, and PostgreSQL to explore authentication, security, and full-stack application development.',
        keywords: ['React', 'Java', 'passwords', 'security'],
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'CreativeWork',
        name: 'Pickle Bot',
        creator: { '@id': `${BASE_URL}/#person` },
        url: `${BASE_URL}/#projects`,
        codeRepository: `${GITHUB}/pickle-bot`,
        license: 'https://opensource.org/licenses/MIT',
        programmingLanguage: ['Python'],
        description:
          'An AI chatbot with memory, web search, and spontaneous posting. Built with FastAPI and a Discord frontend.',
        keywords: ['Python', 'FastAPI', 'Chat Bot', 'LLM'],
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'CreativeWork',
        name: 'Feed Me',
        creator: { '@id': `${BASE_URL}/#person` },
        url: 'https://feed-me.onrender.com',
        codeRepository: `${GITHUB}/feed-me`,
        license: 'https://opensource.org/licenses/MIT',
        programmingLanguage: ['Python', 'JavaScript'],
        description:
          'A recipe discovery application that suggests meals based on available ingredients, built with React, Django, GraphQL, and Redis.',
        keywords: ['JavaScript', 'Django', 'food'],
      },
    },
  ],
};
