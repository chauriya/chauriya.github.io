import { Blocks, Cloud, Database, Network, Sparkles, Terminal } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Vue.js", "Next.js", "Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Responsive UI", "Reusable components", "UI state management"]
  },
  {
    title: "Backend & integration",
    skills: ["Node.js", "NestJS", "Express.js", "Python", "FastAPI", "REST APIs", "GraphQL", "Microservices", "Kafka", "WebSockets"]
  },
  {
    title: "Data",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Couchbase", "Redis", "Supabase vector storage"]
  },
  {
    title: "Cloud & platform",
    skills: ["GCP", "GKE", "Docker", "Kubernetes", "Helm", "Istio"]
  },
  {
    title: "Testing & delivery",
    skills: ["Jest", "Integration testing", "Frontend testing", "GitLab CI/CD", "Code review", "Incident response", "Release planning"]
  },
  {
    title: "AI & automation",
    skills: ["Claude Code", "MCP", "GitLab Duo", "LLM API integration", "OpenAI", "Gemini", "n8n"]
  }
];

const skillIcons = [Blocks, Network, Database, Cloud, Terminal, Sparkles];

const SkillsSection = () => (
  <section id="skills" className="resume-section" aria-labelledby="skills-title">
    <h2 id="skills-title">Technical Skills</h2>
    <div className="resume-grid skills-grid">
      {skillCategories.map(({ title, skills }, index) => {
        const Icon = skillIcons[index];
        return (
          <article key={title} className="resume-panel">
            <Icon className="panel-icon" size={22} aria-hidden="true" />
            <h3>{title}</h3>
            <ul className="skill-tags">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        );
      })}
    </div>
  </section>
);

export default SkillsSection;
