import React from "react";
import Section from "./Section";
import ProjectContainer from "./ProjectContainer";
import { motion } from "framer-motion";
import { fadeIn } from "../../AnimationStates";
import { div } from "framer-motion/client";

const Projects = () => {
  let hideTextBorder = window.scrollY >= 2000;
  const [hideProjectsHeading, setHideProjectsHeading] = React.useState(false);

  window.addEventListener("scroll", () => {
    hideTextBorder = window.scrollY >= 2000;
    if (hideTextBorder) {
      console.log("HIDE");
      setHideProjectsHeading(true);
    } else {
      setHideProjectsHeading(false);
    }
  });
  return (
    <div
      id="projects"
      className=" relative overflow-hidden z-0 flex flex-col h-fit items-center justify-center pt-16 bg-cover"
    >
      <h1 className="text-home-text-primary mt-16 text-center xl:text-start md:tracking-normal font-Tertiary text-9xl w-[16ch] md:w-fit md:text-5xl font-extralight! z-10">
        What I've been working on lately...
      </h1>

      <h1
        className={` md:absolute xl:fixed top-0 translate-x-200 translate-y-50 text-[24rem]! text-home-text-secondary/80! ${hideProjectsHeading ? "hidden!" : "block"}`}
      >
        PROJECTS
      </h1>

      <motion.div
        variants={fadeIn(0, "up", 0.8)}
        whileInView={"show"}
        initial="hidden"
        viewport={{ once: true, amount: 0 }}
        className="mt-24 mb-24 no-scrollbar w-full overflow-y-scroll w-screen h-[50rem] lg:px-48 "
      >
        <div className="w-full h-fit flex flex-col  xl:grid xl:grid-cols-2 xl:grid-rows-2 justify-center xl:items-center gap-6 lg:gap-16">
          <ProjectContainer
            extraClassNames={"col-span-2"}
            source="/ProjectRebirth.png"
            altText="Rebirth Title Image"
            description="An experimental rhythm game crafted with Qt and Miniaudio frameworks."
            projectTitle="Rebirth"
            btnUrl="/projectRebirth"
          />

          <ProjectContainer
            extraClassNames={"col-span-2"}
            source="/ProjectArchRide.png"
            altText="ArchRide Image"
            description="A class transportation planner for students at the University of Georgia"
            projectTitle="ArchRide"
            btnUrl="https://github.com/nandanpraveen/ArchRide"
          />

          <ProjectContainer
            source="/ProjectQuizzer.png"
            altText="Quizzer Image"
            description="A self-quizzing website produced with base JavaScript."
            projectTitle="Quizzer"
            btnUrl="https://github.com/The-Jay-Dev/Quizzer-Website"
          />

          <ProjectContainer
            source="/ProjectVChop.png"
            altText="VChop Image"
            description="Automatic video trimmer for content creators "
            projectTitle="VChop"
            btnUrl="https://github.com/jadon-montgomery/VChop"
          />

          <ProjectContainer
            source="/GodotTrajectoryLineScreen.png"
            altText="Trajectory Line Project Image"
            description="A trajectory line that predicts the player's jump path."
            projectTitle="Trajectory Line Engine"
            btnUrl="https://github.com/jadon-montgomery/2D-Trajectory-Line-GodotV4.3"
          />

          <ProjectContainer
            extraClassNames={"row-span-2"}
            source="/FileExplorerMainScreen.png"
            altText="File Explorer Project Image"
            description="A tool for automatic file renaming."
            projectTitle="File Sorter"
            btnUrl="https://github.com/jadon-montgomery/File-Sorter"
          />
        </div>
      </motion.div>

      <button></button>
      {/* </div> */}
    </div>
  );
};

export default Projects;
