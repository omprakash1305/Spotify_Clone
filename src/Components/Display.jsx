import { useEffect, useRef } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import { albumsData } from "../assets/assets"
import DisplayAlbum from "./DisplayAlbum"
import DisplayHome from "./DisplayHome"

const Display = () => {

  const Displayref=useRef();
  const loc=useLocation();
  const isAlbum=loc.pathname.includes("album");
  const albumId=isAlbum?loc.pathname.slice(-1):"";
  const bgColor=albumsData[Number(albumId)].bgColor;

  useEffect(()=>{
    if(isAlbum){
      Displayref.current.style.background=`linear-gradient(${bgColor},#121212)`;
    }
    else{
      Displayref.current.style.background="#121212";
    }
  })

  return (
    <div ref={Displayref} className="w-[100%] m-2 px-6 pt-4 rounded bg-[#121212] text-white overflow-auto lg:w-[75%] lg:ml-0">
        <Routes>
            <Route path='/' element={<DisplayHome/>}></Route>
            <Route path="/album/:id" element={<DisplayAlbum/>}/>
        </Routes>
    </div>
  )
}

export default Display