import React, { useEffect, useState } from "react";
import Section from "./Section";
import SkillContainer from "./SkillContainer";
import { motion } from "framer-motion";
import { fadeIn } from "../../AnimationStates";
import { useScramble } from "use-scramble";
import AboutMeCarousel from "./AboutMeCarousel";
import AboutMeProgressBar from "./AboutMeProgressBar";
import { createContext } from "react";
import AboutMeContext from "./AboutMeContext";
import {
  slides,
  aboutMeText,
  aboutMeCaptions,
} from "../../constants/aboutMeData.json";

const AboutMe = () => {
  const [carouselCursor, setCarouselCursor] = useState(0);
  const [carouselCursorPrev, setCarouselCursorPrev] = useState(0);
  const [bioText, setBioText] = useState("");
  const { ref } = useScramble({
    overflow: false,
    text: aboutMeCaptions[carouselCursor],
    speed: 0.8,
  });

  function nextSlide() {
    if (carouselCursor < slides.length - 1) {
      setCarouselCursorPrev(carouselCursor);
      setCarouselCursor(carouselCursor + 1);
    } else {
      setCarouselCursorPrev(-1);
      setCarouselCursor(0);
      setBioText(aboutMeCaptions[carouselCursor]);
    }
  }

  function prevSlide() {
    if (carouselCursor > 0) {
      setCarouselCursorPrev(carouselCursor);
      setCarouselCursor(carouselCursor - 1);
    } else {
      setCarouselCursorPrev(carouselCursor);
      setCarouselCursor(0);
      setBioText(aboutMeCaptions[carouselCursor]);
    }
  }

  const handleScroll = () => {
    const sectionTop =
      document.querySelector("#aboutMe").getBoundingClientRect().top +
      window.scrollY;
    if (window.scrollY >= sectionTop - 600) {
      window.removeEventListener("scroll", handleScroll);
      setBioText(aboutMeCaptions[carouselCursor]);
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
        carouselCursor,
        setCarouselCursor,
        carouselCursorPrev,
        setCarouselCursorPrev,
      }}
    >
      <div className="relative bg-home-bg-secondary bg-cover z-40 w-full h-screen">
        <h1 className="absolute -translate-y-20 xl:block hidden left-0 text-[18rem]! text-home-text-tertiary! z-1">
          ABOUT
        </h1>
        <div
          id="aboutMe"
          className="flex justify-center items-center relative y w-full h-screen"
        >
          <div className="flex flex-col w-[90%] h-fit justify-center items-center gap-6">
            {/* <!-- Carousel and AboutMe Text --> */}
            <Section
              id="aboutMe"
              className="xl:gap-24 flex justify-center min-h-fit! items-center w-full md:w-[90%] xl:w-[90%] z-5"
            >
              <div className="xl:block hidden w-full h-[50%]">
                <AboutMeCarousel
                  slides={slides}
                  className="hidden w-full h-full md:block pt-48 pb-48 rounded"
                />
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
                    className="text-white font-secondary text-3xl xl:text-7xl tracking-wider sm:!text-5xl text-center font-bold! w-[12ch] sm:w-[24ch]"
                  ></h1>
                </motion.div>

                <motion.div
                  variants={fadeIn(1)}
                  whileInView={"show"}
                  initial="hidden"
                  viewport={{ once: true, amount: 0 }}
                >
                  {
                    <p className="text-center text-[1.1rem] sm:text-2xl! sm:text-center  font-secondary  md:text-[1.8rem]! xl:text-[1.1rem]! mt-7  text-white/90 text-pretty w-[30ch] sm:w-[40ch] lg:w-[50ch] xl:w-[50ch] font-light ">
                      {aboutMeText[carouselCursor]}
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
