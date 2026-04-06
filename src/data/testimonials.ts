export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Client Name",
    role: "CTO",
    company: "Tech Company",
    content:
      "Santiago delivered exceptional full-stack work on our platform. His expertise in React Native and offline-first architecture was exactly what our mobile product needed. Highly recommended.",
    avatar: undefined,
  },
  {
    id: "2",
    name: "Client Name",
    role: "Product Manager",
    company: "AI Startup",
    content:
      "Working with Santiago on our AI integration was seamless. He brought deep knowledge of LLM APIs and built a robust chatbot orchestrator that exceeded our expectations.",
    avatar: undefined,
  },
  {
    id: "3",
    name: "Client Name",
    role: "Engineering Lead",
    company: "Enterprise Corp",
    content:
      "Santiago's architecture skills are outstanding. The component library he built for us follows best practices and dramatically improved our team's development velocity.",
    avatar: undefined,
  },
];
