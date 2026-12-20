import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAboutMeContext } from "./AboutMeContext";
const AboutMeCarousel = ({ slides }) => {
  const [transitionDirection, setTransitionDirection] = useState("right");
  const {
    nextSlide,
    prevSlide,
    activeSlide,
    setActiveSlide,
    previousSlide,
    setPreviousSlide,
  } = useAboutMeContext();

  const goPrev = () => {
    setTransitionDirection("left");
    prevSlide();
  };

  const goNext = () => {
    setTransitionDirection("right");
    nextSlide();
  };

  const slideVariants = {
    enter: (direction) => ({ x: direction === "right" ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction === "right" ? -80 : 80, opacity: 0 }),
  };

  return (
    <div className="relative scale-[80%] xl:scale-[100%] overflow-hidden flex items-center w-[36rem] h-96 hover:drop-shadow-sm transition hover:scale-[100.8%]">
      <BsArrowLeftCircleFill
        className="carousel-arrow carousel-arrow-left cursor-pointer z-20"
        onClick={goPrev}
      />

      {/*AnimatePresence custom is for exiting */}
      <AnimatePresence initial={false} custom={transitionDirection}>
        <motion.div
          key={activeSlide}
          variants={slideVariants}
          //motion.div custom is for entering
          custom={transitionDirection}
          initial="enter"
          animate="center"
          exit="exit"
          viewport={{ once: true, amount: 0.8 }}
          className={`absolute inset-0 z-10`}
          onClick={goNext}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <img
            src={slides[activeSlide].src}
            alt={slides[activeSlide].alt}
            className={`w-full h-full object-cover rounded-2xl `}
          />
        </motion.div>
      </AnimatePresence>

      <BsArrowRightCircleFill
        className="carousel-arrow carousel-arrow-right cursor-pointer z-20"
        onClick={goNext}
      />

      {/*UNUSED*/}
      {/* <span className="carousel-indicators">
        {slides.map((_, index) => {
          return (
            <button
            key={index}
            onClick={null}
            className={`carousel-indicator z-20 transition ${activeSlide === index ? "scale-[120%] bg-home-accent-primary!" : ""}`}
            ></button>
            );
            })}
            </span> */}
    </div>
  );
};

export default AboutMeCarousel;
