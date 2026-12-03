import { Building2 } from "lucide-react";

const currentRole = {
  company: "LivePerson Inc.",
  role: "SDE III",
  period: "December 2023 – Present",
  headline: "Building and operating full-stack services",
  story: "At LivePerson, I build and maintain services with Node.js and NestJS, taking changes from implementation and testing through deployment and production support. I mentor junior engineers and review code, and I use Claude Code and GitLab Duo to help write tests and review changes.",
  technologies: ["Node.js", "NestJS", "Kubernetes", "Claude Code"]
};

const previousRoles = [
  {
    company: "Digit88 Technologies",
    period: "September 2021 – December 2023",
    headline: "Turning business requirements into features",
    story: "I led development on enterprise applications, building Node.js microservices and improving frontend features. I worked with stakeholders to shape the technical approach and helped the team carry changes through code review, testing, and deployment."
  },
  {
    company: "Capita India",
    period: "October 2017 – September 2021",
    headline: "Building web apps for multiple tenants",
    story: "I helped build enterprise web applications with React, Next.js, and Node.js. My work spanned modular frontend components, authentication and access control, GraphQL APIs, and real-time features."
  },
  {
    company: "Cuelogic Technologies Pvt. Ltd.",
    period: "August 2016 – October 2017",
    headline: "Making sense of the hotel booking journey",
    story: "I built Node.js microservices for a hotel booking analytics platform. The services collected and processed interaction and transaction data so the team could better understand how customers moved through the booking process."
  },
  {
    company: "DrmHope Software",
    period: "May 2013 – May 2016",
    headline: "Building software for hospital workflows",
    story: "I helped build a hospital management system from the ground up. I developed modules that supported patient registration, laboratory management, and radiology test recording across inpatient and outpatient care."
  }
];

const ExperienceSection = () => (
  <section id="experience" className="resume-section" aria-labelledby="experience-title">
    <h2 id="experience-title">Where I’ve Worked</h2>
    <article className="resume-panel experience-feature">
      <div>
        <span className="experience-current"><span aria-hidden="true" />Current role</span>
        <p className="experience-company">{currentRole.company}</p>
        <p className="experience-role">{currentRole.role}</p>
        <p className="resume-date">{currentRole.period}</p>
      </div>
      <div>
        <h3>{currentRole.headline}</h3>
        <p className="experience-story">{currentRole.story}</p>
        <ul className="skill-tags" aria-label="Technologies in my current role">
          {currentRole.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </article>
    <div className="resume-grid">
      {previousRoles.map(({ company, period, headline, story }) => (
        <article key={company} className="resume-panel">
          <div className="experience-card-meta">
            <p className="experience-company"><Building2 size={16} aria-hidden="true" />{company}</p>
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
