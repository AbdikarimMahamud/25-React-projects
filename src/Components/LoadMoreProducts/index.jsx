import React from 'react'
import './style.css'

export default function LoadMoreProducts(){

const [Loading,setLoading]=React.useState(false)
const [products,setProducts]=React.useState([])
const[count,setCount]=React.useState(0)


async function fetchProducts(){
    try{

  const response=await fetch(`https://dummyjson.com/products?limit=10&skip=${count===0?0:count*10}`)

  if (!response.ok){
    throw new Error(`Response failed with error code ${response.status}`)
  }
  const data=await response.json()
  if (result && result.products.length ){
    setProducts(results.products)
  }
  console.log(data)
    }

    catch(error){
         console.log(error)
    }
}

React.useEffect(()=>{
    fetchProducts()
})
    return(
        <div className="container">
         
        </div>
        
    )
}