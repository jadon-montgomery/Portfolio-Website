import React, { useEffect, useRef, useState } from "react";
import Section from "../../../components/Section";
import CallToActionButton from "./CallToActionButton";
import SocialLinks from "./SocialLinks";
import { motion } from "framer-motion";
import { fadeIn } from "../../../animationVariants";
import NavigationTracker from "./NavigationTracker";
import TerminalIntro from "./TerminalIntro";
import DownloadResumeButton from "./DownloadResumeButton";
import { useScramble } from "use-scramble";
import { useLocation, useNavigate } from "react-router-dom";

const Hero = () => {
  const fadeInDelay = 0.3;
  let subtitleCursor = 0;
  const fadeInModerateDelay = 1.5;
  const [activeSection, setActiveSection] = useState(0);
  const navigationOffsetY = 600;
  const [subtitleText, setSubtitleText] = useState("");
  const subtitleList = ["Full-Stack Developer", "Content Creator"];

  //Intro Animation Control
  const [isHeaderAnimating, setIsHeaderAnimating] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);
  const [isIntroPlaying, setIsIntroPlaying] = useState(true);
  const [showHeading, setShowHeading] = useState(true);
  const [isIntroFinished, setIsIntroFinished] = useState(
    isLargeScreen && !isIntroPlaying,
  );
  const location = useLocation();
  const navigate = useNavigate();
  const [shouldLockScroll, setShouldLockScroll] = useState(true);

  useEffect(() => {
    if (isIntroFinished) {
      setShouldLockScroll(false);
      document.body.style.overflow = "";
    }
  }, [isIntroFinished]);

  useEffect(() => {
    setShowHeading(isHeaderAnimating || !isLargeScreen);
  }, [isHeaderAnimating]);

  useEffect(() => {
    if (!isLargeScreen) return;

    window.history.scrollRestoration = "manual";

    if (location.hash) {
      //Brings user back to "/" (home)
      navigate(location.pathname, { replace: true });
    }
    window.scrollTo(0, 0);
    if (isLargeScreen) document.body.style.overflow = "hidden";
  }, []);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      const aboutSectionTop =
        document.querySelector("#about").getBoundingClientRect().top +
        window.scrollY;
      const projectSectionTop =
        document.querySelector("#projects").getBoundingClientRect().top +
        window.scrollY;
      const stackSectionTop =
        document.querySelector("#stack").getBoundingClientRect().top +
        window.scrollY;

      if (window.scrollY >= projectSectionTop - navigationOffsetY) {
        setActiveSection(1);
        if (window.scrollY >= aboutSectionTop - navigationOffsetY) {
          setActiveSection(2);
        }
        if (window.scrollY >= stackSectionTop - navigationOffsetY) {
          setActiveSection(3);
        }
      } else {
        setActiveSection(0);
      }
    });
  }, []);

  const { ref: refSubtitle, replay: replaySubtitle } = useScramble({
    playOnMount: false,
    overflow: false,
    text: subtitleText,
    speed: 0.5,
    step: 1,
  });

  const enableSubtitle = () => {
    playSubtitle();
    const interval = setInterval(playSubtitle, 5000);
  };

  const playSubtitle = () => {
    if (subtitleCursor > subtitleList.length - 1) {
      subtitleCursor = 0;
      setSubtitleText(subtitleList[subtitleCursor]);
    } else {
      setSubtitleText(subtitleList[subtitleCursor]);
    }

    subtitleCursor++;
  };

  return (
    <div className="relative overflow-hidden">
      <NavigationTracker activeIndex={activeSection} />
      {/* Intro overlay: sits above the header (z-50) and nav tracker (z-50); only the terminal (z-70) is above it */}
      <div
        onTransitionEnd={() => isHeaderAnimating && setIsIntroFinished(true)}
        className={`${isHeaderAnimating ? "opacity-0 absolute pointer-events-none" : "opacity-100 fixed"} ${!isLargeScreen ? "hidden" : ""} z-60 transition duration-2000 bg-black w-screen h-screen`}
      />

      <video
        autoPlay
        loop
        playsInline
        muted
        className="object-cover w-full h-screen absolute z-1"
        src="/JDevHomePreview.mp4"
      />
      <div className="z-2 w-screen h-screen absolute bg-linear-to-b   from-home-bg-primary/70 via-home-bg-primary/30 to-home-bg-primary" />

      {/* No z-index here on purpose: a z-index would trap the terminal below the intro overlay */}
      <div className="flex relative flex-col justify-center items-center">
        <Section className=" flex justify-center relative items-center w-screen h-screen">
          <div className="justify-center absolute bottom-0 mb-12 flex w-full h-full  lg:h-2/12 items-center">
            <TerminalIntro
              onIntroComplete={() => {
                setIsHeaderAnimating(true);
              }}
              isLargeScreen={isLargeScreen}
              isIntroFinished={isIntroFinished}
            />
            <div className="lg:w-2/4 hidden h-full" />
            <div className="relative z-20 flex flex-col justify-center items-center lg:w-1/2  ">
              <div className="flex flex-col items-center justify-center gap-2">
                <motion.div
                  variants={fadeIn(fadeInModerateDelay, "up")}
                  initial="hidden"
                  whileInView={showHeading ? "show" : ""}
                  viewport={{ once: true, amount: 0.5 }}
                  onAnimationStart={() => {
                    if (isHeaderAnimating && isLargeScreen) {
                      document.body.style.overflow = "";
                      enableSubtitle();
                    }
                  }}
                  onAnimationComplete={!isLargeScreen ? enableSubtitle : ""}
                >
                  <h1 className="text-white tracking-widest font-primary text-5xl! md:text-7xl! lg:text-5xl!  text-center font-black! w-fit!">
                    Jadon Montgomery
                  </h1>
                </motion.div>

                <motion.div
                  variants={fadeIn(fadeInModerateDelay, "up")}
                  whileInView={"show"}
                  initial="hidden"
                  viewport={{ once: true, amount: 0 }}
                >
                  <h2
                    ref={refSubtitle}
                    className="text-white font-primary tracking-widest! text-[1.3rem] sm:text-[1.6rem] font-extralight! text-center w-[32ch]"
                  ></h2>
                </motion.div>

                <motion.div
                  variants={fadeIn(fadeInModerateDelay + 2, "up")}
                  whileInView={showHeading ? "show" : ""}
                  initial="hidden"
                  viewport={{ once: true }}
                >
                  <DownloadResumeButton />
                </motion.div>
              </div>
            </div>
          </div>
          <div className="h-full w-full flex items-center justify-center pt-20">
            <div className="w-full h-full container flex justify-center">
              <div className="lg:gap-12 w-screen flex flex-col xl:flex-row justify-center items-center mx-6"></div>
            </div>
          </div>
        </Section>
        {/* <div className="h-0.5 w-full bg-white  "></div> */}
      </div>
    </div>
  );
};

export default Hero;
