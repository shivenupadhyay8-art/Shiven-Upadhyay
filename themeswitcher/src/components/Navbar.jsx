import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function Navbar(){
    const { isDark,toggleTheme }=useContext(ThemeContext);
    return(
     <nav className={isDark ? "navbar dark" : "navbar light"}>
         <h1> themed Navbar</h1>
         <button onClick={toggleTheme}>
            Switch to Mode
         </button>
        
        </nav>
  );
} export default Navbar;
