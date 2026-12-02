import Navbar from "@/components/Navbar";
import Hero from "@/components/About";
import Experience from "@/components/Experience";
import Research from "@/components/Research";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="portfolio-page w-full min-w-0 overflow-x-clip">
      <Navbar />
      <Hero />
      <Experience />
      <Research />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}