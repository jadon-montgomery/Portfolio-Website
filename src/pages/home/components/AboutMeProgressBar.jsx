import { useEffect } from "react";
import { useAboutMeContext } from "./AboutMeContext";
import { aboutMeCaptions } from "../../../constants/aboutMeData.json";

const AboutMeProgressBar = ({ slides }) => {
  const { activeSlide } = useAboutMeContext();

  useEffect(() => {
    console.log(activeSlide);
  }, [activeSlide]);
  return (
    <div className="mt-6 flex items-center justify-center w-[70%] h-25">
      <div class="about-progress-track">
        <div class="about-progress" id="progress" />

        {slides.map((slide, index) => {
          return (
            <div
              key={index}
              class={`about-progress-circle ${activeSlide === index ? "active" : ""}`}
            >
              <div class="about-progress-caption w-[20ch] tracking-wider text-center">
                {aboutMeCaptions[index]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default AboutMeProgressBar;
