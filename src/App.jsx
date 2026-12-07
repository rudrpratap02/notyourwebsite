
  import {HashRouter as Router, Routes, Route} from 'react-router-dom'

  import CountdownTimer from './componets/CountdownTimer';
  import Scroll from './pages/Scroll';
  import AuthPage from './componets/AuthPage';
import HomePage from './pages/HomePage';
import LoginPagev1 from './pages/LoginPagev1';
import Present from './pages/Present';

  function App() {

  
    
    

    return (
      <>
      <Router>
          <Routes>
              <Route path="/" element = {<HomePage/>} />
              <Route path="/red_string" element={<Scroll  />} />
              <Route path="/surprise" element={<CountdownTimer/>}/>
              <Route path="/puzzle" element={<LoginPagev1/>}/>
              <Route element={<AuthPage/>}>
              <Route path="/present" element={<Present/>}/>
              </Route>
        
          </Routes>
      </Router>
      </>
    );
  }

  export default App
