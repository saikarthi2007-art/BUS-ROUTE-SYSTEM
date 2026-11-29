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
        naviagte("/conductor", { state: data });
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4">

            <form onSubmit={handleSubmit(OnSubmit)}
                className="bg-white p-8 rounded-xl w-full max-w-md flex flex-col gap-2 shadow-[0_0_50px_rgba(0,0,0,0.3)]">

                <h1 className="font-bold text-center mb-2.5 text-2xl">
                    REGISTER
                </h1>

                Name
                <input type="text" placeholder="Enter your name"
                    required {...register("name")}
                    className="w-full border border-gray-300 rounded-lg p-2 outline-none" />
                <p>{errors.name?.message}</p>

                Phone Number
                <input type="tel" placeholder="Enter your phone number"
                    required {...register("number")}
                    className="w-full border border-gray-300 rounded-lg p-2 outline-none" />
                <p>{errors.number?.message}</p>

                Password
                <input type="password" placeholder="Enter your password"
                    required {...register("password")}
                    className="w-full border border-gray-300 rounded-lg p-2 outline-none" />
                <p>{errors.password?.message}</p>

                <button type="submit"
                    className="w-full bg-red-600 text-white font-semibold p-3 rounded-lg hover:bg-red-800 cursor-pointer transition duration-300">
                    REGISTER
                </button>

            </form>
        </div>
    );
}

export default Register;