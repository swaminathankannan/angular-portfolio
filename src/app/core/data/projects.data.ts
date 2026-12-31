import { ProjectCaseStudy } from '../models/content.models';

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'tracelens-ai',
    category: 'AI debugging assistant',
    motif: 'ai-debug',
    name: 'TraceLens AI',
    shortName: 'TraceLens AI',
    tagline: 'Turns GitHub/GitLab repos and bug screenshots into root-cause reports and before/after fix diffs',
    stack: ['Angular 22', 'Python FastAPI', 'SQLite', 'Gemini Vision LLM', 'OCR'],
    featured: true,
    overview:
      'AI debugging assistant that turns GitHub/GitLab repos and bug screenshots into root-cause reports and before/after fix diffs.',
    problem:
      'Debugging across a repository and a bug screenshot is slow when file and line claims are not checked against the actual source.',
    contribution: [
      'Built TraceLens AI as an AI debugging assistant using Angular 22, Python FastAPI, SQLite, Gemini Vision LLM, and OCR.',
      'Turns GitHub/GitLab repos and bug screenshots into root-cause reports and before/after fix diffs.',
      'Validates every file/line citation against the repo.',
      'Built with Cursor AI agents.',
    ],
    approach: [
      'Angular 22 frontend with a Python FastAPI backend and SQLite.',
      'Gemini Vision LLM and OCR for screenshot-aware debugging.',
      'Citation checks against the repository before a report is accepted.',
    ],
    challenges: [
      'Keeping every file/line citation aligned with the repository under review.',
      'Connecting repo context and bug screenshots into a single root-cause report with before/after fix diffs.',
    ],
    outcomes: [
      '141 backend tests passing.',
      'Live at tracelens-sigma.vercel.app.',
    ],
    links: [
      {
        label: 'Live site',
        url: 'https://tracelens-sigma.vercel.app',
      },
    ],
  },
  {
    slug: 'angular-portfolio',
    category: 'Personal site',
    motif: 'portfolio',
    name: 'Angular Portfolio',
    shortName: 'Portfolio',
    tagline: 'Responsive site built with Angular, TypeScript, and SCSS',
    stack: ['Angular 20', 'TypeScript', 'SCSS'],
    featured: true,
    overview:
      'Responsive Angular portfolio presenting experience, skills, education, and selected projects.',
    problem:
      'Recruiters and hiring managers need a clear, fast view of Angular and full-stack work without extra noise.',
    contribution: [
      'Designed and shipped this responsive Angular portfolio with TypeScript and SCSS.',
      'Published the source at github.com/swaminathankannan/angular-portfolio.',
    ],
    approach: [
      'Angular standalone components, semantic HTML, and a small SCSS design system.',
      'Static hosting with client-side routing for project pages.',
    ],
    challenges: [
      'Keeping the site fast and readable on desktop and mobile while presenting resume-accurate content.',
    ],
    outcomes: [
      'Live portfolio at angular-portfolio-self-rho.vercel.app.',
    ],
    links: [
      {
        label: 'Live site',
        url: 'https://angular-portfolio-self-rho.vercel.app/',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/swaminathankannan/angular-portfolio',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return projects.filter((p) => p.featured);
}
