import React from "react";
import SkillContainer from "./SkillContainer";
import { motion } from "framer-motion";
import { fadeIn } from "../../AnimationStates";

const Skills = () => {
  let hideTextBorder = window.scrollY > 2000;
  const [hideSkillsHeading, setHideSkillsHeading] = React.useState(false);

  window.addEventListener("scroll", () => {
    hideTextBorder = window.scrollY < 2000;
    if (hideTextBorder) {
      setHideSkillsHeading(true);
    } else {
      setHideSkillsHeading(false);
    }

    // console.log(window.scrollY, hideTextBorder);
  });
  return (
    <div
      id="skills"
      className="z-10 flex relative overflow-hidden flex-col pattern-dots justify-center items-center  "
    >
      <h1 className=" pt-16 lg:pb-4 md:text-start text-center md:tracking-wider font-tertiary text-9xl sm:text-5xl! w-[12ch] font-extralight! z-1">
        My Skills
      </h1>
      <h1
        id="skills-heading"
        className={`${hideSkillsHeading ? "hidden!" : "block"} absolute translate-y-100 translate-x-40 top-0 xl:block xl:fixed hidden left-1/2 text-[24rem]! text-home-text-secondary/80!`}
      >
        Stack
      </h1>
      <motion.div
        variants={fadeIn(0.4, "up", 0.6)}
        whileInView={"show"}
        initial="hidden"
        viewport={{ once: true, amount: 0 }}
        className="z-10"
      >
        <div className="flex justify-center items-center h-fit scale-90 pt-2 pb-24">
          <div className=" mt-2 mb-16 flex flex-col md:grid md:grid-cols-6 md:grid-rows-2 justify-center items-center h-fit md:gap-16 gap-16 xl:gap-32">
            <SkillContainer
              sourceLink="https://isocpp.org/"
              iconClass={"devicon-cplusplus-plain"}
            />
            <SkillContainer
              sourceLink="https://isocpp.org/"
              iconClass={"devicon-javascript-plain"}
            />

            <SkillContainer
              sourceLink="https://www.adobe.com/products/photoshop.html?promoid=RBS7NL7F&mv=other"
              iconClass={"devicon-typescript-plain"}
            />
            <SkillContainer
              sourceLink="https://en.wikipedia.org/wiki/HTML"
              iconClass={"devicon-html5-plain"}
            />

            <SkillContainer
              sourceLink="https://nodejs.org/en"
              iconClass={"devicon-nodejs-plain"}
            />
            <SkillContainer
              sourceLink="https://www.adobe.com/products/photoshop.html?promoid=RBS7NL7F&mv=other"
              iconClass={"devicon-supabase-plain"}
            />
            <SkillContainer
              sourceLink="https://www.qt.io/"
              iconClass={"devicon-qt-original"}
            />

            <SkillContainer
              sourceLink="https://react.dev/"
              iconClass={"devicon-react-original"}
            />

            <SkillContainer
              sourceLink="https://tailwindcss.com/"
              iconClass={"devicon-tailwindcss-original"}
            />
            <SkillContainer
              sourceLink="https://godotengine.org/"
              iconClass={"devicon-godot-plain-wordmark"}
            />

            <SkillContainer
              sourceLink="https://www.adobe.com/products/photoshop.html?promoid=RBS7NL7F&mv=other"
              iconClass={"devicon-photoshop-plain"}
            />
            <SkillContainer
              sourceLink="https://www.adobe.com/products/photoshop.html?promoid=RBS7NL7F&mv=other"
              iconClass={"devicon-premierepro-plain"}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Skills;
