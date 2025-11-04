/*import React from "react";
export function Result({score,total}){
    return(
        <div className="result">
<h3> Final Result</h3>
<p>You answered {score} correct out of {total} questions.</p>

<button onClick={()=>window.location.reload()}>Try Again</button>
        </div>
    )



}*/
// components/Result.jsx
import React from 'react';
import { motion } from 'framer-motion';

export function Result({ score, total }) {
  return (
    <motion.div
      className="result"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2>🎉 Final Result</h2>
      <p>You answered {score} out of {total} correctly.</p>
      <button onClick={() => window.location.reload()}>Try Again</button>
    </motion.div>
  );
}
