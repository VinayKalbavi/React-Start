import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(10)

  //let counter = 15; // can change the value but cannot reflect in the UI

  const addValue = () => {
    //counter++;
    //counter = counter + 1;
    if(counter<20){
    setCounter(prevCounter => prevCounter + 1);
    setCounter(prevCounter => prevCounter + 1);
    setCounter(prevCounter => prevCounter + 1);
    
    }
  }
  const removeValue = () => {
    if(counter>0){
    setCounter(counter - 1)
    }
  }

  const reset = () => {
    setCounter(counter = 0)
  }

  return (
    <>
      <h1>Vinay And React</h1>
      <h2>Counter Value: {counter}</h2>

      <button 
      onClick={addValue}
      >Add Value</button>
      
      <button
      onClick={removeValue}
      >Remove Value</button>
      <br />
      <button 
      onClick={reset}>Reset</button>
    </>
  )
}

export default App
