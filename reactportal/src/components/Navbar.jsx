import { useContext } from "react";


import {Link} from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

function Navbar(){
    const {isDark, toggleTheme}=useContext(ThemeContext);
    const {user,logout}=useContext(AuthContext);

    return(
        <nav className={isDark ? "navbar dark" : "navbar Light"}>
            <h1>welcome {user ? user.name :"Guest"}</h1>
            <button onliclick={toggleTheme}Switch to mode></button>
            <button onClick={logout}>Logout </button>
        </nav>
    )
}
export default Navbar;