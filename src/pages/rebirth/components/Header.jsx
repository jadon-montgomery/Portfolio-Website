import { projectNavigation } from "../../../constants/navigation.js";
import { useLocation } from "react-router-dom";
import MenuIcon from "../../../components/MenuIcon";
import { useState } from "react";

const Header = () => {
  const pathName = useLocation();

  const [isNavOpen, setIsNavOpen] = useState(false);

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
  return (
    <div
      className={`fixed top-0 left-0 w-full z-50
    border-b border-white 
    lg:bg-neutral-800/90 ${
      isNavOpen ? "bg-neutral-800" : "bg-neutral-800/90 backdrop-blur-sm"
    }`}
    >
      <div className="flex items-center justify-center py-4">
        <a
          className="flex ease-out transition hover:scale-[110%] mx-6 w-16 xl:mr-8"
          href="#"
        >
          <img src="/Rebirth-Icon.png" width={128} height={128} alt="Rebirth" />
        </a>
        <nav
          className={`${
            isNavOpen ? "flex" : "hidden"
          } fixed top-16 left-0 right-0 bottom-0 bg-neutral-800 lg:static lg:flex lg:mx-auto lg:bg-transparent justify-center`}
        >
          <div
            className={`flex ${
              isNavOpen ? "flex-col" : "flex-row"
            }  justify-center items-center`}
          >
            {projectNavigation.map((item) => (
              <a
                key={item.id}
                href={item.url}
                onClick={handleClick}
                className={`block relative text-2xl uppercase
     text-neutral-100 hover:text-[#a22522] transition-colors
      px-6 py-6
      md:py-8 lg:-mr-px lg:text-xs
      lg:leading-5 xl:px-12`}
              >
                {item.title}
              </a>
            ))}
          </div>
        </nav>
        <button
          className="ml-auto lg:hidden mx-6"
          px="px-3"
          onClick={toggleNavigation}
        >
          <MenuIcon />
        </button>
      </div>

      <div />
    </div>
  );
};

export default Header;
