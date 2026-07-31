// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Card from "./components/Card"
import About from "./components/About"
import Banner from "./components/Banner"

function App() {
  
  return (
    <>
      <Navbar />
      <Banner/>
      <About/>
      <Card tittle="Card1" description="Created by Dayyan by Using PROPS"/>
      <Footer/>
    </>

  )
}

export default App
