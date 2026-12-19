import React from "react"
import './index.css'
import Accordion from "./Components/Accordion/Index.jsx"


function App() {
  const [showResponse,setShowResponse]=React.useState(false)
  function showAnswer(){
    setShowResponse(showResponse=>!showResponse)
  }
  const status=showResponse? "a nasty animal that lives on skunk tress":""
  const className=showResponse?"answer":""
  return (
    <>
  
   <Accordion/>
    </>
  )
}

export default App
