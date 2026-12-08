const coreStrengths = [
  {
    title: "Frontend engineering",
    description: "Built Vue workflows for Syntrix and React workflows for Data Transporter. Developed reusable UI components and connected multi-tenant features to backend APIs."
  },
  {
    title: "Backend engineering",
    description: "Built Node.js APIs and microservices and integrated GraphQL, authentication, and access control for multi-tenant applications. Migrated six services to Kubernetes on GCP and resolved production incidents."
  },
  {
    title: "Technical leadership",
    description: "Led hands-on development, mentored engineers, and worked with QA on testing and release readiness."
  }
];

const ProfileSection = () => (
  <section id="about" className="resume-section" aria-labelledby="about-title">
    <h2 id="about-title">About Me</h2>
    <div className="about-layout">
      <div className="about-copy">
        <p>I’m a senior software engineer with 13+ years of experience building enterprise web applications. I’ve led development teams while staying hands-on with React and Vue interfaces, Node.js services, and the integrations that connect them.</p>
        <p>At LivePerson, I developed eight applications spanning frontend workflows and service integrations. I also supported biweekly releases across three production environments and automated integration test runs in GitLab CI.</p>
        <p>I use AI tools to support implementation, testing, and code review. In personal projects, I’ve connected language models to application data and automated workflows.</p>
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
