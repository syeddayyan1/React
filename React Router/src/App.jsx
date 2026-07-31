import './App.css'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Login from './Components/Login'
import About from './Components/About'
import Layout from './Layout'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'



function App() {

  const router = createBrowserRouter([

    {
      path: "/",
      element: <Layout />,

      children: [
        {
          index: true,
          element:<Home/>
        },

        {
          path: "/about",
          element:<About/>
        },

        {
          path: "/login",
          element: <Login />
          
        },
       ]
    }

  ])

  



  return (
    <> 
      <RouterProvider router={router}/>
  
    </>
  )
}

export default App
