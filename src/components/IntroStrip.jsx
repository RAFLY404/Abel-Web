import { interestTopics } from "../data/portfolio.js";

export default function IntroStrip() {
  return (
    <section className="intro-strip" aria-label="Academic interests">
      <div className="strip-inner">
        {interestTopics.map((topic, index) => (
          <span className="strip-item" key={topic}>
            {index > 0 && <i aria-hidden="true">·</i>}
            {topic}
          </span>
        ))}
      </div>
    </section>
  );
}
