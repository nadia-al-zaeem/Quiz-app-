// Quiz 
/*
import React from "react";
export  function Quiz({question,onAnswer,index,total}){
    console.log("onAnswer:", typeof onAnswer);

    return (
        <>
        <div className="quiz">
            

<h3> Question {index +1} from {total}</h3>

<p>{question.question}</p>
      {question.options.map((option, i) => (
        <button key={i} onClick={() => onAnswer(option)}>
          {option}
        </button>))}
        </div>
        
        
        
        </>
    )
*/




/*<p>{question.question}</p>


{question.option.map((option,i)=>(
    <button key={i} onClick={()=>onAnswar(option)}
>{option}</button>))}*/
// components/Quiz.jsx
import React from 'react';
import { motion } from 'framer-motion';

export function Quiz({ question, onAnswer, index, total, shake }) {
  return (
    <motion.div
      className="quiz"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className={`question-box ${shake ? 'shake' : ''}`}
        animate={shake ? { x: [0, -10, 10, -10, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        <h2>Question {index + 1} of {total}</h2>
        <p>{question.question}</p>
        {question.options.map((option, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAnswer(option)}
            className="option-button"
          >
            {option}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}
