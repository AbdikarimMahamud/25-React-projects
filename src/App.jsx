import React from "react"
import './index.css'
import Accordion from "./Components/Accordion/Index.jsx"
import RandomColorGenerator from "./Components/Random_Color_Generator/index.jsx"
import ColorGenTutorial from "./Components/tutorialColorGen/index.jsx"
import StarRating from "./Components/star Rating/index.jsx"
import ImageSlider from "./Components/image-slider/index.jsx"
import LoadMoreProducts from "./Components/LoadMoreProducts/index.jsx"
import {sideMenu} from "./Components/Tree-view/data.js"
import TreeViewMenu from "./Components/Tree-view/index.jsx"


function App() {
 
  return (
    <>
  
   {/* <Accordion/>
   <RandomColorGenerator/>
   <ColorGenTutorial/>
   <StarRating/>
   <ImageSlider url={'https://picsum.photos/v2/list'} limit={'10'}/>
   <LoadMoreProducts/> */}
   <TreeViewMenu menus={sideMenu}/>
    </>
  )
}

export default App
