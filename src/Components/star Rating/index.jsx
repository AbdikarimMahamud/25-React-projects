import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar as faSolidStar } from '@fortawesome/free-solid-svg-icons';
import { faStar as faRegularStar } from '@fortawesome/free-regular-svg-icons';
import styles from './styles.module.css';

export default function StarRating() {
const [selectedStars,setSelectedStars]=React.useState([])


function selectStar(currentStar){
setSelectedStars(prevSelection=>prevSelection.includes(currentStar)?prevSelection.filter(item=> item !==currentStar):
[...prevSelection,currentStar]
)
}

function handleMouse(mouse){
console.log(mouse)
}

 

  return (
   <div id={styles.starContainer}>
<button
onClick={()=>selectStar('button1')}
onMouseLeave={()=>handleMouse("button1")}
><FontAwesomeIcon icon={selectedStars.includes("button1")?faSolidStar:faRegularStar}/></button>
    
<button
onClick={()=>selectStar('button2')}
><FontAwesomeIcon icon={selectedStars.includes("button2")?faSolidStar:faRegularStar}/></button>
   
<button
onClick={()=>selectStar('button3')}
><FontAwesomeIcon icon={selectedStars.includes("button3")?faSolidStar:faRegularStar}/></button>
   
<button
onClick={()=>selectStar('button4')}
><FontAwesomeIcon icon={selectedStars.includes("button4")?faSolidStar:faRegularStar}/></button>
   
<button
onClick={()=>selectStar('button5')}
><FontAwesomeIcon icon={selectedStars.includes("button5")?faSolidStar:faRegularStar}/></button>
   

   </div>
  )
}

