import { BrowserRouter, Routes, Route } from "react-router-dom";
import Conductor from "./pages/conductor";
import Dashboard from "./pages/dashboard";
import Register from "./pages/register";
import Passenger from "./pages/passenger";
import PassengerRegister from "./pages/passengerregister";

function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/conductor" element={<Conductor />} />
<Route path="/passenger" element={<Passenger/>}/>
<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/cregister" element={<Register/>}/>
<Route path="/pregister" element={<PassengerRegister/>}/>
</Routes>
</BrowserRouter>
    );
}

export default App;
