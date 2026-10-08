import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";

const Portfolio = dynamic(() =>
  import("@/components/sections/Portfolio").then((mod) => mod.Portfolio)
);
const About = dynamic(() =>
  import("@/components/sections/About").then((mod) => mod.About)
);
const Skills = dynamic(() =>
  import("@/components/sections/Skills").then((mod) => mod.Skills)
);
const Education = dynamic(() =>
  import("@/components/sections/Education").then((mod) => mod.Education)
);
const Projects = dynamic(() =>
  import("@/components/sections/Projects").then((mod) => mod.Projects)
);
const Socials = dynamic(() =>
  import("@/components/sections/Socials").then((mod) => mod.Socials)
);
const Contact = dynamic(() =>
  import("@/components/sections/Contact").then((mod) => mod.Contact)
);

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <Portfolio />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Socials />
      <Contact />
    </main>
  );
}
