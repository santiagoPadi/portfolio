import { motion } from "framer-motion";
import { Briefcase, Code2, Layers, Users } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const stats = [
  { icon: Briefcase, label: "Years Experience", value: "8+" },
  { icon: Code2, label: "Projects Delivered", value: "22+" },
  { icon: Layers, label: "Technologies", value: "30+" },
  { icon: Users, label: "Happy Clients", value: "15+" },
];

export function About() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="about" className="py-24 lg:py-32 relative">
      <Container>
        <SectionHeading
          label="About Me"
          title="Building Digital Experiences"
          description="Crafting scalable, performant applications with modern technologies"
        />

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-border overflow-hidden">
              <img
                src="/images/profile.jpeg"
                alt="Santiago Pachon"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-accent/20 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6">
              Full-Stack Developer with a passion for{" "}
              <span className="text-accent">AI-powered solutions</span>
            </h3>

            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                I'm a Full-Stack Developer based in Colombia with 6+ years of experience
                building web and mobile applications. I specialize in React, React Native,
                NestJS, and TypeScript, with a deep focus on AI/LLM integrations.
              </p>
              <p>
                My work spans from enterprise logistics portals and offline-first mobile
                apps to AI-powered chatbot orchestrators and developer CLI tools. I'm
                passionate about clean architecture, exceptional developer experience,
                and pushing the boundaries of what's possible with modern web technologies.
              </p>
              <p>
                When I'm not coding, I'm exploring new AI capabilities, contributing
                to open-source, or perfecting my ping pong game.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
