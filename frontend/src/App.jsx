import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/register";
import PassengerRegister from "./pages/passengerregister";
import Conductor from "./pages/conductor/clogin";
import Passenger from "./pages/passenger/plogin";
import Pdashboard from "./pages/passenger/pdashboard";
import Cdashboard from "./pages/conductor/cdashboard";
import A_Dashboard from "./pages/admin/dashboard";
import Admin from "./pages/admin/admin";
import UserDetails from "./pages/admin/userdetails";
import PDetails from "./pages/passenger/puserdetails";

function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/clogin" element={<Conductor />} />
<Route path="/plogin" element={<Passenger/>}/>
<Route path="/pdashboard" element={<Pdashboard/>}/>
<Route path="/cdashboard" element={<Cdashboard/>}/>
<Route path="/cregister" element={<Register/>}/>
<Route path="/pregister" element={<PassengerRegister/>}/>
<Route path="/admin" element={<Admin/>}>
    <Route path="dashboard" element={<A_Dashboard/>}/>
    <Route path="details" element={< UserDetails/>}/>
</Route>
<Route path="/pdetails" element={<PDetails/>}/>
</Routes>
</BrowserRouter>
    );
}

export default App;
