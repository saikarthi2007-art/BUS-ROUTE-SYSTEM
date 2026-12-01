import { useNavigate } from "react-router-dom";
import { passengerregisterschema } from "../component/FormSchema/registerscheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import API from "../component/api";

function PassengerRegister() {

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(passengerregisterschema)
    });

    const OnSubmit=async(data)=>{
        try{
            console.log(data.number)
            const response=await API.post("/api/users/register",data)
            if (response.data.success===true){
                alert("register successful")
                navigate("/plogin")
            }
            else{
                console.log(response.data)
            }
        }
        catch(error){
            console.log(error.response.data)
        }
        
    }

    return (
    <div className="min-h-screen flex items-center justify-center p-4">

    <form onSubmit={handleSubmit(OnSubmit)} className="bg-white p-8 rounded-xl w-full max-w-md flex flex-col gap-2 shadow-[0_0_50px_rgba(0,0,0,0.3)]">

    <h1 className="font-bold text-center mb-2.5 text-2xl">
    PASSENGER REGISTER
    </h1>
    <p>Name</p>
    <input type="text" placeholder="Enter the name"  required {...register("name")} 
    className=" border border-gray-300 rounded-lg p-2 " />
    <p>{errors.name?.message}</p>

    <p>Phone Number</p>
    <input type="tel" placeholder="Enter the number"  required {...register("number")} 
    className=" border border-gray-300 rounded-lg p-2 " />
    <p>{errors.number?.message}</p>
    
    <p>Email</p>
    <input type="email" placeholder="Enter the email"  required {...register("email")} 
    className=" border border-gray-300 rounded-lg p-2 " />
    <p>{errors.email?.message}</p>

    <p>Password</p>
    <input type="password" placeholder="Enter the password" required {...register("password")}
    className=" border border-gray-300 rounded-lg p-2 " />
    <p>{errors.password?.message}</p>

    <button type="submit" className=" bg-red-600 text-white font-semibold p-3 rounded-lg hover:bg-red-800 cursor-pointer ">
     REGISTER
    </button>

    </form>
    </div>
    );
}

export default PassengerRegister;