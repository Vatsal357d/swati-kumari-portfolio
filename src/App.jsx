import { useEffect, useState } from "react";

import "./styles/global.css";

import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Awards from "./sections/Awards";
import Certifications from "./sections/Certifications";
import Experience from "./sections/Experience";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    setActive(id);

    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <Navbar
        active={active}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        scrollTo={scrollTo}
        scrolled={scrolled}
      />

      <Hero scrollTo={scrollTo} />

      <About />

      <Services scrollTo={scrollTo} />

      <Awards />

      <Certifications />

      <Experience />

      <Testimonials />

      <Contact />

      <Footer scrollTo={scrollTo} />
    </>
  );
}