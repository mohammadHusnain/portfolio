import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { SectionLoader } from "@/components/ui/SectionLoader";

const Portfolio = dynamic(
  () => import("@/components/sections/Portfolio").then((mod) => mod.Portfolio),
  { loading: () => <SectionLoader label="Selected Work" /> }
);
const About = dynamic(
  () => import("@/components/sections/About").then((mod) => mod.About),
  { loading: () => <SectionLoader label="About" /> }
);
const Journey = dynamic(
  () => import("@/components/sections/Journey").then((mod) => mod.Journey),
  { loading: () => <SectionLoader label="Journey" /> }
);
const Skills = dynamic(
  () => import("@/components/sections/Skills").then((mod) => mod.Skills),
  { loading: () => <SectionLoader label="Skills" /> }
);
const Education = dynamic(
  () => import("@/components/sections/Education").then((mod) => mod.Education),
  { loading: () => <SectionLoader label="Education" /> }
);
const Projects = dynamic(
  () => import("@/components/sections/Projects").then((mod) => mod.Projects),
  { loading: () => <SectionLoader label="Projects" /> }
);
const Socials = dynamic(
  () => import("@/components/sections/Socials").then((mod) => mod.Socials),
  { loading: () => <SectionLoader label="Socials" /> }
);
const Contact = dynamic(
  () => import("@/components/sections/Contact").then((mod) => mod.Contact),
  { loading: () => <SectionLoader label="Contact" /> }
);

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <Portfolio />
      <About />
      <Journey />
      <Skills />
      <Education />
      <Projects />
      <Socials />
      <Contact />
    </main>
  );
}
