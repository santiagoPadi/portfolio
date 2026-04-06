export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "globant",
    role: "Software Designer",
    company: "Globant",
    period: "Jul 2024 - Present",
    location: "Bogota",
    description:
      "Working on a large-scale micro-frontend project using React and Svelte, building and styling UI components for a consistent design system across the platform.",
    highlights: [
      "Built and styled components using React & Svelte for a consistent UI across a large micro-frontend architecture",
      "Implemented responsive design enabling the application to work seamlessly across multiple devices",
      "Created reusable components to reduce code duplication and ease future maintenance",
    ],
    technologies: [
      "React", "Svelte", "TypeScript", "Microfrontends", "CSS3",
      "Responsive Design", "Component Libraries",
    ],
  },
  {
    id: "chiperos",
    role: "Consultant Full-Stack Developer",
    company: "Chiperos.ai",
    period: "Jul 2025 - Mar 2026",
    location: "Remote",
    description:
      "Led full-stack development of AI-powered applications, building reusable component libraries, multi-platform chatbot orchestrators, and enterprise solutions integrating LLM APIs.",
    highlights: [
      "Architected and built a cross-platform AI component library with atomic design and Storybook",
      "Developed agentic loops with tool-calling for Claude and Gemini integrations",
      "Built a multi-platform chatbot orchestrator supporting WhatsApp, Telegram, and web",
      "Implemented Server-Driven UI (SDUI) with NDJSON streaming for dynamic interfaces",
      "Designed offline-first mobile architecture with WatermelonDB and PowerSync",
    ],
    technologies: [
      "React", "React Native", "NestJS", "TypeScript", "Anthropic Claude SDK",
      "Google Gemini API", "PostgreSQL", "Prisma", "Redis", "Docker",
      "AWS", "Tailwind CSS", "Expo", "Storybook",
    ],
  },
  {
    id: "fai",
    role: "Consultant",
    company: "FAI",
    period: "Mar 2024 - Jun 2024",
    location: "Bogota",
    description:
      "Short-term consulting engagement integrating Colombia's government employability system into the organization's landing page.",
    highlights: [
      "Integrated the government's employability system into the landing page using React and Node.js",
      "Delivered a seamless user experience for public-facing government services",
    ],
    technologies: [
      "React", "Node.js", "JavaScript", "API Integration",
    ],
  },
  {
    id: "crossterra",
    role: "Frontend Developer",
    company: "Crossterra",
    period: "Dec 2023 - Apr 2024",
    location: "Remote",
    description:
      "Led the front-end development of a startup e-commerce platform targeting the Chinese market, delivering performance-optimized interfaces with localization support.",
    highlights: [
      "Led front-end development using React.js and Next.js for a startup e-commerce platform",
      "Delivered seamless user experiences tailored to the Chinese market with localization",
      "Implemented advanced features and optimizations for performance and user engagement",
    ],
    technologies: [
      "React", "Next.js", "TypeScript", "E-commerce", "i18n",
      "Performance Optimization",
    ],
  },
  {
    id: "alleycorp",
    role: "Tech Manager",
    company: "Alleycorp Sur",
    period: "Aug 2022 - Jul 2024",
    location: "Bogota",
    description:
      "Provided strategic leadership and technical direction to four development teams across distinct projects for diverse clients, driving agile adoption and engineering excellence.",
    highlights: [
      "Led four development teams dedicated to distinct projects for diverse clients",
      "Implemented agile methodologies to optimize team productivity and delivery",
      "Managed stakeholder communication as primary point of contact between clients and teams",
      "Fostered a culture of collaboration, innovation, and continuous improvement",
    ],
    technologies: [
      "React", "Node.js", "TypeScript", "Agile/Scrum", "Team Leadership",
      "Stakeholder Management", "Project Management",
    ],
  },
  {
    id: "rappi",
    role: "Frontend Developer",
    company: "Rappi SAS",
    period: "Jun 2021 - Aug 2022",
    location: "Bogota",
    description:
      "Worked on Rappi's delivery ERP system, initiating the migration to a micro-frontend architecture and building intuitive interfaces serving Latin America.",
    highlights: [
      "Initiated microfrontends architecture using Single SPA, streamlining development and scalability",
      "Developed intuitive and efficient UIs for the delivery ERP across Latin America",
      "Enhanced modularity for rapid feature deployment and independent team workflows",
    ],
    technologies: [
      "React", "TypeScript", "Single SPA", "Microfrontends", "CSS3",
      "ERP Systems", "Agile",
    ],
  },
  {
    id: "cafeto",
    role: "Fullstack Developer",
    company: "Cafeto",
    period: "May 2021 - Jun 2021",
    location: "Bogota",
    description:
      "Designed and developed real-time monitoring features for autonomous vehicles, integrating NestJS backend services with React frontends for fleet management.",
    highlights: [
      "Developed real-time monitoring and tracking features for automated vehicles using NestJS",
      "Implemented secure communication protocols compliant with US regulatory standards",
      "Integrated backend services with React frontend for comprehensive fleet management insights",
    ],
    technologies: [
      "NestJS", "React", "TypeScript", "Real-time Systems",
      "WebSockets", "Fleet Management",
    ],
  },
  {
    id: "chiper",
    role: "Software Engineer",
    company: "Chiper SAS",
    period: "Jun 2019 - Jul 2021",
    location: "Bogota",
    description:
      "Built scalable frontend solutions for Chiper's B2B e-commerce platform, optimizing performance and driving architecture improvements.",
    highlights: [
      "Implemented scalable frontend solutions using React and TypeScript with optimized rendering",
      "Translated UI/UX wireframes into elegant, intuitive interfaces across devices",
      "Drove frontend architecture improvements fostering maintainability and code quality",
    ],
    technologies: [
      "React", "TypeScript", "JavaScript", "Redux", "CSS3",
      "Jest", "Webpack", "Figma",
    ],
  },
  {
    id: "imaginamos",
    role: "Junior Fullstack Developer",
    company: "Imaginamos",
    period: "Aug 2017 - Jan 2018",
    location: "Bogota",
    description:
      "Internship where I built REST APIs with Loopback and developed web applications using React, gaining foundational full-stack experience.",
    highlights: [
      "Developed REST APIs with Loopback framework for secure data exchange",
      "Built web applications using React.js library",
    ],
    technologies: [
      "React", "JavaScript", "Loopback", "REST API", "Node.js",
    ],
  },
];
