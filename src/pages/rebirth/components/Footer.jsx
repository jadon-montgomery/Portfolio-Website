import React from "react";
import Section from "../../../components/Section";

const Footer = () => {
  return (
    <footer
      className="relative flex flex-col 
    bg-neutral-800
    text-gray-200
    items-center
    justify-center"
    >
      <div className="relative w-full">
        <div className="w-full flex items-center justify-center bg-neutral-700/40 py-4 px-4">
          <div className="w-[40%]  h-full flex items-center justify-center">
            <a href="#" className="flex items-center justify-center">
              <img
                className="w-[40%]"
                src="/RebirthLogo.png"
                alt="Rebirth Logo"
              ></img>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
