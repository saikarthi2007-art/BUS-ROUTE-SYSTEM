import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Conductor() {

    /*const [name, setName] = useState("");
    const [id, setId] = useState("");
    const [phone, setPhone] = useState("");
    const [bus, setBus] = useState("");
    const [password, setPassword] = useState("");
    */

    const navigate=useNavigate();
    const location=useLocation();
    const[data,setData]=useState({
        name:"",
        conductor_id:"",
        number:"",
        bus:"",
        password:""
    })

    

    const registerdata=location.state

    function handleChange(e){
        e.preventDefault()
        setData({
            ...data,
            [e.target.name] : e.target.value
        })
    }

    const handleLogin=(event)=>{
        event.preventDefault();
        console.log("Register Data",registerdata );
        console.log("Data:", data);
        if (registerdata.name===data.name && registerdata.password===data.password){
            alert("Success")
            navigate("/cdashboard",{state:{name:data.name}})
        }
        else{
            alert("Invalid credentials")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-white-300 p-4">

            <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl w-full max-w-md flex flex-col gap-2 shadow-[0_0_50px_rgba(0,0,0,0.3)]">

                <h1 className="font-bold text-center mb-2.5 text-2xl">
                    CONDUCTOR LOGIN
                </h1>

                Name
                <input type="text" placeholder="Enter name"
                    name="name"
                    
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-2 outline-none"
                    required />

                Conductor ID
                <input type="text" placeholder="Enter ID"
                    name="conductor_id"
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-2 outline-none"
                    required />

                Phone Number
                <input type="tel" placeholder="Enter phone number"
                    name="number"
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-2 outline-none"
                    required />

                Bus Number
                <input type="text" placeholder="Enter bus number"
                    name="bus"
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-2 outline-none"
                    required />

                Password
                <input type="password" placeholder="Enter password"
                    name="password"
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-2 outline-none"
                    required />

                <button type="submit" className="w-full bg-red-600 text-white font-semibold p-3 rounded-lg hover:bg-red-800 cursor-pointer transition duration-300">
                    LOGIN
                </button>

            </form>
        </div>
    );
}

export default Conductor;