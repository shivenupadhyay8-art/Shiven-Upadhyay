import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const onIncrease =()=>{
    setCount(count+1);
  };
   const onDecrease =()=>{
    setCount(count-1);
  };
  const handleReset=()=>setCount(0);


  return (
    <>
    <input 
    
    value={count} readOnly
    />
      <button onClick={onIncrease}>+</button>
      <button onClick={onDecrease}>-</button>
      <button onClick={handleReset}>Reset</button>
    </>
  )
}

export default App
