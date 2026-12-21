import React from "react"
import './index.css'
import Accordion from "./Components/Accordion/Index.jsx"
import RandomColorGenerator from "./Components/Random_Color_Generator/index.jsx"
import ColorGenTutorial from "./Components/tutorialColorGen/index.jsx"


function App() {
 
  return (
    <>
  
   <Accordion/>
   <RandomColorGenerator/>
   <ColorGenTutorial/>
    </>
  )
}

export default App
