import React from 'react'
import {sideMenu} from './data.js'
import MenuList from './MenuList.jsx'


export default function TreeViewMenu({menus=[]}){



    return(
        <div className="sidebar">
            <MenuList list={menus}/>
        </div>
    )
}