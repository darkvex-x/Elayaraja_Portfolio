import { Hero } from "../components/sections/Hero";
import { Marquee } from "../components/sections/Marquee";
import { About } from "../components/sections/About";
import { Skills } from "../components/sections/Skills";
import { Projects } from "../components/sections/Projects";
import { GitHubActivity } from "../components/sections/GitHubActivity";
import { HowIBuild } from "../components/sections/HowIBuild";
import { Journey } from "../components/sections/Journey";
import { StatusBento } from "../components/sections/StatusBento";
import { Contact } from "../components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <GitHubActivity />
      <HowIBuild />
      <Journey />
      <StatusBento />
      <Contact />
    </>
  );
}
