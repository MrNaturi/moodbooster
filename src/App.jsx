import { useState } from 'react'


function App() {
  const [delay, setDelay] = useState(0)
  const [time, setTime] = useState('')
  const [videoLink, setVideoLink] = useState('')

  function setTimer(time , videoLink) {
    const date = new Date().getTime().toString
      if(videoLink.trim() !== ""){
       const timeStr = time;
const [hours, minutes] = timeStr.split(":").map(Number);

const now = new Date();
const targetTime = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate(),
  hours,
  minutes,
  0, 
  0 
);

const timestamp = targetTime.getTime();

const delay = timestamp - Date.now();
console.log("Milliseconds until video:", delay);

if(delay > 0){
console.log('correct')
}else{

console.log('Shifted to a time in the future plus one day')
}
      }else{
        console.log('Link is needed')
      }
  }
  return (
    <>
    <input type='time' onChange={(e) => {
        setTime(e.target.value)
        console.log(e.target.value)
    }}></input>
    <input type='text' onChange={(e)=> {
      setVideoLink(e.target.value)
      console.log(e.target.value)
    }}></input>
    <button onClick={()=>{setTimer(time, videoLink)}}>Set Time</button>
    </>
  )
}

export default App
