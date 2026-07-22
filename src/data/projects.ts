export interface Project {
  name: string;
  description: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    name: 'API Key Management & Rate Limiting Service',
    description:
      'JWT-secured key issuance with SHA-256 hashing, optimistic locking, and multi-container AWS deployment.',
    tags: ['Java', 'Spring Boot', 'JWT', 'AWS'],
  },
  {
    name: 'Rental Marketplace Web App',
    description:
      'Full-stack marketplace for property listings and bookings with a Spring Boot backend and React frontend.',
    tags: ['Spring Boot', 'React', 'PostgreSQL'],
  },
  {
    name: '3Q Cybersecurity Platform',
    description:
      'Freelance rebuild of a cybersecurity training site — gamified MCQ labs and an animated CTF banner.',
    tags: ['React', 'Tailwind', 'UI/UX'],
  },
];
