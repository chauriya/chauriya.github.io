import { Card } from "@/components/ui/card";

const coreStrengths = [
  {
    title: "Engineering leadership",
    description: "Technical guidance, code reviews, mentoring, sprint ceremonies"
  },
  {
    title: "Backend & APIs",
    description: "Node.js, NestJS, Express.js, REST, GraphQL, microservices"
  },
  {
    title: "Frontend",
    description: "JavaScript, TypeScript, React, Vue"
  },
  {
    title: "AI-enabled engineering",
    description: "Claude Code, MCP, task-specific skills, GitLab Duo, LLM integrations"
  },
  {
    title: "AI application building",
    description: "OpenAI, Gemini models; Supabase vector database; n8n workflows"
  },
  {
    title: "Cloud & platform",
    description: "GCP, Azure, Docker, Kubernetes, Helm"
  },
  {
    title: "Quality & delivery",
    description: "Jest, Playwright, automated testing, CI/CD, GitLab, deployment and service maintenance"
  }
];

const ProfileSection = () => (
  <section className="py-16">
    <div className="container mx-auto max-w-4xl px-4">
      <Card className="p-8 shadow-medium">
        <h2 className="mb-6 text-3xl font-bold text-primary">Professional Summary</h2>
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <p>Full-stack software engineer with 13+ years of experience building and maintaining web applications and backend services, with deep hands-on expertise in Node.js and the JavaScript ecosystem. Experienced across React, Vue, Next.js and NestJS, microservices, API development, cloud platforms and container orchestration.</p>
          <p>Combines practical engineering leadership—including code reviews, mentoring, testing, sprint participation and service operations—with AI-enabled software delivery.</p>
          <p>Uses Claude Code with MCP and task-specific skills to support Jira-driven implementation, test creation, local reviews and GitLab merge-request workflows, alongside GitLab Duo for merge-request reviews. Has also integrated LLM APIs/models, Supabase vector storage and n8n-based AI workflows in personal project work.</p>
        </div>
        <h3 className="mb-4 mt-8 text-xl font-semibold text-foreground">Core Strengths</h3>
        <dl className="grid gap-4 sm:grid-cols-2">
          {coreStrengths.map(({ title, description }) => (
            <div key={title}>
              <dt className="font-semibold text-foreground">{title}</dt>
              <dd className="text-sm text-muted-foreground">{description}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  </section>
);

export default ProfileSection;
