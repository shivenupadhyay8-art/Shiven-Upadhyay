import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function Card() {
  const { isDark } = useContext(ThemeContext);

  return (
    <div className={isDark ? "card dark" : "card light"}>
      <p>This is a themed card component!</p>
    </div>
  );
}

export default Card;
