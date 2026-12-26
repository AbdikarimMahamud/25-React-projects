import { faHourglass1 } from "@fortawesome/free-solid-svg-icons"
import React from "react"
import './index.css'
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from 'react-icons/bs'
import { IoMdArrowDroprightCircle } from "react-icons/io"
import { Images } from "openai/resources"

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
       currentSlide===0?
       setCurrentSlide(images.length-1)
       :
       setCurrentSlide(prevslide=>prevslide-1)
    }
    

    function handleNext(){
       currentSlide===Images.length-1?
       setCurrentSlide(0)
       :
       setCurrentSlide(prevSlide=>prevSlide+1)
    }
    
    return(
        <>
         
        <div className="Container">
            
          <BsArrowLeftCircleFill onClick={handlePrevious} className="arrow arrow-left"/>
<div className="images">
{images && images.length? <img src={images[currentSlide].download_url}/>:null}
</div>


<BsArrowRightCircleFill onClick={handleNext} className="arrow arrow-right"/>
          
<span className="circle-indicators">
  {images && images.length
    ? images.map((image, index) => (
        <button  key={index} onClick={()=>setCurrentSlide(index)}  className={currentSlide === index ? "current-indicator currentImage" : "current-indicator"}></button>
      ))
    : null}
</span>
        </div>
            
        </>
    )
}