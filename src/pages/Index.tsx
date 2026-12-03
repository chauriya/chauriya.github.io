import { Mail } from "lucide-react";
import ResumeHeader from "@/components/ResumeHeader";
import ProfileSection from "@/components/ProfileSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import AIEngineeringSection from "@/components/AIEngineeringSection";
import EducationSection from "@/components/EducationSection";

const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "ai-engineering", label: "AI Engineering" },
  { id: "education", label: "Education" }
];

const Index = () => (
  <div className="resume-site">
    <a className="resume-skip" href="#main">Skip to content</a>
    <header className="resume-nav">
      <div className="resume-shell nav-layout">
        <a href="#top" className="resume-brand" aria-label="Gaurav Chauriya, back to top">
          <span className="brand-mark" aria-hidden="true">GC</span>
          <span>Gaurav Chauriya</span>
        </a>
        <nav className="nav-links" aria-label="Résumé sections">
          {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="nav-contact" href="mailto:chauriyagaurav@gmail.com">
          <Mail size={16} aria-hidden="true" /> Contact
        </a>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      <div id="resume-content">
        <ResumeHeader />
        <div className="resume-shell">
          <ProfileSection />
          <ExperienceSection />
          <SkillsSection />
          <AIEngineeringSection />
          <EducationSection />
        </div>
      </div>
    </main>
    <footer className="resume-footer">
      <div className="resume-shell">
        <p>© {new Date().getFullYear()} Gaurav Satish Chauriya</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  </div>
);

export default Index;
