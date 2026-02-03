import { useContext } from "react";
import "./Footer.css";
import ModeContext from "../Context/ModeContext";

const Footer = () => {
  const ctx = useContext(ModeContext);
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`footer ${ctx.mode}`}>
      <p>© {currentYear} BlogPost App. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
