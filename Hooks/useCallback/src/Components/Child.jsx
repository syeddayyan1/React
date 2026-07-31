import React from 'react'

import { memo } from 'react'

const Child = ({ handleClicked }) => {
    
    console.log("Child is render")
    
  return (
      <div>
          <button onClick={handleClicked} >Child Button</button>
      
    </div>
  )
}

export default memo(Child)
