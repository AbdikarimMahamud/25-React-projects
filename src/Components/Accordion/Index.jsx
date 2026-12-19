import React from 'react'
import data from './data'
import '../Accordion/styles.css'

export default function Accordion(){
    return(
    <div className="wrapper">
      <div className="accordion">
       {data && data.length>0?
     data.map(data=>
        <div className="item">
         <div className="title">
             <h4>{data.question}</h4>
             <span>+</span>
         </div>
         <p>{data.answer}</p>
        </div>
       
     )
   :""
       }
        </div>  
    </div>

    )
}
