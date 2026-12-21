import { Building2 } from "lucide-react";

const featuredRole = {
  company: "LivePerson Inc.",
  role: "SDE III",
  period: "December 2023 – December 2026",
  headline: "Enterprise applications and cloud delivery",
  highlights: [
    "Developed eight enterprise applications, including Syntrix in Vue and Data Transporter in React. Contributed to Data Transporter's Python worker and its FastAPI integration.",
    "Migrated six services to Kubernetes on GCP using Helm and Istio, and resolved production issues across applications and infrastructure.",
    "Supported biweekly releases across three production environments. Automated Syntrix integration tests in GitLab CI so each run could set up Couchbase on demand."
  ],
  technologies: ["React", "Vue.js", "TypeScript", "Python", "FastAPI", "Kubernetes", "GCP", "GitLab CI/CD"]
};

const previousRoles = [
  {
    company: "Digit88 Technologies",
    role: "Lead Software Development Engineer",
    period: "September 2021 – December 2023",
    headline: "Technical leadership and hands-on delivery",
    story: "I led development on enterprise applications while building frontend features and Node.js APIs and microservices. I translated business requirements into implementation plans, mentored engineers, and helped carry changes through review, testing, and release."
  },
  {
    company: "Capita India",
    role: "Senior Software Consultant",
    period: "October 2017 – September 2021",
    headline: "Building web apps for multiple tenants",
    story: "I built modular UI features and connected them to Node.js and GraphQL APIs. I also integrated authentication and access control for multiple tenants and contributed to real-time application features."
  },
  {
    company: "Cuelogic Technologies Pvt. Ltd.",
    role: "Senior Software Engineer",
    period: "August 2016 – October 2017",
    headline: "Making sense of the hotel booking journey",
    story: "I built Node.js microservices for a hotel booking analytics platform. The services collected and processed interaction and transaction data so the team could better understand how customers moved through the booking process."
  },
  {
    company: "DrmHope Software",
    role: "Software Developer",
    period: "May 2013 – May 2016",
    headline: "Building software for hospital workflows",
    story: "I helped build a hospital management system from the ground up, developing web interfaces and PHP/CakePHP functionality for registration, inpatient and outpatient care, laboratory management, and radiology."
  }
];

const ExperienceSection = () => (
  <section id="experience" className="resume-section" aria-labelledby="experience-title">
    <h2 id="experience-title">Where I’ve Worked</h2>
    <article className="resume-panel experience-feature">
      <div>
        <p className="experience-company">{featuredRole.company}</p>
        <p className="experience-role">{featuredRole.role}</p>
        <p className="resume-date">{featuredRole.period}</p>
      </div>
      <div>
        <h3>{featuredRole.headline}</h3>
        <ul className="resume-list">
          {featuredRole.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <ul className="skill-tags" aria-label="Technologies used at LivePerson">
          {featuredRole.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </article>
    <div className="resume-grid">
      {previousRoles.map(({ company, role, period, headline, story }) => (
        <article key={company} className="resume-panel">
          <div className="experience-card-meta">
            <p className="experience-company"><Building2 size={16} aria-hidden="true" />{company}</p>
            <p className="experience-role">{role}</p>
            <p className="resume-date">{period}</p>
          </div>
          <h3>{headline}</h3>
          <p className="experience-story">{story}</p>
        </article>
      ))}
    </div>
  </section>
);

export default ExperienceSection;
