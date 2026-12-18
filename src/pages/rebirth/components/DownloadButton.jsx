import React from "react";

const DownloadButton = ({ label, caption }) => {
  return (
    <div>
      <a
        href="https://github.com/The-Jay-Dev/Rebirth"
        className="scale-90 sm:scale-105 md:scale-120 lg:scale-100 text-[.8rem] lg:!text-[1rem] xl:!text-[1.3rem] py-7 px-6 inline-block relative rebirth-cta-btn hover:bg-white hover:text-black bg-black/20 transition text-white border-white border-2 z-3"
      >
        {label}
        <p className="text-center font-normal italic !text-[.7rem] md:!text-base lg:!text-lg">
          {caption}
        </p>
      </a>
    </div>
  );
};

export default DownloadButton;
