
import LoginPage from './pages/LoginPage';
import {HashRouter as Router, Routes, Route} from 'react-router-dom'
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import FlipClockCountdown from '@leenguyen/react-flip-clock-countdown';
import CountdownTimer from './componets/CountdownTimer';
import Scroll from './pages/Scroll';
import AuthPage from './componets/AuthPage';

function App() {

 
  
  

  return (
    <>
     <Router>
        <Routes>
            <Route path="/" element={<LoginPage/>} />
            <Route path="/red_string" element={<Scroll  />} />
            <Route path="/surprise" element={<CountdownTimer/>}/>
            <Route path="/puzzle" element={<AuthPage/>}/>
        </Routes>
     </Router>
    </>
  );
}

export default App
