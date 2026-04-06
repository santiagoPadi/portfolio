export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  title: string;
  icon: string; // lucide icon name
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "Monitor",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 85 },
      { name: "Redux / Zustand", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
    ],
  },
  {
    title: "Mobile",
    icon: "Smartphone",
    skills: [
      { name: "React Native", level: 90 },
      { name: "Expo", level: 90 },
      { name: "Tamagui", level: 85 },
      { name: "WatermelonDB", level: 80 },
      { name: "Offline-First Arch", level: 85 },
      { name: "Fastlane / CodePush", level: 75 },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    skills: [
      { name: "NestJS", level: 78 },
      { name: "Node.js", level: 80 },
      { name: "PostgreSQL", level: 72 },
      { name: "Prisma ORM", level: 75 },
      { name: "Redis / BullMQ", level: 65 },
      { name: "REST / GraphQL", level: 78 },
    ],
  },
  {
    title: "AI & LLM",
    icon: "Brain",
    skills: [
      { name: "Anthropic Claude SDK", level: 85 },
      { name: "Google Gemini API", level: 80 },
      { name: "Agentic Loops", level: 85 },
      { name: "Tool Calling / MCP", level: 80 },
      { name: "SDUI Streaming", level: 80 },
      { name: "Prompt Engineering", level: 85 },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "Cloud",
    skills: [
      { name: "AWS (S3, SES, CF)", level: 85 },
      { name: "GCP / Azure", level: 75 },
      { name: "Docker / K8s", level: 80 },
      { name: "GitHub Actions", level: 85 },
      { name: "CI/CD Pipelines", level: 85 },
      { name: "Vercel / Netlify", level: 90 },
    ],
  },
  {
    title: "Tools & Methods",
    icon: "Wrench",
    skills: [
      { name: "Git / GitHub", level: 95 },
      { name: "Agile / Scrum", level: 85 },
      { name: "Storybook", level: 85 },
      { name: "DDD / Hex. Arch", level: 80 },
      { name: "Testing (Jest/Vitest)", level: 85 },
      { name: "Figma Integration", level: 80 },
    ],
  },
];
