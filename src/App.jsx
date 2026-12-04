import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import IntroStrip from "./components/IntroStrip.jsx";
import Projects from "./components/Projects.jsx";
import Toolkit from "./components/Toolkit.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <IntroStrip />
        <About />
        <Projects />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
