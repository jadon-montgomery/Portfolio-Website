import { useAboutMeContext } from "./AboutMeContext";
import { aboutMeCaptions } from "../../../constants/aboutMeData.json";

const AboutMeProgressBar = ({ slides }) => {
  const { activeSlide, setActiveSlide } = useAboutMeContext();

  return (
    <div className="mt-6 flex items-center justify-center w-[85%] md:w-[70%] h-25">
      <div className="about-progress-track">
        <div
          className="about-progress"
          id="progress"
          style={{
            transform: `scaleX(${activeSlide / (slides.length - 1)})`,
          }}
        />

        {slides.map((slide, index) => {
          return (
            <button
              onClick={() => {
                setActiveSlide(index);
              }}
              key={index}
              className={`about-progress-circle ${activeSlide === index ? "active" : ""}`}
            >
              <div className="about-progress-caption w-[5ch]  md:w-[20ch] tracking-wider text-center">
                {aboutMeCaptions[index]}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default AboutMeProgressBar;
