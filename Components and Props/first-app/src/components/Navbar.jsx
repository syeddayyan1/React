import React from 'react'
// import "./Navbar.css"

import"./Navbar.css"

const Navbar = () => {
  return (
<div>
    <header>
    <nav class="navbar">

        <div class="logo">
            <a href="#">Web<span>Studio</span></a>
        </div>

        <ul class="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Cards</a></li>
            <li><a href="#">Contact</a></li>
        </ul>

        <a href="#" class="btn">Get Started</a>

    </nav>
   </header>
      
</div>
  )
}

export default Navbar
