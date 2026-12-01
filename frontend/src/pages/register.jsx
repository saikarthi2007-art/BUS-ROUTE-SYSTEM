import { useNavigate } from "react-router-dom";
import { registerschema } from "../component/FormSchema/registerscheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

function Register() {

    const naviagte = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    });

    function OnSubmit(data) {
        console.log(data);
        alert("log in successs");
        naviagte("/clogin", { state: data });
    }

    return (
        <div className=" min-h-screen flex items-center justify-center p-4">
        <form onSubmit={handleSubmit(OnSubmit)} className=" bg-white p-8 rounded-xl w-full max-w-md flex flex-col gap-2 shadow-[0_0_50px_rgba(0,0,0,0.3)]">

        <h1 className="font-bold text-center mb-2.5 text-2xl">
        REGISTER
        </h1>

    Name
    <input type="text" placeholder="Enter name"  required {...register("name")} className=" border border-gray-300 rounded-lg p-2 " />
    <p>{errors.name?.message}</p>

    Conductor ID
    <input type="text" placeholder="Enter ID"  required {...register("conductor_id")} className=" border border-gray-300 rounded-lg p-2 " />
    <p>{errors.conductor_id?.message}</p>

    Phone Number
    <input type="tel" placeholder="Enter phone number" required {...register("number")} className=" border border-gray-300 rounded-lg p-2 "  />
    <p>{errors.number?.message}</p>

    Bus Number
    <input type="text" placeholder="Enter bus number" required {...register("bus")} className=" border border-gray-300 rounded-lg p-2 " />
    

    Password
    <input type="password" placeholder="Enter password" required {...register("password")}className=" border border-gray-300 rounded-lg p-2 " />
    <p>{errors.password?.message}</p>


        <button type="submit" className=" bg-red-500 text-white font-semibold p-3 rounded-lg hover:bg-red-700 cursor-pointer ">
        REGISTER
        </button>

        </form>
        </div>
    );
}

export default Register;