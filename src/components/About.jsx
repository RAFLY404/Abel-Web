import { profile } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";

export default function About() {
  return (
    <section className="about section-shell" id="about">
      <SectionHeading>01 / A LITTLE ABOUT ME</SectionHeading>

      <div className="about-grid">
        <h2>
          Technology,
          <br />
          with <span className="serif-word">intention.</span>
        </h2>
        <div className="about-copy">
          {profile.biography.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a className="text-link" href="#contact">
            Let’s connect <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="values-row">
        {profile.strengths.map((strength, index) => (
          <div key={strength.title}>
            <span className="value-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{strength.title}</h3>
            <p>{strength.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
