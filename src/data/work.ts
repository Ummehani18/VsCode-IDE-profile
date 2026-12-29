import type { LText } from '../lib/localize';

/**
 * Content for the My Work page.
 *
 * - Add a project by appending an item to a section's `items`; add a section by appending to `workSections`.
 * - Only content that has been confirmed may be added. Optional fields (stack, features, notes, links) are
 *   simply omitted when there is nothing confirmed to show; the UI renders no empty sections or buttons.
 * - All text is English. Add `ja` only once a reviewed Japanese translation exists; until then the
 *   English text is shown in Japanese mode.
 * - `hidden: true` keeps an item out of the page until its details are confirmed.
 */

export type LinkKind = 'github' | 'live' | 'launch' | 'apk';

export interface WorkLink {
  kind: LinkKind;
  label: LText;
  url: string;
}

export interface WorkItem {
  id: string;
  name: string;
  /** Other name for the same project, shown beneath the title. */
  alias?: string;
  /** One-line description of my role, where the project is not solely mine. */
  role?: LText;
  summary: LText;
  status?: LText;
  stack?: string[];
  /** Heading for `features` (defaults to "Key features" in the UI). */
  featuresTitle?: LText;
  features?: LText[];
  /** Scope, limitations or other statements that must accompany the card. */
  notes?: LText[];
  links?: WorkLink[];
  /** Sub-projects shown inside one grouped card; each keeps its own description, stack, features and links. */
  children?: WorkItem[];
  hidden?: boolean;
}

export type SectionAccent = 'blue' | 'green' | 'purple';

export interface WorkSection {
  id: string;
  title: LText;
  blurb: LText;
  accent: SectionAccent;
  items: WorkItem[];
}

const en = (text: string): LText => ({ en: text });

