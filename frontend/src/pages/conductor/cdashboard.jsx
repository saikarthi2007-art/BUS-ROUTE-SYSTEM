import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Cdashboard(){
   const loaction = useLocation();
   const[userdata,setUserdata] = useState("");
    function displaydata(){
    setUserdata(loaction.state);
    console.log(userdata)
    }

    return(
       <> 
       <p>Conductor Dashboard</p>
        <button onClick={displaydata}> button </button>

        </>
        


    );
}
export default Cdashboard;