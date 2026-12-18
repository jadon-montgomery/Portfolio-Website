import React, { useState } from "react";

const CallToActionButton = ({ initialText }) => {
  const [btnText, setBtnText] = useState(initialText);
  const [textSelect, setTextSelect] = useState("select-none");

  return (
    <button
      className={`${textSelect} hidden md:flex`}
      onClick={() => {
        setBtnText("jaydevhq@gmail.com");
        setTextSelect("select-all");
      }}
    >
      <a
        target="_self"
        href="mailto:jaydevhq@gmail.com"
        className="font-tertiary tracking-widest! text-sm main-cta-btn border-white border-2 ease-out scale-[90%] hover:scale-[95%] hover:shadow-[0_0_20px_var(--color-home-accent-primary)] py-4 px-6 inline-block relative  hover:bg-white hover:!text-home-accent-primary transition z-3 "
      >
        {btnText}
      </a>
    </button>
  );
};

export default CallToActionButton;
