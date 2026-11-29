import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Pdashboard(){
   const loaction = useLocation();
   const[userdata,setUserdata] = useState("");
    function displaydata(){
    setUserdata(loaction.state);
    console.log(userdata)
    }

    return(
       <> 
       <p>Passenger Dashboard</p>
        <button onClick={displaydata}> button </button>

        </>
        


    );
}
export default Pdashboard;