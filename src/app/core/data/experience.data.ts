import { EducationEntry, ExperienceEntry } from '../models/content.models';

export const experienceEntries: ExperienceEntry[] = [
  {
    company: 'Niiv Software Pvt. Ltd.',
    role: 'Frontend Software Engineer',
    period: 'Jul 2022 – Present',
    summary:
      'Enterprise Angular delivery across certification, batch, plant, company, and document workflows, plus Keycloak SSO, large-data grids, and AI-assisted engineering.',
    highlights: [
      'Built and maintained reusable Angular 19/20 components across 5 core enterprise modules (certification, batch, plant, company, document workflows) on the C.R.P./NEST platform using TypeScript, RxJS, and SCSS in an Agile/Scrum team.',
      'Engineered DevExtreme DataGrid screens backed by CustomStore/DataSource server-side pagination (10 records/page) to handle 10K–50K+ enterprise records smoothly with live search, sorting, filtering, and export.',
      'Delivered i18n (ngx-translate), role-based access control (RBAC) UI, Reactive Forms with multi-step validation, and dashboards; owned production support, troubleshooting, and root-cause analysis across releases.',
      'Led the migration of Plastic Finder (P.F.) from Angular 17 to Angular 20, modernizing routing guards, marketplace/admin UI modules, and search filters while resolving nested search expression and catalog UX defects.',
      'Integrated Angular frontends with enterprise backend REST APIs and microservices, validating contracts in Postman and verifying PostgreSQL/SQL data integrity prior to release.',
      'Delivered Keycloak OIDC SSO (Authorization Code + PKCE) and OAuth 2.0 Token Exchange for Angular + FastAPI dashboards (Data Exchange CRP, Erion DWP stage/prod) with AI-assisted development (Cursor agents): single login from the Nest platform and API calls with each user\'s permissions, preserving RBAC.',
      'Implemented shared cross-app logout (RP-initiated, back-channel, front-channel) with an exact trusted-issuer check in the Angular console, removed legacy basic-auth and password login, and configured multi-realm Keycloak with Docker Compose/Traefik deployment.',
      'Architected AI-SONAR automated code-remediation pipelines (Python, Bash, Cursor SDK, GitLab CI/CD, Docker) across 21 repositories, automating scheduled weekly SonarQube analysis, AI-generated code fixes, post-fix build validation, and GitLab merge requests.',
      'Built the AI-GUARD QA Reports Portal (Angular UI + FastAPI & GitLab API backend integration) and automated daily/weekly SonarQube reports in Python and ReportLab, publishing structured PDF/JSON evidence to GitLab Wiki.',
    ],
  },
];

export const educationEntries: EducationEntry[] = [
  {
    degree: 'M.Sc. Computer Science (Correspondence)',
    institution: 'Pioneer College of Arts & Science, Coimbatore',
    detail: 'GPA 7.50/10 · 2023 – 2025',
  },
  {
    degree: 'B.Sc. Computer Science',
    institution: 'N.C.T College (Autonomous), Trichy',
    detail: 'GPA 7.20/10 · 2019 – 2022',
  },
];

export const professionalSummary = `Software Engineer with 4+ years of experience building enterprise web applications with Angular (17–20), TypeScript, RxJS, HTML5, CSS3/SASS, and RESTful APIs in Agile/Scrum teams. Proven in scaling data-heavy UIs (10K–50K+ records), RBAC workflows, and frontend performance optimization, with full-stack exposure in Core Java, Spring Boot REST concepts, SQL, Python, FastAPI, Docker, GitLab CI/CD, and AI-driven code-quality automation (Cursor SDK, LLM APIs) across 21 repositories.`;

export const engineeringApproach = [
  'Build reusable Angular components and typed REST integrations for certification, batch, plant, company, and document workflows.',
  'Design DevExtreme DataGrid screens with server-side pagination, search, sorting, filtering, and export for large enterprise datasets.',
  'Deliver Keycloak OIDC SSO, OAuth 2.0 token exchange, RBAC-aware UI, and shared cross-app logout across Angular and FastAPI dashboards.',
  'Use GitLab CI/CD, Docker, SonarQube, and AI-assisted development (Cursor agents, Cursor SDK) for remediation, reporting, and release support.',
];
