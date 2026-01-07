import { useState } from 'react'

import './App.css'

function App() {
  const quotes = [
  "Believe in yourself!",
  "Dream big, work hard.",
  "Every day is a new beginning.",
  "You can do it!",
  "Don’t stop until you’re proud."
];

  const [quote, setQuote] = useState('click button to see a quote')
  const randomQuote=()=>{
     const randomIndex=Math.floor(Math.random()*quotes.length);
     setQuote(quotes[randomIndex]);
  }

  return (
    <>
    <input value={quote} readOnly
    
    
    />
    <div>
      
      <button onClick={randomQuote}>click here</button>


    </div>
      
    </>
  )
}

export default App
