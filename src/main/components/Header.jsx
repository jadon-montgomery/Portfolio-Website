import { homeNavigation } from "../../constants/PrimaryNavigation.js";
import { useLocation } from "react-router-dom";
import MenuSvg from "../../constants/MenuSvg";
import { useEffect, useState } from "react";
import CallToAction from "./Contact.jsx";
import CallToActionButton from "./CallToActionButton.jsx";

const Header = () => {
  const pathName = useLocation();

  const [openNavigation, setOpenNavigation] = useState(false);
  const [smallScreen, setSmallScreen] = useState(false);

  const toggleNavigation = () => {
    var openNav = false;

    if (openNavigation) {
      openNav = false;
      setOpenNavigation(false);
    } else {
      openNav = true;
      setOpenNavigation(true);
    }
  };

  const handleClick = () => {
    if (!openNavigation) return;
    setOpenNavigation(false);
  };

  useEffect(() => {
    if (window.innerWidth <= 768) {
      setSmallScreen(true);
    } else {
      setSmallScreen(false);
    }

    window.addEventListener("resize", () => {
      if (window.innerWidth <= 768) {
        setSmallScreen(true);
      } else {
        setSmallScreen(false);
      }
    });
  });
  return (
    <div
      className={`fixed font-primary  w-full z-50
    border-b border-white backdrop-blur-3xl flex flex-col justify-center items-center
     ${openNavigation ? "bg-neutral-800 h-full" : "h-fit"}`}
    >
      <div
        className={`${smallScreen ? "" : "hidden"} w-full flex  lg:justify-center items-center`}
      >
        <a
          className={`${openNavigation ? "hidden" : ""} lg:block ease-out transition  mx-6 w-full  p-6`}
          href="#"
        >
          <img
            src="/JayDevLogo.png"
            className="object-cover hover:scale-[110%] "
            alt="JayDev"
          />
        </a>

        <button className="lg:hidden w-[8%] m-6" onClick={toggleNavigation}>
          <MenuSvg openNavigation={openNavigation} />
        </button>
      </div>

      <div
        className={`flex ${
          openNavigation ? "flex-col h-full" : "flex-row"
        } ${smallScreen && !openNavigation ? "hidden" : ""} justify-center items-center w-full`}
      >
        <div className="w-full h-fit flex justify-start items-center">
          <a
            className={`${openNavigation ? "hidden" : ""}  transition  m-4 ml-12`}
            href="#"
          >
            <img
              src="/JayDevLogo.png"
              className="hover:scale-[110%] transition lg:w-[20%]"
              alt="JayDev"
            />
          </a>
        </div>
        {homeNavigation.map((item) => (
          <a
            key={item.id}
            href={item.url}
            onClick={handleClick}
            className={`block font-tertiary tracking-widest relative font-code lg:text-[.7rem] uppercase
            text-neutral-100  hover:text-home-accent-primary  transition-colors
              px-6 py-6 
              md:py-8 lg:-mr-0.25
              lg:font-semibold' 
              lg:leading-5 xl:px-8
              }`}
          >
            {item.title}
          </a>
        ))}

        <div
          className={`${openNavigation ? "hidden" : ""} mx-12  h-fit w-full flex justify-end items-center`}
        >
          <CallToActionButton initialText="Contact"></CallToActionButton>
        </div>
      </div>

      <nav
        className={` items-center  left-0 right-0 bg-neutral-800  md:flex lg:mx-auto lg:bg-transparent justify-center`}
      ></nav>

      <div />
    </div>
  );
};

export default Header;
