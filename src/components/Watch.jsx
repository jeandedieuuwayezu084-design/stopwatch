import { useState,useEffect } from "react";
function Watch(){
    const[time,settime]=useState(0);
    const[running,setrunning]=useState(false);
    useEffect(()=>{let timer;
        if(running){
          timer=  setInterval(()=>{
                settime(t=>t+1)
            },1000);
        }
        return ()=>{clearInterval(timer)
            console.log('stop')
        }
    },[running]);
      return(
        <>
        <div className="justify-between gap-4">
        <h1>stopwatch:{time}</h1>
        <button className="bg-green-400" onClick={()=>setrunning(true)}> start </button>
        <button className="bg-red-500" onClick={()=>setrunning(false)}>stop</button>
<button className="bg-green-500" onClick={()=>{setrunning(false);
    settime(0);}
}>reset</button>
</div>
        </>
      )  ;

}
export default Watch;