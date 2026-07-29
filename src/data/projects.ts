export interface Project {
  name: string;
  status: string;
  description: string;
  demonstrates: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    name: 'Lead Management System API',
    status: 'Deployed',
    description:
      'Spring Boot backend for managing sales leads — Spring Security auth, PostgreSQL, Dockerized, deployed on Render.',
    demonstrates: 'REST API design, secure auth, containerized deployment.',
    tags: ['Spring Boot', 'Spring Security', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'API Key Management & Rate Limiting Service',
    status: 'Core Logic Complete',
    description:
      'Backend service for API key management with rate limiting — JWT auth, SHA-256 hashing, optimistic locking, deployed on AWS.',
    demonstrates: 'Security-focused design, concurrency handling.',
    tags: ['Java', 'Spring Boot', 'JWT', 'AWS'],
  },
  {
    name: 'Rental Marketplace Web App',
    status: 'Core Features Complete',
    description:
      'Full-stack rental marketplace with listings, user roles, and search — built with Spring Boot, React, and PostgreSQL.',
    demonstrates: 'End-to-end full-stack development.',
    tags: ['Spring Boot', 'React', 'PostgreSQL'],
  },
  {
    name: 'DevOps Microservice Capstone',
    status: 'Deployed',
    description:
      'Microservice with automated CI/CD (GitHub Actions), Docker, Kubernetes orchestration, and CloudWatch monitoring.',
    demonstrates: 'Production-grade delivery and observability.',
    tags: ['Docker', 'Kubernetes', 'GitHub Actions', 'AWS'],
  },
  {
    name: '3Q Cybersecurity Platform',
    status: 'Live — Client Project',
    description:
      'Frontend redesign for a cybersecurity education platform — React, Tailwind CSS, HLS video background, 8-module course section.',
    demonstrates: 'Client collaboration, frontend design under real requirements.',
    tags: ['React', 'Tailwind CSS', 'Freelance'],
  },
];
