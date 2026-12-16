import { Features } from "tailwindcss";

import Header from "./main/components/Header";
import Hero from "./main/components/Hero";
import Projects from "./main/components/Projects";
import AboutMe from "./main/components/AboutMe";
import Footer from "./main/components/Footer";
import Contact from "./main/components/Contact";
import Skills from "./main/components/Skills";

const App = () => {
  return (
    <>
      <div className="overflow-hidden ">
        <div className="fixed top-0 z-[-2] h-screen w-screen bg-home-bg-primary  bg-[radial-gradient(var(--color-home-bg-dots)_2px,transparent_2px)]  bg-[size:80px_80px]" />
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

export default App;
