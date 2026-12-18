import { react, useEffect, useContext } from "react";
import useAboutMeContext from "./AboutMeContext";
import { aboutMeCaptions } from "../../constants/aboutMeData.json";

const AboutProgressBar = ({ slides }) => {
  const { carouselCursor } = useContext(useAboutMeContext);

  useEffect(() => {
    console.log(carouselCursor);
  }, [carouselCursor]);
  return (
    <div className="mt-6 flex items-center justify-center w-[70%] h-25">
      <div class="progress-container">
        <div class="progress" id="progress" />

        {slides.map((slide, index) => {
          return (
            <div
              key={index}
              class={`progress-circle ${carouselCursor === index ? "active" : ""}`}
            >
              <div class="progress-caption w-[20ch] font-tertiary! tracking-wider text-center">
                {aboutMeCaptions[index]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default AboutProgressBar;
