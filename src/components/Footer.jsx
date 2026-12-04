import { profile } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <a className="wordmark" href="#home" aria-label={`${profile.name}, back to top`}>
        {profile.wordmark}<span>.</span>
      </a>
      <span>DESIGNED &amp; BUILT WITH CARE</span>
      <a href="#home">BACK TO TOP ↑</a>
      <span>© {new Date().getFullYear()} {profile.name.toUpperCase()}</span>
    </footer>
  );
}
