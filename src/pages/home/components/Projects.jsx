import React, { useEffect, useRef, useState } from "react";
import Section from "../../../components/Section";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";
import { fadeIn } from "../../../animationVariants";
import { useInView } from "framer-motion";

const Projects = () => {
  const [hideProjectsHeading, setHideProjectsHeading] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef);
  const [isSmallScreen, setIsSmallScreen] = useState( window.innerWidth < 1024);

  useEffect(() => {
    if (window.innerWidth < 1024) setIsSmallScreen(true);
    else setIsSmallScreen(false);
  }, [window.innerWidth]);

  useEffect(() => {
    if (!isInView || isSmallScreen) {
      setHideProjectsHeading(true);
    } else {
      setHideProjectsHeading(false);
    }
  }, [isInView]);

  return (
    <div
      ref={sectionRef}
      id="projects"
      className="relative z-0 flex flex-col h-fit items-center justify-center pt-16"
    >
      <h1 className="text-white text-4xl! md:text-5xl! mt-16 text-center xl:text-start font-primary w-[16ch] md:w-fit font-extralight! z-10">
        What I've been working on lately...
      </h1>

      <h1
        className={` absolute xl:fixed top-0 translate-x-200 translate-y-50 text-[24rem]! text-home-background-text/80! ${hideProjectsHeading ? "hidden!" : ""}`}
      >
        PROJECTS
      </h1>

      <motion.div
        variants={fadeIn(0, "up", 0.8)}
        whileInView={"show"}
        initial="hidden"
        viewport={{ once: true, amount: 0 }}
        className="mt-24 mb-24 flex items-center justify-center no-scrollbar w-full h-fit md:px-48 sm:px-24 "
      >
        <div className="w-[70%] md:w-full h-fit flex flex-col  xl:grid xl:grid-cols-2 xl:grid-rows-2 justify-center xl:items-center gap-6 lg:gap-16">
          <ProjectCard
            className="col-span-2"
            imageSrc="/ProjectRebirth.png"
            imageAlt="Rebirth Title Image"
            description="An experimental rhythm game crafted with Qt and Miniaudio frameworks"
            title="Rebirth"
            href="/projectRebirth"
          />

          <ProjectCard
            className="col-span-2"
            imageSrc="/ProjectArchRide.png"
            imageAlt="ArchRide Image"
            description="A class transportation planner for students at the University of Georgia"
            title="ArchRide"
            href="https://github.com/nandanpraveen/ArchRide"
          />

          <ProjectCard
            imageSrc="/ProjectQuizzer.png"
            imageAlt="Quizzer Image"
            description="A self-quizzing website produced with base JavaScript"
            title="Quizzer"
            href="https://github.com/The-Jay-Dev/Quizzer-Website"
          />

          <ProjectCard
            imageSrc="/ProjectVChop.png"
            imageAlt="VChop Image"
            description="Automatic video trimmer for content creators "
            title="VChop"
            href="https://github.com/jadon-montgomery/VChop"
          />

          <ProjectCard
            imageSrc="/Project2DPlatformerEngine.png"
            imageAlt="2D Platformer Engine Project Image"
            description="A Mario-physics inspired custom platformer engine"
            title="2D Platformer Engine"
            href="https://github.com/jadon-montgomery/2D-Platformer-Engine"
          />

          <ProjectCard
            imageSrc="/GodotTrajectoryLineScreen.png"
            imageAlt="Trajectory Line Project Image"
            description="A trajectory line that predicts the player's jump path"
            title="Trajectory Line"
            href="https://github.com/jadon-montgomery/2D-Trajectory-Line-GodotV4.3"
          />

          <ProjectCard
            className="row-span-2"
            imageSrc="/FileExplorerMainScreen.png"
            imageAlt="File Explorer Project Image"
            description="A tool for automatic file renaming"
            title="File Sorter"
            href="https://github.com/jadon-montgomery/File-Sorter"
          />
        </div>
      </motion.div>

      <button></button>
      {/* </div> */}
    </div>
  );
};

export default Projects;
