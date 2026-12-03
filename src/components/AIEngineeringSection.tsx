import { Sparkles } from "lucide-react";

const entries = [
  {
    heading: "Personal AI-powered application",
    details: [
      "Built a personal project bringing together practical AI engineering capabilities and integrations.",
      "Integrated LLM APIs/models including OpenAI and Gemini, based on the project’s use cases.",
      "Used Supabase as a vector database component and n8n to orchestrate AI-enabled workflows.",
      "Applied the same AI-assisted development approach used professionally, including Claude Code, MCP and task-specific skills."
    ]
  },
  {
    heading: "AI-assisted software delivery workflow",
    details: [
      "Use Claude Code with MCP and specialized skills to interpret Jira requirements, implement changes, create tests, perform local code reviews, and assist with Git commit and GitLab merge-request preparation.",
      "Use GitLab Duo as an additional review aid during merge-request workflows."
    ]
  }
];

const AIEngineeringSection = () => (
  <section id="ai-engineering" className="resume-section" aria-labelledby="ai-title">
    <h2 id="ai-title">AI Engineering &amp; Personal Project</h2>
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
