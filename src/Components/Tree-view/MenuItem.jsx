import React from 'react'
import MenuList from './MenuList'


export default function MenuItem({item}){



    return(
        <>
        <div >{item.label}</div>
        {item.children?.length? <MenuList  list={item.children}/>:null}
        </>
    )
}