import React from "react"

export default function ImageSlider({ url , limit}){

    const [images,setImages]=React.useState([])
    const [currentSlide,setCurrentSlide]=React.useState(0)
   
   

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