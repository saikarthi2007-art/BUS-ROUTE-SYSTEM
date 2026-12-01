import { Link, Outlet } from "react-router-dom";


function Admin() {
    return ( 
        <div>
            <label>Admindashboard</label>
            
            <Link to={"dashboard"}>Passengerpage </Link>
            
            <Outlet/>
        </div>
     );
}

export default Admin;