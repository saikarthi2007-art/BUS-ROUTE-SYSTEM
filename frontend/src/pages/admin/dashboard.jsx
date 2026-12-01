import { useEffect } from "react";
import { useState } from "react";
import API from "../../component/api";
import { tr } from "zod/v4/locales";


function A_Dashboard() {
    
    const[userdata, setUserdata] = useState([]);
    useEffect(()=>{
        const getUser=async()=>{
            try{
                const response=await API.get("/api/users/getusers")
                if(response.data.success === true){
                    setUserdata(response.data.data)
                }
                else{
                    console.log("no data fetched")
                }
            }
            catch(error){
                console.log(error.response.data.message)
            }
        }

        getUser()
    
    },[])

    return ( 
        <div>
            <h1>Admin Dashboard</h1>
            <table>
                <thead>
                    <tr>
                        <th>S.no</th>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Number</th>
                    </tr>
                </thead>

                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.number}</td>
                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
        
     );
}

export default A_Dashboard;