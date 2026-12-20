import React, { useRef, useEffect, useState } from "react";
import StackCard from "./StackCard";
import { motion, useInView } from "framer-motion";
import { fadeIn } from "../../../animationVariants";

const Stack = () => {
  const [hideStackHeading, setHideStackHeading] = React.useState(true);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 1024);

  useEffect(() => {
    if (window.innerWidth < 1024) setIsSmallScreen(true);
    else setIsSmallScreen(false);
  }, [window.innerWidth]);

  useEffect(() => {
    if (!isInView || isSmallScreen) {
      setHideStackHeading(true);
    } else {
      setHideStackHeading(false);
    }
  }, [isInView]);

  return (
    <div
      id="stack"
      ref={sectionRef}
      className="z-10 flex relative overflow-hidden flex-col gap-16 md:gap-0 justify-center items-center"
    >
      <h1 className="pt-16 text-center md:tracking-wider font-primary text-4xl! md:text-5xl! w-[16ch] font-extralight! z-1">
        My Tech Stack
      </h1>
      <h1
        id="stack-heading"
        className={`${hideStackHeading ? "hidden!" : ""} absolute translate-y-20 translate-x-40 top-0 xl:block xl:fixed hidden left-1/2 text-[24rem]! text-home-background-text/80!`}
      >
        Stack
      </h1>
      <motion.div
        variants={fadeIn(0.3, "up", 0.6)}
        whileInView={"show"}
        initial="hidden"
        viewport={{ once: true, amount: 0 }}
        className="z-10"
      >
        <div className="flex justify-center items-center h-fit max-md:[zoom:0.65] md:scale-65 pt-2 pb-24">
          <div className=" mt-2 mb-16 grid md:grid-cols-6 grid-cols-2 md:grid-rows-2 justify-center items-center h-fit gap-16 xl:gap-32">
            <StackCard
              sourceLink="https://isocpp.org/"
              iconClass={"devicon-cplusplus-plain"}
            />
            <StackCard
              sourceLink="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
              iconClass={"devicon-javascript-plain"}
            />

            <StackCard
              sourceLink="https://www.typescriptlang.org/"
              iconClass={"devicon-typescript-plain"}
            />
            <StackCard
              sourceLink="https://en.wikipedia.org/wiki/HTML"
              iconClass={"devicon-html5-plain"}
            />

            <StackCard
              sourceLink="https://nodejs.org/en"
              iconClass={"devicon-nodejs-plain"}
            />
            <StackCard
              sourceLink="https://supabase.com/"
              iconClass={"devicon-supabase-plain"}
            />
            <StackCard
              sourceLink="https://www.qt.io/"
              iconClass={"devicon-qt-original"}
            />

            <StackCard
              sourceLink="https://react.dev/"
              iconClass={"devicon-react-original"}
            />

            <StackCard
              sourceLink="https://tailwindcss.com/"
              iconClass={"devicon-tailwindcss-original"}
            />
            <StackCard
              sourceLink="https://godotengine.org/"
              iconClass={"devicon-godot-plain-wordmark"}
            />

            <StackCard
              sourceLink="https://www.adobe.com/products/photoshop.html?promoid=RBS7NL7F&mv=other"
              iconClass={"devicon-photoshop-plain"}
            />
            <StackCard
              sourceLink="https://www.adobe.com/products/photoshop.html?promoid=RBS7NL7F&mv=other"
              iconClass={"devicon-premierepro-plain"}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Stack;
