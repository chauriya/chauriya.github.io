import { Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import profileImage from "@/assets/Profile-2.jpeg";

const ResumeHeader = () => (
  <section id="top" className="resume-hero" aria-labelledby="hero-title">
    <div className="resume-shell hero-layout">
      <div className="hero-copy">
        <p className="eyebrow"><span aria-hidden="true" /> Senior Software Engineer</p>
        <h1 id="hero-title">Gaurav Satish<br /><span>Chauriya</span></h1>
        <p className="hero-subtitle">Frontend · Node.js / Python Backend · Full-Stack<br />AI-Driven Engineering</p>
        <div className="hero-actions">
          <a className="resume-button resume-button-primary" href="#experience">View experience</a>
          <a className="resume-button" href={`${import.meta.env.BASE_URL}Gaurav_Satish_Chauriya_Resume.pdf`} download>
            <Download size={17} aria-hidden="true" /> Download resume
          </a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <a href="https://github.com/chauriya" target="_blank" rel="noopener noreferrer">
            <Github size={17} aria-hidden="true" /> GitHub
          </a>
          <a href="https://linkedin.com/in/gaurav-chauriya/" target="_blank" rel="noopener noreferrer">
            <Linkedin size={17} aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>
      <div className="hero-portrait">
        <img src={profileImage} alt="Gaurav Satish Chauriya" width="1024" height="1536" fetchPriority="high" />
        <div className="portrait-caption">
          <span className="portrait-mark" aria-hidden="true">GC</span>
          <div><strong>Gaurav Satish Chauriya</strong><span>Senior &amp; Lead Engineering Experience</span></div>
        </div>
      </div>
    </div>
    <div className="resume-shell">
      <div className="hero-details">
        <span><strong>13+</strong> years of experience</span>
        <a href="mailto:chauriyagaurav@gmail.com"><Mail size={17} aria-hidden="true" /> chauriyagaurav@gmail.com</a>
        <a href="tel:+919579974439"><Phone size={17} aria-hidden="true" /> +91 95799 74439</a>
      </div>
    </div>
  </section>
);

export default ResumeHeader;
