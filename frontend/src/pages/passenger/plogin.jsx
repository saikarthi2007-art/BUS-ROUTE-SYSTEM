import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../../component/api";
import {jwtDecode} from "jwt-decode"

function Passenger() {
    const navigate=useNavigate();
    const[data,setData]=useState({
        email:"",
        password:""
    })

    function handleChange(e){
        setData({
          ...data,
          [e.target.name] : e.target.value  
        })
    }


    const handleSubmit=async (event)=>{
        event.preventDefault()
        try{
            const response=await API.post("/api/auth/login",data)
            if(response.data.success === true){

      const decode=jwtDecode(response.data.token)

      localStorage.setItem("token",response.data.token)

      if (decode.role==="admin"){
         alert("login success");
        navigate("/admin/details",{state: response.data.user})
      }
      else{
        alert("login success");
        navigate("/pdashboard",{state: response.data.user})
      }
       
      }
    }catch(error){
            console.log(error.response.data);
        }
    }
    
    return (  
    <div className="min-h-screen flex items-center justify-center bg-white-300 p-4">
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl w-full max-w-md flex flex-col gap-2 shadow-[0_0_50px_rgba(0,0,0,0.3)]">
    <h1 className="font-bold text-center mb-2.5 text-2xl">
    PASSENGER LOGIN
    </h1>

    <p>Email</p>
    <input type="email" placeholder="Enter the email" name="email" required value={data.email} onChange={handleChange}
    className=" border border-gray-300 rounded-lg p-2 " />

    <p>Password</p>
    <input type="password" placeholder="Enter the password" name="password" required value={data.password} onChange={handleChange}
    className=" border border-gray-300 rounded-lg p-2 " />

    <button type="submit" className=" bg-red-500 text-white font-semibold p-3 rounded-lg hover:bg-red-700 cursor-pointer ">LOGIN</button>
    </form>
    </div>
    );
}

export default Passenger;