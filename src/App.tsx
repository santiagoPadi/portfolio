import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { Hero } from "@/features/hero/Hero";
import { About } from "@/features/about/About";
import { Skills } from "@/features/skills/Skills";
import { Experience } from "@/features/experience/Experience";
import { Projects } from "@/features/projects/Projects";


import { useThemeStore } from "@/stores/theme.store";

export default function App() {
  const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(theme);
  }, [theme]);

  return (
    <Layout>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
    </Layout>
  );
}
