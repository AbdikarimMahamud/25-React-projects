import { faHourglass1 } from "@fortawesome/free-solid-svg-icons"
import React from "react"
import './index.css'
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from 'react-icons/bs'

export default function ImageSlider({ url , limit}){

    const [images,setImages]=React.useState([])

  const [errorMessage,setErrorMessage]=React.useState("")
    const [Loading,setLoading]=React.useState(false)
    const [currentSlide,setCurrentSlide]=React.useState(0)
   
   async function fetchImages(getUrl){
    try{
        setLoading(true)
        const response=await fetch(getUrl)
        if (!response.ok){
            throw new Error(`response failed with details:${response.status}`)

        }
            const data= await response.json()
        if (data){
            setLoading(false)
            setImages(data)
            console.log(data)
        }
    }

    catch(error){
        setLoading(false)
        setErrorMessage(error.message)
        console.log(error.message)

    }
   }

    React.useEffect(()=>{
        if (url){
            fetchImages(url)
        }
    },[url])

    if(Loading){
      
        return (
            <div className="error-container">
                 <h1>Loading data please wait</h1>
            </div>
           
        )
    }

    if (errorMessage){
        return (
            <h4>{errorMessage}</h4>
        )
    }

    function handlePrevious(){
        
    }

    function handleNext(){

    }
    
    return(
        <>
         
        <div className="Container">
            
          <BsArrowLeftCircleFill className="arrow arrow-left"/>
<div className="images">
  {images && images.length ? images.slice(0,limit).map(image=>(
    <img width={200} key={image.id} src={image.download_url} alt={image.author}/>
)) : null}
</div>


<BsArrowRightCircleFill className="arrow arrow-right"/>
          
<span className="circle-indicators">
  {images && images.length
    ? images.map((_, index) => (
        <button key={index} className="current-indicator"></button>
      ))
    : null}
</span>
        </div>
            
        </>
    )
}