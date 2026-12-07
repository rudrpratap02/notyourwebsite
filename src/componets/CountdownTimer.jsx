
import FlipClockCountdown from '@leenguyen/react-flip-clock-countdown';
import '@leenguyen/react-flip-clock-countdown/dist/index.css';

import { useNavigate } from 'react-router-dom';

function CountdownTimer() {
  // Set your target date/time (e.g., New Year's Eve)
  const targetDate = new Date('2026-12-08T01:55:59').getTime();

  const navigate = useNavigate();

  const handleClick = (rightAns)=>{
    if(rightAns){return navigate("/puzzle")}
    
  }

  return (
    
    <div className= 'countdown-dummy-page bg-mist-950 min-h-screen flex flex-col items-center justify-center' >
    <div >

      <div className='countdown-text text-center '> 
        <p>and</p>

      </div>

      <div className='countdown-text text-center mb-13'> 
        <p>I still do feel that way!</p>

      </div>  
      
      <div className='flip-clock-container mb-13 '>
          <div style={{ display: 'flex', justifyContent: 'center',   }}>
      <FlipClockCountdown
        to={targetDate}
        className="my-flip-clock"
        duration={0.5}
      >
        {/* Anything placed inside these tags displays when the timer hits zero */}
        <div>
          <button className='puzzle-button px-2 py-1.5 bg-amber-100 rounded-2xl hover:scale-125 ' onClick={()=>handleClick(true)}> click me</button>
        </div>
      </FlipClockCountdown>
      
    </div>
    </div>
    </div>
    
    </div >
  );
}

export default CountdownTimer;