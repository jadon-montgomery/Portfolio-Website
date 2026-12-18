import { createContext, useContext } from "react";

const AboutMeContext = createContext(null);
export const useAboutMeContext = () => {
  return useContext(AboutMeContext);
};
export default AboutMeContext;
