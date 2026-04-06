import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { Container, SectionHeading, Badge } from "@/components/ui";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { experiences } from "@/data/experience";
import type { Experience as ExperienceType } from "@/data/experience";

function TimelineEntry({
  experience,
  index,
}: {
  experience: ExperienceType;
  index: number;
}) {
  const { ref, isInView } = useScrollAnimation();
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -30 : 30 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-8 mb-12 last:mb-0"
    >
      {/* Content */}
      <div
        className={`${isLeft ? "lg:text-right" : "lg:col-start-3"} ${
          !isLeft && "lg:col-start-3"
        }`}
      >
        <div className="p-6 rounded-xl bg-card border border-border hover:border-accent/30 transition-colors">
          <div
            className={`flex items-center gap-2 mb-1 flex-wrap ${
              isLeft ? "lg:justify-end" : ""
            }`}
          >
            <h3 className="text-lg font-bold">{experience.role}</h3>
          </div>
          <p className="text-accent font-medium mb-2">{experience.company}</p>
          <div
            className={`flex items-center gap-4 text-sm text-muted-foreground mb-4 flex-wrap ${
              isLeft ? "lg:justify-end" : ""
            }`}
          >
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {experience.period}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {experience.location}
            </span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {experience.description}
          </p>
          <ul className={`space-y-2 mb-4 ${isLeft ? "lg:text-left" : ""}`}>
            {experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="text-sm text-muted-foreground flex items-start gap-2"
              >
                <span className="text-accent mt-1.5 flex-shrink-0">
                  &#8226;
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <div className={`flex flex-wrap gap-1.5 ${isLeft ? "lg:justify-end" : ""}`}>
            {experience.technologies.slice(0, 8).map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
            {experience.technologies.length > 8 && (
              <Badge variant="outline">
                +{experience.technologies.length - 8}
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Timeline dot - only visible on lg */}
      <div className="hidden lg:flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-accent border-4 border-background shadow-lg shadow-accent/20" />
        <div className="w-px flex-1 bg-border" />
      </div>

      {/* Empty space for alternating layout */}
      {isLeft && <div className="hidden lg:block" />}
      {!isLeft && (
        <div className="hidden lg:block lg:col-start-1 lg:row-start-1" />
      )}
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 relative">
      <Container>
        <SectionHeading
          label="Career Path"
          title="Professional Experience"
          description="A journey from frontend specialist to full-stack architect"
        />
        <div className="relative max-w-5xl mx-auto">
          {/* Timeline line - mobile */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border lg:hidden" />
          {experiences.map((exp, i) => (
            <TimelineEntry key={exp.id} experience={exp} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
