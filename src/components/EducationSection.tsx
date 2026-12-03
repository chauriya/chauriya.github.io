import { GraduationCap } from "lucide-react";

const education = [
  { degree: "Master of Computer Applications (MCA)", period: "August 2010 – May 2013" },
  { degree: "Bachelor of Computer Applications (BCA)", period: "August 2007 – 2010" }
];

const EducationSection = () => (
  <section id="education" className="resume-section" aria-labelledby="education-title">
    <h2 id="education-title">Education</h2>
    <div className="resume-grid">
      {education.map(({ degree, period }) => (
        <article key={degree} className="resume-panel education-panel">
          <GraduationCap className="panel-icon" size={24} aria-hidden="true" />
          <div>
            <h3>{degree}</h3>
            <p>Nagpur University</p>
            <p className="resume-date">{period}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default EducationSection;
