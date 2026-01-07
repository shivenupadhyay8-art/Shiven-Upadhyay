import React from "react";
import { ThemeProvider } from "./ThemeContext";   // ✅ provider import
import Navbar from "./components/Navbar";
import Card from "./components/Card";

import "./App.css";   // optional for styles

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <Navbar />
        <Card />
        
      </div>
    </ThemeProvider>
  );
}

export default App;
