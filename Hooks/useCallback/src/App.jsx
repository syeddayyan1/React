import { useCallback, useState } from 'react'
import './App.css'

import Child  from './Components/Child'  
  
function App() {
  const [count, setCount] = useState(0)

  const handleClicked = useCallback(
    () => {
      console.log("Child Button Clicked")
    },
    [],
  )
  

  return (
    <>
      <Child handleClicked={handleClicked} />
      
      <section>
        <div>{handleClicked }</div>
        <div>{count}</div>
        <button onClick={()=>{setCount(count+1)}}>Click Me</button>
      </section>
   
    </>
  )
}

export default App
