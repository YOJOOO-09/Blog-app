import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  let [counter] =  useState15
  const addValue=() => {
    console.log("clicked", Math.random());
    
    counter = counter + 1;
    setCounter(counter)
    
  } 
  return (
    <>
      
     <h1>Chai aur react</h1>
     <h2>Counter Value</h2>

     <button 
     onClick={addValue}
     >Add Value {counter} </button>
     <br />
     <button
     >remove value {counter} </button>
     <p>
       footer :{counter} 
     </p>
    </>
  )
}

export default App
