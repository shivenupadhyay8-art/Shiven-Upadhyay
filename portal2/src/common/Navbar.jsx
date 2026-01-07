// src/common/Navbar.jsx
import { useContext } from "react";
import Navbar from "./components/Navbar";

import { ThemeContext } from "../context/ThemeContext";
import {AuthContext} from"../context/AuthContext";
import { Link } from "react-router-dom";

function Navbar() {
  const theme = useContext(ThemeContext) ?? {};
  const auth = useContext(AuthContext) ?? {};

  const isDark = theme.isDark ?? false;
  const toggleTheme = theme.toggleTheme ?? (() => {});
  const user = auth.user ?? null;
  const logout = auth.logout ?? (() => {});

  return (
    <nav className={isDark ? "navbar dark" : "navbar light"}>
      <div className="nav-left">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>

      <div className="nav-right">
        <span>Welcome {user ? user.name : "Guest"}</span>

        {user && <button onClick={logout} style={{ marginLeft: 8 }}>Logout</button>}

        <button onClick={toggleTheme} style={{ marginLeft: 8 }}>
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
