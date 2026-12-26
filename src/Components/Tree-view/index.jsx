import React from 'react'
import "./index.css"
import MenuList from './MenuList.jsx'



export default function TreeViewMenu({menus}){



    return(
        <div className="sidebar">
            <MenuList list={menus}/>
            
           
        </div>
    )
}