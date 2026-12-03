import { Card } from "@/components/ui/card";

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
  <section className="bg-gradient-secondary py-16">
    <div className="container mx-auto max-w-4xl px-4">
      <h2 className="mb-8 text-center text-3xl font-bold text-primary">AI Engineering &amp; Personal Project</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {entries.map(({ heading, details }) => (
          <Card key={heading} className="break-inside-avoid p-6 shadow-soft">
            <h3 className="text-lg font-semibold text-primary">{heading}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              {details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default AIEngineeringSection;
