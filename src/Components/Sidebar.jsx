import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const Sidebar = () => {

  const nav =useNavigate();  
  return (
    <div className='w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex'>
        <div className="bg-[#121212] h-[15%] rounded flex flex-col justify-around">
            <div onClick={()=>nav('/')} className="flex items-center gap-3 pl-8 cursor-pointer">
                <img className='w-6' src={assets.home_icon} alt="" />
                <p className="font-bold">Home</p>
            </div>

             <div className="flex items-center gap-3 pl-8 cursor-pointer">
                <img className='w-6' src={assets.search_icon} alt="" />
                <p className="font-bold">Search</p>
            </div>
        </div>
        <div className="bg-[#121212] h-[85%] rounded">
            <div className="p-4 flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <img src={assets.stack_icon} alt="" />
                    <p className='font-semibold'>Your Library</p>
                 </div>
                  <div className="flex items-center gap-3">
                <img src={assets.arrow_icon} alt="" className="w-5" />
                 <img src={assets.plus_icon} alt="" className="w-5" />
            </div>
            </div>
            <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex-col items-start justify-start gap-1 pl-4">
                <h1>Create Your First Playlist</h1>
                <p className="font-light">It is easy we will help you</p>
                <button className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'>create playlist</button>
            </div>
            <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex-col items-start justify-start gap-1 pl-4">
                <h1>Find Some podcast to hear</h1>
                <p className="font-light">We will keep you update on new episodes...</p>
                <button className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'>Browse Podcast</button>
            </div>
        </div>
    </div>
  )
}

export default Sidebar