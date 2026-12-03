import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
      "automated testing",
      "code review",
      "Agile/Scrum"
    ]
  }
];

const SkillsSection = () => {

  return (
    <section className="bg-gradient-secondary py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-primary">Technical Skills</h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <Card key={category.title} className="p-6 shadow-soft animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <h3 className="mb-4 text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
