import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
const Navbar = () => {

  const nav=useNavigate();

  return (
    <>
    <div className='w-full flex justify-between items-center font-semibold'>
        <div className="flex items-center gap-2">
            <img onClick={()=>nav(-1)} className="w-8 bg-black p-2 rounded-2xl cursor-pointer" src={assets.arrow_left} alt="" />
            <img  onClick={()=>nav(1)} className="w-8 bg-black p-2 rounded-2xl cursor-pointer" src={assets.arrow_right} alt="" />
        </div>
        <div className="flex items-center gap-4">
            <p className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block">Explore Premium</p>
            <p className="bg-black py-1 px-3 rounded-2xl text-[15px] cursor-pointer">Install App</p>
            <p className="bg-orange-500 text-black h-7 w-7 rounded-full flex justify-center items-center cursor-pointer">O</p>
        </div>
    </div>
    <div className="flex items-center gap-2 mt-4">
            <p className="bg-white text-black rounded -2xl px-4 py-1 cursor-pointer">All</p>
            <p className="bg-black rounded -2xl px-4 py-1 cursor-pointer">Music</p>
            <p className="bg-black rounded -2xl px-4 py-1 cursor-pointer">Podcast</p>
        </div>
        </>
  )
}

export default Navbar