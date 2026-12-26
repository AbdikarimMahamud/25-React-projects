import React from 'react'
import './style.css'

export default function LoadMoreProducts(){

  const [Loading,setLoading]=React.useState(false)
  const [products,setProducts]=React.useState([])
  const [count,setCount]=React.useState(0)
  const [total,setTotal]=React.useState(0)

  async function fetchProducts(){
    setLoading(true)
    try{
      const response = await fetch(`https://dummyjson.com/products?limit=30&skip=${count * 30}`)

      if (!response.ok){
        throw new Error(`Response failed with error code ${response.status}`)
      }

      const data = await response.json()
      setTotal(data.total)
      setProducts(prev => [
        ...prev,
        ...data.products.filter(item => !prev.some(p => p.id === item.id))
      ])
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

  return(
    <div className="container">
      <div className="products">
        {products.map(product => (
          <div key={product.id} className="product">
            <img src={product.thumbnail} alt={product.title}/>
            <p>{product.title}</p>
          </div>
        ))}
      </div>

      {Loading && <h1>Loading data please wait</h1>}

      {!Loading && products.length < total && (
        <button className="load-more" onClick={() => setCount(count + 1)}>
          Load more products
        </button>
      )}
    </div>
  )
}