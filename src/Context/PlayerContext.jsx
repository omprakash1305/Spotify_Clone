import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const PlayerContext=createContext();

const PlayerContextprovider=(props)=>{
    const audioref=useRef();
    const seekbg=useRef();
    const seekbar=useRef();
    
    const[track,setTrack]=useState(songsData[2]);
    const [playStatus,setPlayStatus]=useState(false);

   const [time,setTime]= useState({
        currentTime:{
            second:"  --",
            minute:"--  "
        },
        totalTime:{
            second:"  --",
            minute:"--  "
        }
    });

    useEffect(()=>{
        setTimeout(()=>{
            audioref.current.ontimeupdate=()=>{

                seekbar.current.style.width= ((audioref.current.currentTime/audioref.current.duration)*100)+"%";

                setTime({
                     currentTime:{
            second:Math.floor(audioref.current.currentTime % 60),
            minute:Math.floor(audioref.current.currentTime / 60)
        },
        totalTime:{
            second:Math.floor(audioref.current.duration % 60),
            minute:Math.floor(audioref.current.duration / 60)
        }
                })
            }
        },1000)
    },[audioref])

    const play=()=>{
        audioref.current.play();
        setPlayStatus(true);
    }

        const pause=()=>{
        audioref.current.pause();
        setPlayStatus(false);
    }

    const playWithId= async (id)=>{
        await setTrack(songsData[id]);
        await audioref.current.play();
        setPlayStatus(true);
    }

    const before=async()=>{
        if(track.id>0){
            await setTrack(songsData[track.id-1]);
            await audioref.current.play();
            setPlayStatus(true);
        }
    }

     const after=async()=>{
        if(track.id<songsData.length-1){
            await setTrack(songsData[track.id+1]);
            await audioref.current.play();
            setPlayStatus(true);
        }
    }

    const seekbgClick=async(e)=>{
        audioref.current.currentTime=((e.nativeEvent.offsetX /seekbg.current.offsetWidth)* audioref.current.duration);
    }

    const contextValue={
        audioref,
        seekbg,
        seekbar,
        track,
        playStatus,
        time,
        setTrack,
        setPlayStatus,
        setTime,
        play,
        pause,
        playWithId,
        before,
        after,
        seekbgClick
    }

    return (
        <PlayerContext.Provider value={contextValue}>
            {props.children}
        </PlayerContext.Provider>
    )
}

export default PlayerContextprovider; 