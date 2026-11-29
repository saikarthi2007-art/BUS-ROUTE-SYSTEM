import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Passenger() {
    const navigate=useNavigate();
    const location=useLocation();
    const[data,setData]=useState({
        name:"",
        email:"",
        password:"",
        number:""
    })

    function handleChange(e){
        setData({
          ...data,
          [e.target.name] : e.target.value  
        })
    }
    const registerdata=location.state

    const handleSubmit=(event)=>{
        event.preventDefault()
        console.log("register data",registerdata)
        console.log("data",data)
        if (registerdata.name===data.name && registerdata.password===data.password){
            alert("Success")
            navigate("/pdashboard",{state:{name:data.name}})
        }
        else{
            alert("Invalid credentials")
        }
    }
    
    return (  
        <div className="min-h-screen flex items-center justify-center bg-white-300 p-4">
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl w-full max-w-md flex flex-col gap-2 shadow-[0_0_50px_rgba(0,0,0,0.3)]">
            <h1 className="font-bold text-center mb-2.5 text-2xl">
                    PASSENGER LOGIN
                </h1>
            <p>Name</p>
            <input type="text" placeholder="Enter the name" name="name" required value={data.name} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 outline-none" />
            <p>Phone Number</p>
            <input type="tel" placeholder="Enter the number" name="number" required value={data.number} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 outline-none" />
            <p>Email</p>
            <input type="email" placeholder="Enter the email" name="email" required value={data.email} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 outline-none" />
            <p>Password</p>
            <input type="password" placeholder="Enter the password" name="password" required value={data.password} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2 outline-none" />
            <button type="submit" className="w-full bg-red-600 text-white font-semibold p-3 rounded-lg hover:bg-red-800 cursor-pointer transition duration-300">LOGIN</button>
        </form>
        </div>
    );
}

export default Passenger;