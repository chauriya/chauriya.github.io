import { Card } from "@/components/ui/card";

const entries = [
  {
    heading: "LivePerson Inc.",
    role: "SDE III",
    period: "December 2023 – Present",
    details: [
      "Develop and maintain full-stack services and applications using Node.js, Nest.js and modern JavaScript frameworks, contributing across implementation, testing, review, deployment and production/service maintenance.",
      "Write and maintain automated test cases, participate in code reviews, and promote maintainable engineering practices and code quality.",
      "Mentor junior engineers, collaborate with team members and stakeholders, and contribute to sprint ceremonies and delivery planning.",
      "Apply AI-assisted software engineering workflows using Claude Code, MCP and task-specific skills: translate Jira descriptions into implementation, generate test cases, conduct local code reviews, and assist with commit and GitLab merge-request creation.",
      "Use GitLab Duo to support merge-request code reviews and strengthen review coverage.",
      "Work with containerized and cloud-native environments, including Docker, Kubernetes and Helm, with exposure to GCP and Azure."
    ]
  },
  {
    heading: "Digit88 Technologies",
    role: "",
    period: "September 2021 – December 2023",
    details: [
      "Led the development and enhancement of enterprise-grade applications using Node.js and modern JavaScript frameworks, contributing to scalable backend services and frontend application capabilities.",
      "Designed, developed and maintained microservices-based applications, focusing on maintainability, scalability and reliable service integration.",
      "Contributed to technical design decisions, implementation planning and engineering best practices across the development lifecycle.",
      "Conducted code reviews, provided technical guidance to team members and promoted clean coding standards and software quality.",
      "Collaborated with cross-functional stakeholders to translate business requirements into technical solutions and deliver production-ready features.",
      "Contributed to automated testing, deployment activities and ongoing application maintenance to ensure reliable software delivery."
    ]
  },
  {
    heading: "Capita India",
    role: "",
    period: "October 2017 – September 2021",
    details: [
      "Contributed to enterprise web application delivery using JavaScript, React, Next.js and Node.js, with cloud services and API-driven architectures.",
      "Worked on modular frontend architecture, multi-tenant applications, authentication and authorization integrations, and GraphQL/API layers.",
      "Contributed to real-time and event-driven application capabilities, performance optimization, and maintainable frontend/backend solutions."
    ]
  },
  {
    heading: "Cuelogic Technologies Pvt. Ltd.",
    role: "",
    period: "August 2016 – October 2017",
    details: [
      "Designed and developed Node.js-based microservices for a sophisticated customer data collection and analytics platform serving a major hotel booking company.",
      "Built backend services to collect and process customer interaction data, enabling deeper insights into customer behaviour and transaction patterns.",
      "Leveraged WebRTC and browser fingerprinting techniques to capture customer interaction signals and generate detailed behavioural analytics.",
      "Developed backend components to track customer transactions and support data-driven analysis of customer journeys.",
      "Focused on building scalable, modular microservices to support data collection and analytics requirements."
    ]
  },
  {
    heading: "DrmHope Software",
    role: "",
    period: "May 2013 – May 2016",
    details: [
      "Contributed to the design and development of a Hospital Management System (HMS) from the ground up, participating in building core application functionality.",
      "Developed multiple inpatient and ambulatory care modules, including patient registration, laboratory management and radiology test recording.",
      "Contributed to building an integrated healthcare application supporting patient information management and clinical operational workflows."
    ]
  }
];

const ExperienceSection = () => (
  <section className="py-16">
    <div className="container mx-auto max-w-4xl px-4">
      <h2 className="mb-8 text-center text-3xl font-bold text-primary">Professional Experience</h2>
      <div className="grid gap-6">
        {entries.map(({ heading, role, period, details }) => (
          <Card key={heading} className="break-inside-avoid p-6 shadow-soft">
            <h3 className="text-lg font-semibold text-primary">{heading}</h3>
            {role && <p className="font-medium text-foreground">{role}</p>}
            <p className="text-sm text-muted-foreground">{period}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              {details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
