import { ContactSection } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { ProjectShortcuts } from "@/components/ProjectShortcuts";
import {
  AboutSection,
  ApproachSection,
  CapabilitiesSection,
  CertificatesSection,
  ProjectsSection,
  WebsitesSection,
  SkillsSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectShortcuts />
      <ProjectsSection />
      <WebsitesSection />
      <CapabilitiesSection />
      <SkillsSection />
      <CertificatesSection />
      <AboutSection />
      <ApproachSection />
      <ContactSection />
    </>
  );
}
