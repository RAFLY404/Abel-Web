import { contact } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-shell">
        <SectionHeading>04 / GET IN TOUCH</SectionHeading>
        <div className="contact-content">
          <div>
            <p className="eyebrow contact-eyebrow">HAVE AN IDEA OR AN OPPORTUNITY?</p>
            <h2>
              Let’s make
              <br />
              something <span className="serif-word">matter.</span>
            </h2>
          </div>
          <div className="contact-side">
            <p>I’m always happy to meet people who enjoy making thoughtful things. Say hello, share an idea, or tell me what you’re building.</p>
            <a className="contact-link" href={contact.emailHref}>
              {contact.emailLabel} <span aria-hidden="true">↗</span>
            </a>
            <div className="social-links">
              {contact.socialLinks.map((link) => (
                <a href={link.href} key={link.label}>{link.label} ↗</a>
              ))}
            </div>
          </div>
        </div>
        <div className="contact-bottom">
          <span>BASED IN INDONESIA · OPEN TO THE WORLD</span>
          <span>GOOD THINGS TAKE CURIOSITY <b aria-hidden="true">✳</b></span>
        </div>
      </div>
    </section>
  );
}
