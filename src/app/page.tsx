import { ContactSection } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import {
  AboutSection,
  ApproachSection,
  CapabilitiesSection,
  ProjectsSection,
  WebsitesSection,
  SkillsSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <WebsitesSection />
      <CapabilitiesSection />
      <SkillsSection />
      <AboutSection />
      <ApproachSection />
      <ContactSection />
    </>
  );
}
