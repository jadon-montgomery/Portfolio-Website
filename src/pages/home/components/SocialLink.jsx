import React from "react";

const SocialLink = ({ href, iconPath, viewBox }) => {
  return (
    <div>
      <a
        href={href}
        className={
          "py-2 px-2 ease-in-out hover:scale-[110%] inline-block relative cta-btn text-white hover:bg-white hover:text-home-accent-primary transition border-2 z-3"
        }
      >
        <svg
          className="fill-current"
          viewBox={viewBox}
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
        >
          <path d={iconPath} />
        </svg>
      </a>
    </div>
  );
};

export default SocialLink;
