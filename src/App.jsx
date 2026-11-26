import { BrowserRouter, Routes, Route } from "react-router-dom";
import Conductor from "./pages/conductor";
import Dashboard from "./pages/dashboard";
import Register from "./pages/register";

function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Conductor />} />
<Route path="/dash" element={<Dashboard/>}/>
<Route path="/register" element={<Register/>}/>
</Routes>
</BrowserRouter>
    );
}

export default App;
