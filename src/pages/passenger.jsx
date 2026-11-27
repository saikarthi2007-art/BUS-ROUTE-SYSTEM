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
            navigate("/dashboard",{state:{name:data.name}})
        }
        else{
            alert("Invalid credentials")
        }
    }
    
    return (  
        <form onSubmit={handleSubmit}>
            <h1 className="font-bold">PASSENGER LOGIN</h1>
            <p>Name</p>
            <input type="text" placeholder="Enter the name" name="name" required value={data.name} onChange={handleChange} />
            <p>Phone Number</p>
            <input type="tel" placeholder="Enter the number" name="number" required value={data.number} onChange={handleChange} />
            <p>Email</p>
            <input type="email" placeholder="Enter the email" name="email" required value={data.email} onChange={handleChange} />
            <p>Password</p>
            <input type="password" placeholder="Enter the password" name="password" required value={data.password} onChange={handleChange} />
            <button type="submit">SUBMIT</button>
        </form>
    );
}

export default Passenger;