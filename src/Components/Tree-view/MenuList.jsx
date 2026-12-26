import React from 'react'
import MenuItem from './MenuItem'



export default function MenuList({list}){

    return(
  <div className="menu">
  {list.map(listItem=>(
   
    <MenuItem item={listItem} />
   
  
  ))}
  </div>
    )  
}