import { focusGroups } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Toolkit() {
  return (
    <section className="toolkit section-shell" id="toolkit">
      <SectionHeading>03 / MY TOOLKIT</SectionHeading>
      <div className="toolkit-grid">
        <div>
          <h2>
            Areas of
            <br />
            <span className="serif-word">focus.</span>
          </h2>
          <p className="toolkit-copy">My current academic interests and complementary areas of study.</p>
        </div>
        <div className="tool-groups">
          {focusGroups.map((group) => (
            <div className="tool-group" key={group.label}>
              <span className="tool-label">{group.label}</span>
              <div className="tool-tags">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
