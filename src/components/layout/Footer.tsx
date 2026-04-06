import { Heart, ArrowUp } from "lucide-react";
import { Container } from "@/components/ui";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. Built with{" "}
          <Heart className="inline-block w-3.5 h-3.5 text-accent" /> and React.
        </p>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors cursor-pointer"
        >
          Back to top <ArrowUp size={14} />
        </button>
      </Container>
    </footer>
  );
}
