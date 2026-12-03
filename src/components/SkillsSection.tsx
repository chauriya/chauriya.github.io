import { Blocks, Cloud, Database, Network, Sparkles, Terminal } from "lucide-react";

const skillCategories = [
  {
    title: "Languages & runtime",
    skills: [
      "JavaScript",
      "TypeScript",
      "Node.js"
    ]
  },
  {
    title: "Frameworks",
    skills: [
      "NestJS",
      "Express.js",
      "React",
      "Vue",
      "Next.js"
    ]
  },
  {
    title: "AI & automation",
    skills: [
      "Claude Code",
      "MCP",
      "GitLab Duo",
      "LLM API integration",
      "Grok",
      "OpenAI",
      "Gemini",
      "n8n"
    ]
  },
  {
    title: "Data",
    skills: [
      "Supabase Vector Database",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis"
    ]
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "GCP",
      "Azure",
      "Docker",
      "Kubernetes",
      "Helm",
      "CI/CD",
      "GitLab"
    ]
  },
  {
    title: "Architecture & practices",
    skills: [
      "Microservices",
      "REST APIs",
      "GraphQL",
      "Jest",
      "Playwright",
      "Automated testing",
      "Code review",
      "Agile/Scrum"
    ]
  }
];

const skillIcons = [Terminal, Blocks, Sparkles, Database, Cloud, Network];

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