export const workSections: WorkSection[] = [
  {
    id: 'self-driven',
    title: en('Self-Driven & Skill-Building'),
    blurb: en('Independent builds to deepen engineering skills.'),
    accent: 'blue',
    items: [
      {
        id: 'api-projects',
        name: 'API Projects',
        summary: en(
          'Two Java/Spring Boot backend APIs built to practise authentication, authorization and API design.'
        ),
        children: [
          {
            id: 'lead-management-api',
            name: 'Lead Management API',
            summary: en(
              'A Java-based REST API for managing customer leads, featuring JWT authentication, role-based access control and PostgreSQL persistence.'
            ),
            status: en('Previously deployed'),
            stack: [
              'Java 17',
              'Spring Boot 3',
              'Spring Security',
              'JWT',
              'Spring Data JPA',
              'PostgreSQL',
              'Maven',
              'Docker',
              'Swagger/OpenAPI',
            ],
            features: [
              en('JWT-based login with BCrypt password hashing.'),
              en('Role-based authorization for ADMIN and MEMBER users.'),
              en('Lead CRUD operations with pagination and search.'),
              en('Request validation and centralized exception handling.'),
              en('API documentation through Swagger/OpenAPI.'),
              en('Docker and Docker Compose configuration.'),
            ],
            links: [
              {
                kind: 'github',
                label: en('GitHub'),
                url: 'https://github.com/Ummehani18/lead_management_API',
              },
            ],
          },
          {
            id: 'api-key-management-service',
            name: 'API Key Management Service',
            summary: en(
              'A Java-based backend service for managing API access keys, with secure key generation, hashed key storage, authentication and usage tracking.'
            ),
            status: en('Core implementation completed; improvements pending.'),
            stack: [
              'Java 17',
              'Spring Boot 3',
              'Spring Security',
              'JWT',
              'PostgreSQL',
              'Spring Data JPA',
              'Maven',
              'Swagger/OpenAPI',
            ],
            features: [
              en('Cryptographically secure API key generation.'),
              en('SHA-256 hashing to store API keys without persisting plaintext values.'),
              en('JWT-based authentication for key management.'),
              en('API key validation, expiry and owner-checked revocation.'),
              en('Per-key usage tracking and quota enforcement.'),
              en('Optimistic locking on usage counters to help prevent lost updates.'),
              en('Swagger/OpenAPI documentation.'),
            ],
            links: [
              {
                kind: 'github',
                label: en('GitHub'),
                url: 'https://github.com/Ummehani18/secure-api-key-service',
              },
            ],
          },
        ],
      },
      {
        id: 'rental-marketplace',
        name: 'Rental Marketplace (Rentify)',
        summary: en(
          'A full-stack rental catalogue prototype where users browse products by category and sub-category and view product details. It focuses on product discovery rather than transactions.'
        ),
        status: en('Prototype'),
        stack: [
          'React 19',
          'React Router 7',
          'Axios',
          'Tailwind CSS',
          'Java 17',
          'Spring Boot 3.4.4',
          'Spring Data JPA',
          'MySQL',
        ],
        features: [
          en('Category browsing.'),
          en('Sub-category filtering.'),
          en('Product listing cards.'),
          en('Product detail view.'),
          en('REST API for products.'),
        ],
        notes: [
          en('No authentication is implemented in this version.'),
          en(
            'The live link is a frontend-only demo; the backend is not deployed. With the project set up locally, the frontend loads products from the Spring Boot backend.'
          ),
        ],
        links: [
          {
            kind: 'github',
            label: en('GitHub'),
            url: 'https://github.com/Ummehani18/rental-marketplace-v2',
          },
          {
            kind: 'live',
            label: en('Frontend Demo'),
            url: 'https://rental-marketplace-v2.vercel.app/',
          },
        ],
      },
      {
        id: 'devops-capstone',
        name: 'DevOps Capstone: Accounts Service (IBM/Coursera)',
        summary: en(
          'An academic capstone from the IBM DevOps and Software Engineering Professional Certificate (Coursera): a Python/Flask accounts REST service, built from the course starter template and extended with automated testing and a CI/CD pipeline.'
        ),
        status: en('Completed coursework'),
        stack: [
          'Python 3.9',
          'Flask',
          'SQLAlchemy',
          'PostgreSQL',
          'Gunicorn',
          'GitHub Actions',
          'Docker',
          'Kubernetes',
          'Tekton',
          'OpenShift',
        ],
        featuresTitle: en('My work'),
        features: [
          en('Read, update, delete and list routes.'),
          en('Automated tests.'),
          en('Continuous integration workflow with GitHub Actions.'),
          en('Security headers and CORS.'),
          en('Dockerfile.'),
          en('Kubernetes deployment manifests.'),
          en('Tekton pipeline with OpenShift deployment.'),
        ],
        notes: [
          en(
            'From the course template: project skeleton, Account model, CLI, error and log handlers, Makefile and devcontainer.'
          ),
          en(
            'The pipeline deployed to OpenShift in the course lab environment. This was not a production deployment.'
          ),
        ],
        links: [
          {
            kind: 'github',
            label: en('GitHub'),
            url: 'https://github.com/Ummehani18/devops-capstone-project',
          },
        ],
      },
      {
        id: 'pigeonrag',
        name: 'PigeonRAG',
        alias: 'Engineering project name: VaultRAG',
        summary: en(
          'A privacy-focused RAG platform for asking questions of PDF documents, using locally hosted AI models.'
        ),
        status: en('Working prototype in active development'),
        stack: [
          'Java 17',
          'Spring Boot',
          'Spring Security',
          'JWT',
          'BCrypt',
          'PostgreSQL + pgvector',
          'Flyway',
          'Apache Tika / PDFBox',
          'Ollama',
          'Next.js',
          'TypeScript',
        ],
        features: [
          en('PDF upload and text extraction.'),
          en('Document chunking and embeddings.'),
          en('Vector similarity search.'),
          en('User-scoped and document-scoped retrieval.'),
          en('Streamed answers over server-sent events (SSE).'),
          en('Source metadata with page references.'),
        ],
        notes: [
          en('A prototype: not production-ready.'),
          en('The automated tests currently do not compile.'),
          en('Role enforcement and audit coverage have not been validated.'),
          en('Retrieval-quality evaluation is pending.'),
          en('Fully offline (air-gapped) operation is a goal and has not been demonstrated.'),
        ],
        links: [
          {
            kind: 'github',
            label: en('GitHub'),
            url: 'https://github.com/Ummehani18/VaultRAG',
          },
          {
            kind: 'launch',
            label: en('Launch page'),
            url: 'https://pigeonrag.pages.dev/',
          },
        ],
      },
    ],
  },
  {
    id: 'client',
    title: en('Freelance & Client Projects'),
    blurb: en('Websites and solutions developed for client requirements.'),
    accent: 'green',
    items: [
      {
        id: 'nexora-industries',
        name: 'Nexora Industries',
        role: en('Website developer: designed and developed the complete website.'),
        summary: en(
          'A responsive, bilingual (English/Arabic, RTL) website for an inspection, calibration and certification services company.'
        ),
        status: en('Delivered; accreditation content pending client verification'),
        stack: [
          'HTML5',
          'CSS3',
          'JavaScript',
          'Google Analytics',
          'Google Maps embed',
          'WhatsApp click-to-chat',
        ],
        features: [
          en('English/Arabic language toggle with right-to-left layout.'),
          en('Responsive navigation and animated splash screen.'),
          en('Service, training and accreditation sections.'),
          en('Click-to-call, WhatsApp and email calls to action.'),
          en('Embedded map with directions.'),
          en('SEO metadata and reduced-motion support.'),
        ],
        links: [
          {
            kind: 'github',
            label: en('GitHub'),
            url: 'https://github.com/Ummehani18/Nexora_industries',
          },
          {
            kind: 'live',
            label: en('Company website'),
            url: 'https://nexorainspection.com/',
          },
        ],
      },
      {
        id: 'marqzen-digital-agency',
        name: 'Marqzen Digital Agency',
        role: en('UI development contributions'),
        summary: en('A marketing website for a digital agency.'),
        status: en('Live'),
        stack: ['HTML', 'CSS/SCSS', 'JavaScript'],
        featuresTitle: en('My contributions'),
        features: [
          en('Partner-logo carousel layout and responsiveness.'),
          en('Responsive partner-logo popup for readability.'),
          en('Video autoplay fix.'),
          en('Blog section.'),
          en('UI fixes and social links.'),
        ],
        links: [
          {
            kind: 'live',
            label: en('Website'),
            url: 'https://ishaquecreates.github.io/Marqzen-Digital-Agency/',
          },
        ],
      },
      {
        id: 'crucible',
        name: 'Crucible',
        role: en('Frontend foundation and UI redesign (team project)'),
        summary: en(
          'An ethical-hacking learning platform with four levels (modules, tests, labs and a CTF challenge), built by a team.'
        ),
        status: en('Early-stage team prototype'),
        stack: ['React', 'Vite', 'CSS Modules'],
        featuresTitle: en('My contributions'),
        features: [
          en('React/Vite frontend foundation.'),
          en('Redesign of the authentication page.'),
          en('Redesign of the team and admin login pages.'),
          en('Redesign of the admin pages.'),
        ],
        links: [
          {
            kind: 'github',
            label: en('GitHub'),
            url: 'https://github.com/Haris9804/crucible',
          },
        ],
      },
      // Kept hidden until the name, scope and permission for each client project are confirmed.
      {
        id: 'customer-website-1',
        name: 'Customer Website 1',
        summary: en(''),
        hidden: true,
      },
      {
        id: 'customer-website-2',
        name: 'Customer Website 2',
        summary: en(''),
        hidden: true,
      },
    ],
  },
  {
    id: 'products',
    title: en('Active Product Building'),
    blurb: en('Products being developed and improved over time.'),
    accent: 'purple',
    items: [
      {
        id: 'little-deen',
        name: 'Little Deen',
        summary: en(
          'An Islamic learning platform for children, designed to make learning about Islam engaging through stories, Quran learning, daily Azkar, activities, quizzes and good-adab learning.'
        ),
        status: en('Actively developing'),
        links: [
          {
            kind: 'github',
            label: en('GitHub'),
            url: 'https://github.com/Ummehani18/little-deen',
          },
          {
            kind: 'live',
            label: en('Web app'),
            url: 'https://little-deen.expo.app',
          },
          {
            kind: 'apk',
            label: en('Android APK'),
            url: 'https://expo.dev/accounts/hdevbuilds/projects/little-deen/builds/705cc51f-ddf9-4535-ace0-fe440504a206',
          },
        ],
      },
      {
        id: 'language-stories',
        name: 'Language Stories',
        role: en('UI development, visual accuracy and styling'),
        summary: en(
          'A language-learning product built around original stories and interactive learning experiences, including English and Japanese learning.'
        ),
        status: en('Actively developing'),
      },
    ],
  },
];

/** Items that should be shown (hidden placeholders are excluded). */
export function visibleItems(section: WorkSection): WorkItem[] {
  return section.items.filter((item) => !item.hidden);
}

/**
 * Number of projects shown on My Work: each visible card counts once, except grouped cards,
 * where each visible sub-project counts separately. Hidden placeholders are excluded.
 */
export function countProjects(sections: WorkSection[] = workSections): number {
  const count = (item: WorkItem): number => {
    if (item.hidden) return 0;
    if (item.children && item.children.length > 0) {
      return item.children.reduce((sum, child) => sum + count(child), 0);
    }
    return 1;
  };
  return sections.reduce((sum, section) => sum + section.items.reduce((s, item) => s + count(item), 0), 0);
}
