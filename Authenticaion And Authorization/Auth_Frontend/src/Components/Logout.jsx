import React from "react";
import axios from "axios"
function Logout() {
  const handleSubmit = async () => {
    try {
        let logout = await axios.get("/") 
    } catch (error) {
      console.log(error);
    }
  };

  return <div></div>;
}

export default Logout;
