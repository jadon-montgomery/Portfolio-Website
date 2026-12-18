import React, { useEffect, useState } from "react";
import Section from "../../../components/Section";
import SkillCard from "./SkillCard";
import { motion } from "framer-motion";
import { fadeIn } from "../../../animationVariants";
import { useScramble } from "use-scramble";
import AboutMeCarousel from "./AboutMeCarousel";
import AboutMeProgressBar from "./AboutMeProgressBar";
import { createContext } from "react";
import AboutMeContext from "./AboutMeContext";
import {
  slides,
  aboutMeText,
  aboutMeCaptions,
} from "../../../constants/aboutMeData.json";

const AboutMe = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState(0);
  const [bioText, setBioText] = useState("");
  const { ref } = useScramble({
    overflow: false,
    text: aboutMeCaptions[activeSlide],
    speed: 0.8,
  });

  function nextSlide() {
    if (activeSlide < slides.length - 1) {
      setPreviousSlide(activeSlide);
      setActiveSlide(activeSlide + 1);
    } else {
      setPreviousSlide(-1);
      setActiveSlide(0);
      setBioText(aboutMeCaptions[activeSlide]);
    }
  }

  function prevSlide() {
    if (activeSlide > 0) {
      setPreviousSlide(activeSlide);
      setActiveSlide(activeSlide - 1);
    } else {
      setPreviousSlide(activeSlide);
      setActiveSlide(0);
      setBioText(aboutMeCaptions[activeSlide]);
    }
  }

  const handleScroll = () => {
    const sectionTop =
      document.querySelector("#about").getBoundingClientRect().top +
      window.scrollY;
    if (window.scrollY >= sectionTop - 600) {
      window.removeEventListener("scroll", handleScroll);
      setBioText(aboutMeCaptions[activeSlide]);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
  }, []);
  return (
    <AboutMeContext.Provider
      value={{
        nextSlide,
        prevSlide,
        activeSlide,
        setActiveSlide,
        previousSlide,
        setPreviousSlide,
      }}
    >
      <div className="relative bg-home-bg-secondary z-40 w-full h-screen">
        <h1 className="absolute -translate-y-20 xl:block hidden left-0 text-[18rem]! text-home-background-text-alt! z-1">
          ABOUT
        </h1>
        <div
          id="about"
          className="flex justify-center items-center relative w-full h-screen"
        >
          <div className="flex flex-col w-[90%] h-fit justify-center items-center gap-6">
            {/* <!-- Carousel and AboutMe Text --> */}
            <Section
              className="flex justify-center min-h-fit! items-center w-full md:w-[90%] z-5"
            >
              <div className="xl:block hidden w-full h-[50%]">
                <AboutMeCarousel slides={slides} />
              </div>

              <div className="h-full w-full flex flex-col justify-center items-center gap-6 ">
                <motion.div
                  variants={fadeIn(0)}
                  whileInView={"show"}
                  initial="hidden"
                  viewport={{ once: true, amount: 0 }}
                >
                  <h1
                    ref={ref}
                    className="text-white font-secondary tracking-wider sm:!text-5xl text-center w-[12ch] sm:w-[24ch]"
                  ></h1>
                </motion.div>

                <motion.div
                  variants={fadeIn(1)}
                  whileInView={"show"}
                  initial="hidden"
                  viewport={{ once: true, amount: 0 }}
                >
                  {
                    <p className="text-center text-[1.1rem] sm:text-2xl! font-secondary md:text-[1.8rem]! xl:text-[1.1rem]! mt-7 text-white/90 text-pretty w-[30ch] sm:w-[40ch] lg:w-[50ch] font-light">
                      {aboutMeText[activeSlide]}
                    </p>
                  }
                </motion.div>
              </div>
            </Section>

            <AboutMeProgressBar slides={slides} />
          </div>
        </div>
      </div>
    </AboutMeContext.Provider>
  );
};

export default AboutMe;
