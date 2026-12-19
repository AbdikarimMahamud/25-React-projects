import React from "react"
import './index.css'


function App() {
  const [showResponse,setShowResponse]=React.useState(false)
  function showAnswer(){
    setShowResponse(showResponse=>!showResponse)
  }
  const status=showResponse? "a nasty animal that lives on skunk tress":""
  const className=showResponse?"answer":""
  return (
    <>
   
   
    </>
  )
}

export default App
