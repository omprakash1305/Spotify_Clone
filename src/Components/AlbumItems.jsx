import { useNavigate } from "react-router-dom"

const AlbumItems = (props) => {

    const nav=useNavigate()
  return (
    <div onClick={()=> nav(`/album/${props.id} `)} className="min-w-[200px] max-w-[300px]  px-2 py-3 rounded cursor-pointer hover:bg-[#ffffff26] ">
        <img src={props.image} alt="" className="rounded" />
        <p className="font-bold mt-2 mb-1">{props.name}</p>
        <p className="text-slate-200 text-sm">{props.desc} </p>
    </div>
  )
}

export default AlbumItems