import { Sparkles } from "lucide-react";

const entries = [
  {
    heading: "Personal AI-powered application",
    details: [
      "Integrated OpenAI and Gemini models into a personal application.",
      "Used Supabase for vector storage and n8n to orchestrate workflows."
    ]
  },
  {
    heading: "AI-assisted software delivery workflow",
    details: [
      "Use Claude Code with MCP and task-specific skills to turn Jira requirements into code changes, draft tests, and review changes locally.",
      "Use GitLab Duo to assist with merge request reviews."
    ]
  }
];

const AIEngineeringSection = () => (
  <section id="ai-engineering" className="resume-section" aria-labelledby="ai-title">
    <h2 id="ai-title">AI-Driven Engineering</h2>
    <div className="resume-grid">
      {entries.map(({ heading, details }) => (
        <article key={heading} className="resume-panel ai-panel">
          <Sparkles className="panel-icon" size={22} aria-hidden="true" />
          <h3>{heading}</h3>
          <ul className="resume-list">
            {details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default AIEngineeringSection;
