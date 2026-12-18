import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import NoteTypes from "./components/NoteTypes";
import Footer from "./components/Footer";
import MemoryStates from "./components/MemoryStates";
import About from "./components/About";
import DownloadSection from "./components/DownloadSection";

const ProjectRebirth = () => {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <NoteTypes />
      <MemoryStates />
      <DownloadSection />
      <Footer />
    </div>
  );
};

export default ProjectRebirth;
