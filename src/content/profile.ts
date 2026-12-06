import { EXTERNAL_URLS } from './site';
import type { ProfileChapterContent } from './types';

export const profileChapter: ProfileChapterContent = {
  id: 'profile',
  eyebrow: 'Chapter 01 · Executive Profile',
  name: 'Thomas Lamirault',
  headline:
    'Associate Director at Ubisoft · Internal Developer Platforms & Distributed Architecture',
  bio: 'Associate Director at Ubisoft and engineering leader with 8+ years of experience building and coaching diverse teams of engineers, solution architects, and engineering managers. Specialized in internal developer platforms, distributed backend services, and real-time Big Data architecture.',
  linkedinCta: {
    label: 'Connect on LinkedIn',
    href: EXTERNAL_URLS.linkedin,
    ariaLabel: 'Visit Thomas Lamirault on LinkedIn (opens in a new tab)',
  },
  exploreCta: {
    label: 'Explore Chapters',
    href: '#sofa',
  },
  expertiseHeading: 'Core Expertise',
  expertiseCountLabel: '04 Pillars',
  expertisePillars: [
    {
      id: 'idp-cloud',
      title: 'Internal Developer Platforms & Cloud',
      description:
        'Kubernetes-managed services, API Gateways, managed databases, AWS, Helm, and developer experience at scale.',
    },
    {
      id: 'engineering-leadership',
      title: 'Engineering Leadership',
      description:
        'Leading and coaching managers, architects, and 40+ engineers across local and distributed teams.',
    },
    {
      id: 'big-data-architecture',
      title: 'Real-Time Big Data & Architecture',
      description:
        'Designing distributed backend and streaming systems (Kafka, Flink, Hadoop/Cloudera, Elasticsearch).',
    },
    {
      id: 'polyglot-engineering',
      title: 'Polyglot Engineering',
      description: 'Hands-on background across Java, Go, C/C++, C#, and Python.',
    },
  ],
  milestonesHeading: 'Career Milestones',
  milestonesSpanLabel: '2007 — Present',
  careerMilestones: [
    {
      id: 'ubisoft-associate-director',
      organization: 'Ubisoft',
      title: 'Associate Director',
      period: 'Apr 2023 – Present',
      location: 'Paris',
      summary:
        "Owns part of Ubisoft's internal developer platform; leads Kubernetes-managed services for game server and web infrastructure; coaches IT Managers; drives API Gateway, Managed Database, and Developer Experience transformations.",
    },
    {
      id: 'ubisoft-it-manager',
      organization: 'Ubisoft',
      title: 'IT Manager',
      period: 'Oct 2021 – Jun 2023',
      location: 'Paris',
      summary:
        'Led 40+ engineers across 5 locations (Developer Platform & Tools, DevOps/TechOps, MSSQL, Oracle); directed shared enterprise platforms and an AWS/Kubernetes/Helm/React cloud modernization program.',
    },
    {
      id: 'ubisoft-architect-team-lead',
      organization: 'Ubisoft',
      title: 'Architect Team Lead',
      period: 'Jan 2021 – Sep 2021',
      location: 'Paris',
      summary:
        'Built the enterprise architecture team and shaped modernization strategy across frontend, backend, infrastructure, and data.',
    },
    {
      id: 'blablacar-em-architect',
      organization: 'BlaBlaCar',
      title: 'Engineering Manager & Data Software Architect',
      period: 'May 2017 – Jan 2021',
      location: 'Paris',
      summary:
        'Led the Edges Platform team driving API-centric SOA tooling and developer experience; architected the big data cluster, lineage, and analytics tooling for BI/Intel teams.',
    },
    {
      id: 'bouygues-big-data-architect',
      organization: 'Bouygues Telecom',
      title: 'Software Architect Big Data',
      period: 'May 2016 – May 2017',
      location: 'Paris',
      summary:
        'Designed and deployed high-volume real-time Java/Apache Flink applications on Cloudera/Hadoop, Kafka, Elasticsearch, and HBase.',
    },
    {
      id: 'ericsson-solution-architect',
      organization: 'Ericsson',
      title: 'Solution Architect & Software Engineer',
      period: 'Feb 2012 – May 2016',
      location: 'Massy',
      summary:
        'Real-time telecom Big Data architecture (Flink/Kafka/Hadoop), HLD/LLD consulting, billing system migrations, and CI tooling.',
    },
    {
      id: 'logica-software-engineer',
      organization: 'Logica',
      title: 'Software Engineer & Analyst',
      period: 'Jun 2007 – Feb 2012',
      summary: 'Telecom billing systems (Oracle BRM, C/C++) and J2EE enterprise applications.',
    },
  ],
  educationHeading: 'Education',
  education: [
    {
      id: 'cnam',
      institution: 'CNAM (Conservatoire National des Arts et Métiers)',
      degree: 'Engineering Degree in Computer Science (AISL)',
      period: '2016',
    },
    {
      id: 'iut-belfort',
      institution: 'IUT Belfort-Montbéliard',
      degree: 'Licence Pro SIL',
      period: '2006–2007',
    },
  ],
};
