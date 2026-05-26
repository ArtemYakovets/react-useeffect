import { useState, useEffect } from "react";
import "./ColorBlock.css";

function ColorBlock() {

  const [color, setColor] = useState("red");

  function changeColor() {
    setColor(color === "red" ? "blue" : "red");
  }

  useEffect(() => {
    console.log("Поточний колір:", color);
  }, [color]);

  return (
    <div className="container">

      <h1>Лабораторна №14 useEffect</h1>

      <div
        className="color-box"
        style={{ backgroundColor: color }}
      >
        {color}
      </div>

      <button onClick={changeColor}>
        Змінити колір
      </button>

    </div>
  );
}

export default ColorBlock;