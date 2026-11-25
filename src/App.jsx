import { BrowserRouter, Routes, Route } from "react-router-dom";
import Conductor from "./pages/conductor";

function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Conductor />} />
<Route path="/conductor" element={<Conductor />} />
</Routes>
</BrowserRouter>
    );
}

export default App;
