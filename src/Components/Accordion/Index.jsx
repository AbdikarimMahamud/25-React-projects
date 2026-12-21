import React from 'react'
import data from './data'
import '../Accordion/styles.css'

export default function Accordion(){
const [selected,setSelected]=React.useState('')
const [enableMultiSelection,setenableMultiSelection]=React.useState(false)
const [MutipleSelections,setMultipleSelections]=React.useState([])

    function handleSelection(id){
         setSelected(id===selected?null:id)


    }

    function handleMultiSelection(id){
     let MultiplesArray=[...MutipleSelections]
     let currentIdIndex=MultiplesArray.indexOf(id)

     if (currentIdIndex===-1){
        MultiplesArray.push(id)
     }
     else{
       MultiplesArray.splice(MultiplesArray.indexOf(id), 1)
     }
     
     setMultipleSelections(MultiplesArray)
   
     console.log(MutipleSelections)
    }

    function handleToggle(){
        setenableMultiSelection(enableMultiSelection=>!enableMultiSelection)
        setSelected(false)
        setMultipleSelections([])

    }
    return(
      <div className='Accordion'>
       <button
       onClick={()=>handleToggle()}
       >{enableMultiSelection?"Disable Muti-selection":"Enable Multi-selection"}</button>
   
      
    <div className="wrapper">
      <div className="accordion">
       {data && data.length>0?
     data.map((data)=>
        <div className="item" key={data.id}>
         <div className="title">
             <h4>{data.question}</h4>
             <span
             onClick={enableMultiSelection?()=>handleMultiSelection(data.id):()=>handleSelection(data.id)}
             >+</span>
         </div>
        {selected===data.id|| MutipleSelections.includes(data.id)? <p>{data.answer}</p>:""}
        </div>
       
     )
   :""
       }
        </div>  
    </div>
 </div>
    )
}
