import {
  About,
  Contact,
  Education,
  Hero,
  Projects,
  Skills,
  Socials,
} from "@/components/sections";

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Socials />
      <Contact />
    </main>
  );
}
