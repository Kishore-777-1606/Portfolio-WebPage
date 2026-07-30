import { ThemeProvider } from "./hooks/useTheme";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Achievements } from "./components/Achievements";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStack";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--color-text-primary)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--color-bg-primary)]"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <Marquee />
          <Achievements />
          <Experience />
          <Projects />
          <TechStack />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
