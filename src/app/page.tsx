import { Hero } from "@/components/hero";
import { Ticker } from "@/components/ticker";
import { Value } from "@/components/value";
import { Currently } from "@/components/currently";
import { StatsStrip } from "@/components/stats-strip";
import { Competitions } from "@/components/competitions";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/project-card";
import { Writeups } from "@/components/writeups";
import { Contact } from "@/components/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Value />
      <Currently />
      <StatsStrip />
      <Competitions />
      <Skills />
      <Projects />
      <Writeups />
      <Contact />
    </>
  );
}
