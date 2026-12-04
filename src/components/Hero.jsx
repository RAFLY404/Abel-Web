import { profile } from "../data/portfolio.js";

export default function Hero() {
  const { hero } = profile;

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <div className="availability">
          <span className="pulse" /> ALWAYS BUILDING &amp; LEARNING
        </div>
        <p className="eyebrow">{profile.role}</p>
        <h1>
          {hero.before}
          <br />
          an <span className="accent-word">{hero.accent}</span>
          <br />
          {hero.after}<span className="period">.</span>
        </h1>
        <p className="hero-description">{hero.description}</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">
            View selected work <span aria-hidden="true">↓</span>
          </a>
          <a className="text-link" href="#about">
            About me <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <figure className="portrait-placeholder">
        <div className="portrait-frame">
          <img className="portrait-image" src={profile.photo} alt={profile.photoAlt} />
        </div>
        <figcaption>
          <span>{profile.name.toUpperCase()} · COMPUTER SCIENCE</span>
          <span>{profile.university.toUpperCase()}</span>
        </figcaption>
      </figure>

      <div className="hero-index">
        <span>01 - 04</span>
        <span>SCROLL TO EXPLORE</span>
        <span className="down-arrow">↓</span>
      </div>
    </section>
  );
}
