import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { Container, Button } from "@/components/ui";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { SITE_CONFIG } from "@/lib/constants";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, 15, 0], y: [0, 15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 right-1/3 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl"
      />
    </div>
  );
}

export function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <FloatingOrbs />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      <Container className="relative z-10 py-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div variants={item} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 text-accent text-sm font-mono">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Available for new projects
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl 3xl:text-8xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            Hi, I'm{" "}
            <span className="text-gradient">{SITE_CONFIG.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground font-light mb-4"
          >
            {SITE_CONFIG.title}
          </motion.p>

          <motion.p
            variants={item}
            className="text-base sm:text-lg text-muted-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {SITE_CONFIG.description}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Button size="lg" onClick={() => handleScroll("#projects")}>
              View My Work
            </Button>
            <Button variant="outline" size="lg" onClick={() => handleScroll("#contact")}>
              <Mail size={18} />
              Get in Touch
            </Button>
          </motion.div>

          <motion.div variants={item} className="flex items-center justify-center gap-4">
            {SITE_CONFIG.social.github && (
              <a
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
              >
                <GithubIcon size={20} />
              </a>
            )}
            {SITE_CONFIG.social.linkedin && (
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
              >
                <LinkedinIcon size={20} />
              </a>
            )}
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={() => handleScroll("#about")}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-muted-foreground transition-colors cursor-pointer"
        >
          <span className="text-xs font-mono tracking-wider uppercase">Scroll</span>
          <ArrowDown size={16} />
        </motion.button>
      </motion.div>
    </section>
  );
}
