import { useContext } from "react"
import { PlayerContext } from "../Context/PlayerContext"
import Display from "./Display"
import Player from "./Player"
import Sidebar from "./Sidebar"
const Home = () => {

  const {audioref,track}=useContext(PlayerContext);

  return (
    <div className='h-screen bg-black'>
        <div className="h-[90%] flex">
              <Sidebar/>
              <Display/>
        </div>
      <Player/>
      <audio ref={audioref}  src={track.file} preload="auto"></audio>
    </div>
  )
}

export default Home