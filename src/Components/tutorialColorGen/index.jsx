import { LiveDataChannel } from 'openai/live/webrtc.mjs'
import React, { useEffect } from 'react'


export default function ColorGenTutorial(){
const [typeofColor,settypeofColor]=React.useState("hex")
const [backgroundColor,setbackgroundColor]=React.useState("#000")

const styles={
    background:backgroundColor,
    width:"100vw",
    height:"100vh",
    display:"flex",
    gap:"70px",
    flexDirection:"column",
    justifyContent:"center",
    textAlign:"center"

   
}

const buttonStyle={
    height:"40px",
    padding:"5px",
    width:"120px",
    background:"#fff",
    color:"#000"

}

function createRandomNumber(length){
    return Math.floor(Math.random()*length)
}

function handleCreateHexColor(){
    let hexColor="#"
    const hexColors=[1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"]
  for (let i=0;i<6;i++){
     hexColor+=hexColors[createRandomNumber(hexColors.length)]
  }
  setbackgroundColor(hexColor)
   console.log(hexColor)

}

function handleCreateRgbColor(){
    const r=createRandomNumber(256)
    const g=createRandomNumber(256)
    const b=createRandomNumber(256)
   
    const RgbColor=`rgb(${r},${g},${b})`
setbackgroundColor(RgbColor)
    console.log(RgbColor)
}

function generateRandomColor(){
  typeofColor=='hex'?
  (handleCreateHexColor()):
  (handleCreateRgbColor())
}

useEffect(()=>{
    typeofColor=="hex"?handleCreateHexColor()
    :
    handleCreateRgbColor()
},[typeofColor])

    return(
        <>
        <div className="container"
        style={styles}
        >
           <div className="buttons">
             <button
             style={buttonStyle}
             onClick={()=>settypeofColor("hex")}
            
            >Generate Hex color</button>
            <button
              style={buttonStyle}
              onClick={()=>settypeofColor("rgb")}
              >Generate rgb color</button>
            <button
            style={buttonStyle}
            onClick={generateRandomColor}
            >Generate Random color</button>
           </div>
            <div>
         <h1>{backgroundColor}</h1>
            </div>
           
        </div>
        
        </>
    )
}