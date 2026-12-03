import { useEffect } from "react";

import { useState } from "react";
import API from "../../component/api";

function PDetails() {
    const [userdata, setUserdata] = useState([]);
      useEffect( () => {
        const getdata = async()=>{
            try {
              const token = localStorage.getItem("token")
          const response = await API.get("/api/users/getuserbyid",{
            headers:{
              Authorization: `Bearer ${token}`  
            }
          });
          if (response.data.success === true) {
            setUserdata(response.data.data);
          } else {
            console.log(response.data.message);
          }
        } catch (error) {
          console.error(error.response.data);
        }
        }
        getdata()
      }, []);
    
      return (
        <div>
          <h1>Admin Dashboard</h1>
          <table>
            <thead>
                <tr>
                    
                    <th>user id</th>
                    <th>name</th>
                    <th>email</th>
                </tr>
            </thead>
            <tbody>
                {userdata.map((user) => (
                <tr key={user._id}>
                
                <td>{user._id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
}

export default PDetails;