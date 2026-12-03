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
  <section id="about" className="resume-section" aria-labelledby="about-title">
    <h2 id="about-title">About Me</h2>
    <div className="about-layout">
      <div className="about-copy">
        <p>Hi, I’m Gaurav. I’m a full-stack software engineer with over 13 years of experience building web applications and backend services. I do most of my work in the JavaScript ecosystem, from building APIs with Node.js to developing the interfaces that use them.</p>
        <p>I enjoy working through technical decisions with teammates, mentoring junior engineers, and making the code easier for the next person to pick up. At LivePerson, I get to follow that work all the way from implementation and testing to keeping services running in production.</p>
        <p>I’m also curious about where AI fits into everyday engineering. At work, I use tools like Claude Code to help write tests and review changes. In my own projects, I’ve experimented with connecting language models to data and automating workflows with Supabase and n8n.</p>
      </div>
      <div className="resume-panel strengths-panel">
        <h3>Core Strengths</h3>
        <dl>
          {coreStrengths.map(({ title, description }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default ProfileSection;
