import React, { useContext } from "react";
import Button from "./Button";
import { userName } from "../App";
const Navbar = () => {


  const user= useContext(userName)

    return (
      
      
    <>
      <div>Navbar{user}  </div>

      <Button />
    </> 
  );
};

export default Navbar;
