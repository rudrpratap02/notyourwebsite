import { useState, useEffect } from "react"
import toast, {Toaster} from "react-hot-toast"
import { Navigate } from "react-router-dom";

function LoginPage(){

    const[isCorrect,setCorrect] = useState(0);
    const handleClick = (rightAns) => {
        setCorrect(
            prev => prev +1
        )
    }

    useEffect(() => {
    const resetQuiz = () => {
    setCorrect(0);
    };

    window.addEventListener("pageshow", resetQuiz);
    window.addEventListener("popstate", resetQuiz);

    return () => {
    window.removeEventListener("pageshow", resetQuiz);
    window.removeEventListener("popstate", resetQuiz);
        };
    }, []);

    const handleWrongClick = (wrongAns)=> {
       return toast.error("I was not expecting this")
    }

    
    

    if(isCorrect == 0){
        return(
            <>
            <div className="login-header flex flex-col items-center text-center w-full -translate-y-7" >
                <h1 >This Website is made Only for my Titleee ♥︎ </h1>
                <div className="mt-4 -translate-y-4">
                    <h3 >If you are not her GO AWAY,</h3>
                    <h3>If you are, you’ll already know the answers.</h3>
                </div>

                <button className="mx-auto flex justify-center items-center p-2 -translate-x-15.5 -translate-y-4 hover:scale-125 " onClick={()=>handleClick(rightAns)} id="rightAns" > 
                    <svg className=" w-12 h-12 " viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 16L16 12M16 12L12 8M16 12H8M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                
            </div>
            </>
        )
    }

    if(isCorrect == 1){
        return(
        <>
            <div className="ques mt-10">
                <h3 className="py-3 ">
                    What was the instrument she used to play?
                </h3>
            </div>   
                
            <div className="answer-buttons flex gap-15 mt-3 ">
                <button 
                className="answers border-2 border-[#391C0B] text-[#391C0B] px-3.5 py-1 rounded-2xl
                hover:bg-[#391C0B] hover:text-white " onClick={()=>handleClick(rightAns)} id="rightAns">
                Trumpet
                </button>
                    
                <button className="answers border-2 border-[#391C0B] text-[#391C0B] px-3.5 py-1 rounded-2xl
                hover:bg-[#391C0B] hover:text-white" onClick={()=>{handleWrongClick(wrongAns)}} id="wrongAns">
                Bagpipe
                </button>

                <button className="answers border-2 border-[#391C0B] text-[#391C0B] px-3.5 py-1 rounded-2xl
                hover:bg-[#391C0B] hover:text-white" onClick={()=>{handleWrongClick(wrongAns)}} id="wrongAns">
                Voilin
                </button>
            </div>
            <Toaster className="wrong-popup"/>
        </>
            )
        }

    if(isCorrect == 2){
        return(
            <>
             <div className="login-header mt-80 ">
                <h3 className="first-right mb-5"> I hope that wasn't a fluke, try to answer this</h3>
            
            <button className="mx-auto flex justify-center items-center p-2 -translate-x-50 -translate-y-4 hover:scale-125 "  onClick={()=>handleClick(rightAns)} id="rightAns" > 
                    <svg width="15%" height="15%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 16L16 12M16 12L12 8M16 12H8M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                
            </div>
            </>
        )
    }
     
    if(isCorrect == 3){
        return(
        <>
           
                
            <div className="ques mt-10">
                <h3 className="py-3 ">
                    Where did we first held hands?
                </h3>

                <div className="answer-buttons flex gap-10 mt-3 ">
                    <button 
                    className="answers border-2 border-[#391C0B] text-[#391C0B] px-3.5 py-1 rounded-2xl
                    hover:bg-[#391C0B] hover:text-white" onClick={()=>{handleWrongClick(wrongAns)}} id="wrongAns">
                    Nukkad
                    </button>
    
                     <button 
                    className="answers border-2 border-[#391C0B] text-[#391C0B] px-3.5 py-1 rounded-2xl
                    hover:bg-[#391C0B] hover:text-white" onClick={()=>handleClick(rightAns)} id="rightAns">
                    Giant Wheel
                    </button>

                     <button 
                    className="answers border-2 border-[#391C0B] text-[#391C0B] px-3.5 py-1 rounded-2xl
                    hover:bg-[#391C0B] hover:text-white" onClick={()=>{handleWrongClick(wrongAns)}} id="wrongAns">
                    Puri Trip
                    </button>
                </div>
                
            </div>
            <Toaster className="wrong-popup"/>
        </>
            )
        }
        
    if(isCorrect ==4){
        return(
            <>
            <div className="login-header mt-80  ">
                 <h3 className="first-right "> It do seems like you are <span className="her">her</span> </h3>
                <button className="mx-auto flex justify-center items-center p-2 -translate-x-50 -translate-y-4 hover:scale-125 "  onClick={()=>handleClick(rightAns)} id="rightAns" > 
                    <svg width="15%" height="15%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 16L16 12M16 12L12 8M16 12H8M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
            </>
        )
    }

    if(isCorrect == 5){
        return(
        <>
            
                
            <div className="ques mt-10">
                <h3 className="py-3 ">
                    what does she call me?
                </h3>

                <div className="answer-buttons flex gap-10 mt-3 ">
                    <button className="answers border-2 border-[#391C0B] text-[#391C0B] px-3.5 py-1 rounded-2xl
                    hover:bg-[#391C0B] hover:text-white" onClick={()=>{handleWrongClick(wrongAns)}} id="wrongAns">
                Rudra
                </button>

                <button className="answers border-2 border-[#391C0B] text-[#391C0B] px-3.5 py-1 rounded-2xl
                    hover:bg-[#391C0B] hover:text-white" onClick={()=>{handleWrongClick(wrongAns)}} id="wrongAns">
                Bacha
                </button>
                    
                <button className="answers border-2 border-[#391C0B] text-[#391C0B] px-3.5 py-1 rounded-2xl
                    hover:bg-[#391C0B] hover:text-white" onClick={()=>handleClick(rightAns)} id="rightAns">
                Cutooo
                </button>   
                </div>

                
            </div>
            <Toaster className="wrong-popup"/>
        </>
            )
        }

    
        if(isCorrect === 6){
        return <Navigate to="/red_string"/>
    }
         

}

export default LoginPage