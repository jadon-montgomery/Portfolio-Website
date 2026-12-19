import { homeNavigation } from "../../../constants/navigation.js";
import { useLocation } from "react-router-dom";
import MenuIcon from "../../../components/MenuIcon";
import { useEffect, useState } from "react";
import Contact from "./Contact.jsx";
import CallToActionButton from "./CallToActionButton.jsx";

const Header = () => {
  const pathName = useLocation();

  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const toggleNavigation = () => {
    var openNav = false;

    if (isNavOpen) {
      openNav = false;
      setIsNavOpen(false);
    } else {
      openNav = true;
      setIsNavOpen(true);
    }
  };

  const handleClick = () => {
    if (!isNavOpen) return;
    setIsNavOpen(false);
  };

  useEffect(() => {
    if (window.innerWidth <= 768) {
      setIsSmallScreen(true);
    } else {
      setIsSmallScreen(false);
    }

    window.addEventListener("resize", () => {
      if (window.innerWidth <= 768) {
        setIsSmallScreen(true);
      } else {
        setIsSmallScreen(false);
      }
    });
  });
  return (
    <div
      className={`fixed font-primary  w-full z-50
    border-b border-white backdrop-blur-3xl flex flex-col justify-center items-center
     ${isNavOpen ? "bg-neutral-800 h-full" : "h-fit"}`}
    >
      <div
        className={`${isSmallScreen ? "" : "hidden"} w-full flex  lg:justify-center items-center`}
      >
        <a
          className={`${isNavOpen ? "hidden" : ""} lg:block ease-out transition  mx-6 w-full  p-6`}
          href="#"
        >
          <img
            src="/JayDevLogo.png"
            className="hover:scale-[110%] transition w-[20%] md:w-[30%]"
            alt="JayDev"
          />
        </a>

        <button
          className={`lg:hidden w-[10%] md:w-[15%] ${isNavOpen ? "right-0 absolute top-4 mr-6" : "mt-6 mb-6 mr-8"}`}
          onClick={toggleNavigation}
        >
          <MenuIcon isNavOpen={isNavOpen} />
        </button>
      </div>

      <div
        className={`flex ${
          isNavOpen ? "flex-col h-full" : "flex-row"
        } ${isSmallScreen && !isNavOpen ? "hidden" : ""} justify-center items-center w-full`}
      >
        <div className="w-full h-fit flex items-center">
          <a
            className={`${isNavOpen ? "hidden" : ""}  transition  m-4 ml-12`}
            href="#"
          >
            <img
              src="/JayDevLogo.png"
              className="hover:scale-[110%] transition md:w-[50%] lg:w-[20%]"
              alt="JayDev"
            />
          </a>
        </div>
        {homeNavigation.map((item) => (
          <a
            key={item.id}
            href={item.url}
            onClick={handleClick}
            className={`block font-primary tracking-widest relative lg:text-[.7rem] uppercase
            text-neutral-100 hover:text-home-accent-primary transition-colors
              px-6 py-6
              md:py-8 
              lg:leading-5 xl:px-8`}
          >
            {item.title}
          </a>
        ))}

        <div
          className={`${isNavOpen ? "hidden" : ""} mr-8 h-fit w-full flex justify-end items-center`}
        >
          <CallToActionButton label="Contact"></CallToActionButton>
        </div>
      </div>

      <nav
        className={`items-center bg-neutral-800 md:flex lg:mx-auto lg:bg-transparent justify-center`}
      ></nav>

      <div />
    </div>
  );
};

export default Header;
