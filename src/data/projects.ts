export interface Project {
  id: string;
  title: string;
  role: string;
  description: string;
  longDescription: string;
  challenge: string;
  solution: string;
  impact: string;
  technologies: string[];
  category: "ai" | "mobile" | "web" | "cli" | "library";
  image?: string;
  github?: string;
  live?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "anita-cli",
    title: "ANITA CLI & Ana Agent",
    role: "Owner",
    description: "AI-powered CLI assistant with agentic loops and tool-calling capabilities",
    longDescription:
      "A terminal-based AI assistant built with React/Ink that leverages Anthropic Claude SDK for intelligent conversations with tool-calling capabilities. Features multi-turn agentic loops, file system operations, and a beautiful terminal UI.",
    challenge: "Building an intuitive AI agent interface within terminal constraints while maintaining full agentic capabilities including tool use and multi-turn reasoning.",
    solution: "Leveraged React/Ink for rich terminal UIs, implemented a recursive agentic loop with Claude's tool-calling API, and built a plugin system for extensible tool definitions.",
    impact: "Demonstrated advanced AI integration patterns and CLI development expertise, showcasing the ability to build production-grade developer tools.",
    technologies: ["TypeScript", "React/Ink", "Anthropic Claude SDK", "Clipanion", "Node.js"],
    category: "ai",
    featured: true,
  },
  {
    id: "chatbot-orchestrator",
    title: "Multi-Platform Chatbot Orchestrator",
    role: "Owner",
    description: "Enterprise chatbot system orchestrating AI across WhatsApp, Telegram, and web",
    longDescription:
      "A NestJS-based backend orchestrator that manages AI-powered chatbot interactions across multiple messaging platforms. Features hexagonal architecture, BullMQ job processing, and unified conversation management.",
    challenge: "Unifying chatbot experiences across disparate messaging platforms while maintaining conversation context, handling rate limits, and ensuring reliable message delivery.",
    solution: "Built a hexagonal architecture with platform-agnostic core logic, BullMQ for reliable async processing, Redis for session management, and adapter pattern for each messaging platform.",
    impact: "Enabled consistent AI-powered customer interactions across 3+ platforms with 99.9% message delivery reliability.",
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Docker", "WhatsApp API", "Telegram API"],
    category: "ai",
    featured: true,
  },
  {
    id: "chiperos-components",
    title: "Chiperos AI Components Library",
    role: "Owner",
    description: "Atomic design component library with Storybook and npm publishing",
    longDescription:
      "A comprehensive React component library following atomic design principles, featuring a BlockRenderer pattern for Server-Driven UI, fully documented with Storybook, and published to GitHub Packages.",
    challenge: "Creating a scalable, reusable component system that supports Server-Driven UI patterns while maintaining type safety and developer experience.",
    solution: "Implemented atomic design methodology with a BlockRenderer pattern for SDUI, comprehensive Storybook documentation, automated visual regression testing, and CI/CD publishing pipeline.",
    impact: "Reduced UI development time by 40% across multiple projects through shared, well-documented components.",
    technologies: ["React", "TypeScript", "Storybook", "Tailwind CSS", "GitHub Packages", "Rollup", "Chromatic"],
    category: "library",
    featured: true,
  },
  {
    id: "pingpong",
    title: "PingPong Tournament Tracker",
    role: "Owner",
    description: "Real-time tournament management app with offline-first architecture",
    longDescription:
      "A React Native application for managing ping pong tournaments with real-time score tracking, player statistics, and offline-first data synchronization using WatermelonDB and PowerSync.",
    challenge: "Building a responsive tournament app that works seamlessly offline in venues with poor connectivity while maintaining real-time sync when online.",
    solution: "Implemented offline-first architecture with WatermelonDB for local storage, PowerSync for background synchronization, and optimistic UI updates for instant feedback.",
    impact: "Showcased expertise in offline-first mobile architecture and real-time data synchronization patterns.",
    technologies: ["React Native", "Expo", "TypeScript", "WatermelonDB", "PowerSync", "Tamagui", "SQLite"],
    category: "mobile",
    featured: true,
  },
  {
    id: "logistics-portal",
    title: "Enterprise Logistics Portal",
    role: "Full-Stack Developer",
    description: "Next.js 15 logistics dashboard with real-time tracking and Mapbox integration",
    longDescription:
      "A comprehensive enterprise portal for logistics management featuring real-time vehicle tracking on interactive maps, route optimization, and live WebSocket updates for shipment status.",
    challenge: "Handling real-time geospatial data for hundreds of vehicles simultaneously while maintaining a responsive UI with complex data visualizations.",
    solution: "Built with Next.js 15 App Router, Mapbox GL for map rendering with WebGL optimization, Socket.io for real-time updates, and TanStack React Query for efficient server state management.",
    impact: "Improved fleet visibility and reduced delivery tracking response times by 60%.",
    technologies: ["Next.js 15", "TypeScript", "Mapbox GL", "Socket.io", "MUI", "TanStack Query", "PostgreSQL"],
    category: "web",
    featured: false,
  },
  {
    id: "spaces",
    title: "Spaces - AI-Powered Workspaces",
    role: "Full-Stack Developer",
    description: "Collaborative workspace platform with AI-driven content management",
    longDescription:
      "A modern workspace application leveraging Google Gemini API for intelligent content generation, document analysis, and team collaboration features with real-time synchronization.",
    challenge: "Integrating AI capabilities seamlessly into a collaborative workspace without disrupting user workflows or creating latency issues.",
    solution: "Implemented streaming responses with NDJSON, background AI processing with BullMQ workers, and optimistic UI updates for a seamless user experience.",
    impact: "Demonstrated end-to-end AI product development from API integration to polished user experience.",
    technologies: ["React", "NestJS", "Google Gemini API", "TypeScript", "PostgreSQL", "Redis", "NDJSON Streaming"],
    category: "ai",
    featured: false,
  },
];

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & LLM" },
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" },
  { id: "library", label: "Libraries" },
  { id: "cli", label: "CLI Tools" },
] as const;
