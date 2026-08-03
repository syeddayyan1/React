import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { fetchTodos } from './slice/todo'
import { useDispatch, useSelector } from 'react-redux'

function App() {
  const [count, setCount] = useState(0)
  const dispatch = useDispatch();

  const state = useSelector((state) => state)
  console.log("state", state)
  
  if (state.todo.isLoading) {
    return <h1>Loading.....</h1>
  }

  return (
    <>
      <div>
        <button onClick={e => dispatch(fetchTodos())} >Fetch Data</button>

        {
          state.todo.data&& state.todo.data.map(e => <li>{e.title} </li>)
        }
        

    </div>
    </>
  )
}

export default App
