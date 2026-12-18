import React, { useEffect } from "react";
import Section from "../../../components/Section";
import DownloadButton from "./DownloadButton";
import ReactPlayer from "react-player";
const Hero = () => {
  return (
    <div className="flex flex-col justify-center items-center h-auto w-screen">
      <Section className="min-w-screen mt-24 flex w-full flex-col justify-center items-center">
        <div className="absolute inset-0 bg-linear-to-b from-[#1a1a1a]/80 to-[#3b3b3b]/80 z-1" />

        <ReactPlayer
          id="bgVideo"
          className="z-0 absolute top-0 left-0 w-full h-full object-cover react-player"
          src="/RebirthDemo.mp4"
          playsInline={true}
          muted={true}
          loop={true}
          controls={false}
          playing={true}
          style={{
            width: "100%",
            height: "100%",
            "--controls": "none",
          }}
        ></ReactPlayer>

        <div className="w-full h-full flex flex-col justify-center items-center gap-24">
          <div className="w-[90%] sm:w-[80%] xl:w-[50%] h-full z-1 flex flex-col gap-6 justify-center items-center">
            <img
              id="fallbackImg"
              className="w-full h-full"
              src="/RebirthLogo.png"
              alt="Rebirth Logo"
            ></img>
          </div>

          <DownloadButton
            label="Download on Github"
            caption="Windows 64x"
          ></DownloadButton>
        </div>
      </Section>
      <div className="h-0.5 w-full bg-white z-3 "></div>
    </div>
  );
};

export default Hero;
