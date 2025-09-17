import { useState } from 'react'
import './App.css'

function App() {
  const [isvisible, setIsVisible] = useState(false);
  const showText = () => setIsVisible(visible => !visible)


  return (
    <>
      <h1>{isvisible ? "Hello, You are learning React" : ""}</h1>
      <button onClick={showText} className='btn'> {isvisible ? "Hide" : "Show"} </button>
    </>
  )
}

export default App
