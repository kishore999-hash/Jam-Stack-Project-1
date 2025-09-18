import { useEffect, useState } from "react"

export default function App(){
  const [dog,setDog]=useState("")
  useEffect(()=>{
    fetch("https://dog.ceo/api/breeds/image/random")
    .then((res)=>res.json())
    .then((data)=>setDog(data.message))
  },[])
  
  return(
  <>{dog && <img src={dog}></img>}</>
  
)

}