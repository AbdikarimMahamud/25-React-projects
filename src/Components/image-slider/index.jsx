import React from "react"

export default function ImageSlider({ url , limit}){

    const [images,setImages]=React.useState([])
    const [currentSlide,setCurrentSlide]=React.useState(0)

    const [Loading,setLoading]=React.useState(false)
   
   async function fetchImages(getUrl){
    try{
        const response=await fetch(getUrl)
        if (!response.ok){
            throw new Error(`response failed with details:${response.status}`)

        }
            const data= await response.json()
        if (data){
            setLoading(false)
            setImages(data)
        }
    }

    catch(error){
        setLoading(false)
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