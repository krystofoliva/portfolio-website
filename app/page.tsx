import { EducationItem } from "@/components/education-item";
import { ExperienceItem } from "@/components/experience-item";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Section } from "@/components/section";
import { Skills } from "@/components/skills";
import { education, experience } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-2xl px-6">
        <Hero />
        <Section id="experience" title="Experience">
          {experience.map((item) => (
            <ExperienceItem key={item.company} item={item} />
          ))}
        </Section>
        <Section id="education" title="Education">
          {education.map((item) => (
            <EducationItem key={item.institution} item={item} />
          ))}
        </Section>
        <Section id="skills" title="Skills">
          <Skills />
        </Section>
      </main>
      <div className="mx-auto max-w-2xl px-6">
        <Footer />
      </div>
    </>
  );
}
