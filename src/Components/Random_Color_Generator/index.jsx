import React, { useState } from "react";
import "./style.css";
import hex from "./data";

export default function RandomColorGenerator() {
  const [bgColor, setBgColor] = useState("#fff");

  function changeHexBackground() {
    let hexDigits = "";
    for (let i = 0; i < 6; i++) {
      const randomIndex = Math.floor(Math.random() * hex.length);
      hexDigits += hex[randomIndex];
    }
    setBgColor(`#${hexDigits}`);
  }

  function changeRgbBackground() {
 const randomChannel=()=>Math.floor(Math.random()*256)
const r=randomChannel()
const g=randomChannel()
const b=randomChannel()

setBgColor(`rgb(${r},${g},${b})`)
}

function randomColor(){
  let randomDigits=[1,2,3,4,5,6,7,8,9,10]

    const randomIndex = Math.floor(Math.random() * 10);

    const randomPick=randomIndex
   
    if(randomPick<=5){
      return(changeRgbBackground())
    }

    else(
      changeHexBackground()
    )
}

  return (
    <div className="RandomColorGenerator" style={{ backgroundColor: bgColor }}>
     <div className="buttons">
       <button className="hex-btn" onClick={changeHexBackground}>
        Generate hex color
      </button>
      <button onClick={changeRgbBackground}>Create Rgb color</button>
      <button onClick={randomColor}>Create random  color</button>
     </div>
      <h1>{bgColor}</h1>
    </div>
  );
}