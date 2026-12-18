import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import AboutMe from "./components/AboutMe";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Skills from "./components/Skills";

const JayDevPortfolio = () => {
  return (
    <>
      <div className="overflow-hidden ">
        <div className="fixed top-0 z-[-2] h-screen w-screen bg-home-bg-primary  bg-[radial-gradient(var(--color-home-bg-dots)_2px,transparent_2px)]  bg-[size:60px_60px]" />
        <Header />
        <div className="fixed -z-10 inset-0 backdrop-blur-sm" />
        <Hero />
        <Projects />
        <AboutMe />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default JayDevPortfolio;
