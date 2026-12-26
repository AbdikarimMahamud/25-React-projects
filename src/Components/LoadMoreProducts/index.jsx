import React from 'react'
import './style.css'

export default function LoadMoreProducts(){

const [Loading,setLoading]=React.useState(false)
const [products,setProducts]=React.useState([])
const[count,setCount]=React.useState(0)


async function fetchProducts(){
  setLoading(true)
  try{
    const response = await fetch(`https://dummyjson.com/products?limit=10&skip=${count * 10}`)

    if (!response.ok){
      throw new Error(`Response failed with error code ${response.status}`)
    }

    const data = await response.json()
    setProducts(data.products)
    console.log(data)
  }
  catch(error){
    console.log(error)
  }
  finally{
    setLoading(false)
  }
}

React.useEffect(()=>{
  fetchProducts()
},[count])

console.log('Loading is', Loading)

if (Loading){
  return <h1>Loading data please wait</h1>
}

return(
  <div className="container">
    {products.map(product => (
      <p key={product.id}>{product.title}</p>
    ))}
    <button onClick={() => setCount(count + 1)}>Load More products</button>
  </div>
)
}