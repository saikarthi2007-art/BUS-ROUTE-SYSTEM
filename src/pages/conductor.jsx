import { useState } from "react";
import "./conductor.css";

function Conductor() {

const [name, setName] = useState("");
const [id, setId] = useState("");
const [phone, setPhone] = useState("");
const [bus, setBus] = useState("");
const [password, setPassword] = useState("");

function handleLogin(e) {
    e.preventDefault();
    console.log("Name:", name);
    console.log("Conductor ID:", id);
    console.log("Phone Number:", phone);
    console.log("Bus Number:", bus);
}

return (
<div className="login"><h1>CONDUCTOR LOGIN</h1><p>Bus Route Tracking System</p>

<form onSubmit={handleLogin}>
<label>Name</label>
<input type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} required />

<label>Conductor ID</label>
<input type="text" placeholder="Enter ID" value={id} onChange={(e) => setId(e.target.value)} required />

<label>Phone Number</label>
<input type="tel" placeholder="Enter phone number" value={phone} onChange={(e) => setPhone(e.target.value)} required />

<label>Bus Number</label>
<input type="text" placeholder="Enter bus number" value={bus} onChange={(e) => setBus(e.target.value)} required />

<label>Password</label>
<input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} required />

<button type="submit">Login</button>
</form>
</div>
    );
}

export default Conductor;
