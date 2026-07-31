import React, { useState } from 'react'
import { userName } from '../App'
// import Comp from './Comp'
const Button = () => {

    const user=useState(userName)


    return (
      

      <div>
          
            <button>Helloo {user }</button>
          
          {/* <button> <span> <Comp/> </span> I am a Button </button> */}
          
    </div>
  )
}

export default Button
