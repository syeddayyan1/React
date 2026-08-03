import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, multiply } from './counter/counterSlice'



function App() {
  const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()


  return (
    <>
      <Navbar />
      
      <div>
        <button onClick={() => dispatch(decrement())}>-</button>
        {count}
        <button onClick={() => dispatch(increment())}>+</button>

        <button onClick={() => dispatch(multiply())}>*</button>
      </div>



      <div>
        hello buddyyy i am a react reduc {count}
      </div>

    </>
  )
}

export default App
