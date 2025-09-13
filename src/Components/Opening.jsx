import background from '../assets/background-intro.mp4'

const Opening = () => {
  return (
    <div className='h-screen bg-[#121212] flex item-center justify-center'>
        <video className='w-[75%] object-cover mix-blend-screen ' preload='auto' autoPlay loop muted src={background}></video>
    </div>
  )
}

export default Opening