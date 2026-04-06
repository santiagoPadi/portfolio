import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { Container, SectionHeading, Badge } from "@/components/ui";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const blogPosts = [
  {
    id: "1",
    title: "Building Agentic AI Loops with Claude's Tool-Calling API",
    excerpt: "A deep dive into implementing recursive agentic loops with Anthropic's Claude SDK, handling tool results, and managing conversation context.",
    date: "Mar 2026",
    readTime: "8 min read",
    category: "AI",
  },
  {
    id: "2",
    title: "Offline-First Architecture with WatermelonDB and PowerSync",
    excerpt: "How to design React Native apps that work seamlessly offline and sync transparently when connectivity returns.",
    date: "Feb 2026",
    readTime: "12 min read",
    category: "Mobile",
  },
  {
    id: "3",
    title: "Server-Driven UI with NDJSON Streaming in React",
    excerpt: "Implementing dynamic, server-controlled interfaces using NDJSON streaming for real-time UI updates without app deployments.",
    date: "Jan 2026",
    readTime: "10 min read",
    category: "Architecture",
  },
];

export function Blog() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="blog" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
      <Container>
        <SectionHeading
          label="Blog"
          title="Latest Articles"
          description="Thoughts on architecture, AI, and modern development"
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="rounded-xl border border-border bg-card p-6 h-full flex flex-col hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="accent">{post.category}</Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-semibold mb-3 group-hover:text-accent transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                  <span className="flex items-center gap-1 text-sm text-accent font-medium group-hover:gap-2 transition-all">
                    Read more <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
