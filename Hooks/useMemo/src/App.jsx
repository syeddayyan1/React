import { useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {

  const [counterValue, setCounter] = useState(0)
  
  const square = useMemo(() => {
    
    return counterValue * counterValue
    
  }, [counterValue])
  
 
  const[theme, setTheme]=useState("Theme is : ")
 
  
  
  
  

  return (
    <>
      <section id="center">
        <div> Square Value is : {square }</div>
        <div>Counter Value is : {counterValue}</div>
        <button onClick={() => { setCounter(counterValue + 1) }}>Update value</button>
        
        <div>{ theme}</div>
        
        <button onClick={() => setTheme(theme === "Light" ? "Dark" : "Light")}>Update Theme</button>
      </section>

    
    </>
  )
}

export default App
