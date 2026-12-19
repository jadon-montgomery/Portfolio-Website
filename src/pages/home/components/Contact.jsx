import React from "react";
import Section from "../../../components/Section";
import CallToActionButton from "./CallToActionButton";
import SocialLinks from "./SocialLinks";
const Contact = () => {
  return (
    <div
      id="contact"
      className="z-20 pt-8 pb-8 relative h-fit flex flex-col justify-center items-center rounded-t-xl bg-home-bg-secondary"
    >
      <div className="w-[80%] h-[40%] z-1 flex flex-col justify-center gap-6 items-center">
        <div className="w-[30ch] sm:w-[50ch] flex justify-center items-center">
          <div className="flex flex-col justify-center items-center gap-6">
            <h1 className="text-4xl! md:text-5xl! text-center md:text-left text-white font-primary">
              Let's connect!
            </h1>
            <p className="text-center">
              Feel free to reach out by email or social media and I’ll reply as
              soon as I can.
            </p>
          </div>
        </div>
        <div className="w-1/2 flex flex-col gap-6 justify-center items-center">
          <SocialLinks />

          <CallToActionButton label="Email Me"></CallToActionButton>
        </div>
      </div>
    </div>
  );
};

export default Contact;
