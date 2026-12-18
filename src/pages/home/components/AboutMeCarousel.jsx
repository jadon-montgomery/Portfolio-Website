import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import { useEffect, useState, useRef } from "react";
import { fadeIn } from "../../../animationVariants";
import { motion } from "framer-motion";
import { useAboutMeContext } from "./AboutMeContext";
const AboutMeCarousel = ({ slides }) => {
  const {
    nextSlide,
    prevSlide,
    activeSlide,
    setActiveSlide,
    previousSlide,
    setPreviousSlide,
  } = useAboutMeContext();
  return (
    <div className="relative scale-[80%] xl:scale-[100%] overflow-hidden flex items-center w-[36rem] h-96 hover:drop-shadow-sm transition hover:scale-[100.8%]">
      <BsArrowLeftCircleFill
        className="carousel-arrow carousel-arrow-left cursor-pointer z-20"
        onClick={prevSlide}
      />

      {slides.map((slide, id) => {
        return (
          <motion.div
            key={id}
            variants={fadeIn(
              0,
              previousSlide < activeSlide ? "right" : "left",
              0.5,
            )}
            initial="hidden"
            animate={activeSlide === id ? "show" : "hidden"}
            viewport={{ once: true, amount: 0.8 }}
            className={`${activeSlide === id ? "" : "hidden"} z-10  h-full w-full`}
            onClick={nextSlide}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className={`w-full h-full object-cover rounded-2xl `}
            />
          </motion.div>
        );
      })}
      <BsArrowRightCircleFill
        className="carousel-arrow carousel-arrow-right cursor-pointer z-20"
        onClick={nextSlide}
      />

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
