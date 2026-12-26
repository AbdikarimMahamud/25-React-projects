import React from "react"

export default function ImageSlider({ url , limit}){

    const [images,setImages]=React.useState([])
    const [currentSlide,setCurrentSlide]=React.useState(0)
   
   async function fetchImages(getUrl){
    try{
        const response=await fetch(getUrl)
        if (!response.ok){
            throw new Error(`response failed with details:${response.status}`)

        }
            const data= await response.json()
        if (data){
            setImages(data)
        }
    }

    catch(error){
        console.log(error.message)

    }
   }

    React.useEffect(()=>{
        if (url){
            fetchImages(url)
        }
    },[url])
    return(
        <>
         
        <div className="container">

        </div>
            
        </>
    )
}