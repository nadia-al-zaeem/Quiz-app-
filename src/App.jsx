// APP JS

import { useState } from 'react'
import { Result } from './Components/Results';
import questionsBank from './data/questionsBank';
import './App.css'
import { Quiz } from './Components/Quiz';
import { AnimatePresence } from 'framer-motion';

function App() {
 const[currentIndex,setCurrentIndex]=useState(0);
 const [score,setScore]=useState(0);
 const[isFinishrd,setIsFinished]=useState(false);
  const [shake, setShake] = useState(false);



const handleAnswer=(selected)=>{
  const correct=questionsBank[currentIndex].answar;
  console.log("الإجابة المختارة:", selected);
  console.log("السؤال الحالي:", currentIndex);
    const isCorrect = selected === correct;
  

  if(selected===correct){
    setScore(score+1 );
  } else{setShake(true);}


  setTimeout(() => {
      //setShake(false);
  const nextIndex = currentIndex + 1;

  if (nextIndex < questionsBank.length) {
    setCurrentIndex(nextIndex);}
  else 
  {setIsFinished(true);}});
}

  return (<>
    <h2>  Nadia Quiz App </h2>
     <div className='App'>
      <AnimatePresence mode="wait">

      
{! isFinishrd ?(
  <Quiz 
  question={questionsBank[currentIndex]}
  onAnswer={handleAnswer}
  index={currentIndex}
  total={questionsBank.length}
            shake={shake}
  />

):(
  
  <Result score={score} total={questionsBank.length}/>

)}

      </AnimatePresence>

     </div>
  </>
   
  );
}

export default App;
// App.js



 