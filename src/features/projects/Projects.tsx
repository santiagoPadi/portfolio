import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Terminal,
  Bot,
  Smartphone,
  Globe,
  Library,
  Cpu,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { Container, SectionHeading, Badge } from "@/components/ui";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import { projects, projectCategories } from "@/data/projects";
import type { Project } from "@/data/projects";

const categoryConfig: Record<
  string,
  { icon: React.ElementType; gradient: string; accent: string }
> = {
  ai: {
    icon: Bot,
    gradient: "from-emerald-500/15 via-teal-500/10 to-cyan-500/5",
    accent: "text-emerald-400",
  },
  mobile: {
    icon: Smartphone,
    gradient: "from-violet-500/15 via-purple-500/10 to-fuchsia-500/5",
    accent: "text-violet-400",
  },
  web: {
    icon: Globe,
    gradient: "from-blue-500/15 via-indigo-500/10 to-sky-500/5",
    accent: "text-blue-400",
  },
  cli: {
    icon: Terminal,
    gradient: "from-amber-500/15 via-orange-500/10 to-yellow-500/5",
    accent: "text-amber-400",
  },
  library: {
    icon: Library,
    gradient: "from-rose-500/15 via-pink-500/10 to-red-500/5",
    accent: "text-rose-400",
  },
};

function TechPill({ name, index }: { name: string; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.03 }}
      className="px-2 py-0.5 text-xs font-mono rounded bg-muted/60 text-muted-foreground border border-border/50"
    >
      {name}
    </motion.span>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { ref, isInView } = useScrollAnimation();
  const config = categoryConfig[project.category] || categoryConfig.web;
  const CategoryIcon = config.icon;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      layout
      className={cn(
        "group rounded-xl border border-border bg-card overflow-hidden transition-all duration-300",
        "hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5",
        project.featured && "lg:col-span-2"
      )}
    >
      {/* Visual header — gradient + icon + decorative elements */}
      <div
        className={cn(
          "relative px-6 pt-6 pb-4 bg-gradient-to-br overflow-hidden",
          config.gradient
        )}
      >
        {/* Decorative grid */}
        <div className="absolute inset-0 grid-pattern opacity-20" />

        {/* Floating decorative dots */}
        <div className="absolute top-3 right-3 flex gap-1.5 opacity-30">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>

        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-background/80 backdrop-blur-sm border border-border/50 flex items-center justify-center">
              <CategoryIcon className={cn("w-5 h-5", config.accent)} />
            </div>
            <div>
              <h3 className="text-lg font-bold group-hover:text-accent transition-colors leading-tight">
                {project.title}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="accent">{project.role}</Badge>
                {project.featured && (
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent/60">
                    Featured
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0 pt-1">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-background/50 transition-all"
              >
                <GithubIcon size={16} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-background/50 transition-all"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Tech stack as visual element */}
        <div className="relative flex flex-wrap gap-1.5 mt-4">
          {project.technologies.map((tech, i) => (
            <TechPill key={tech} name={tech} index={i} />
          ))}
        </div>
      </div>

      {/* Content body */}
      <div className="p-6 pt-4">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {project.featured ? project.longDescription : project.description}
        </p>

        {/* Expandable case study for featured projects */}
        {project.featured && (
          <>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-sm text-accent hover:text-accent-hover transition-colors cursor-pointer font-medium mt-4"
            >
              {isExpanded ? "Show Less" : "Read Case Study"}
              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 mt-4 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Cpu className="w-4 h-4 text-accent" />
                        <h4 className="text-xs font-semibold text-accent uppercase tracking-wider">
                          Challenge
                        </h4>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.challenge}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Terminal className="w-4 h-4 text-accent" />
                        <h4 className="text-xs font-semibold text-accent uppercase tracking-wider">
                          Solution
                        </h4>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Globe className="w-4 h-4 text-accent" />
                        <h4 className="text-xs font-semibold text-accent uppercase tracking-wider">
                          Impact
                        </h4>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.impact}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
      <Container>
        <SectionHeading
          label="Portfolio"
          title="Featured Projects"
          description="Case studies from AI integrations to offline-first mobile apps"
        />

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {projectCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer",
                activeCategory === cat.id
                  ? "bg-accent text-background shadow-lg shadow-accent/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
