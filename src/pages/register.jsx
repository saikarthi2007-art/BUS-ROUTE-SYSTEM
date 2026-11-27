import {  useNavigate } from "react-router-dom";
import { registerschema } from "../component/FormSchema/registerscheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

function Register() {
     const naviagte = useNavigate();
     const {register,handleSubmit,formState:{errors}} = useForm({
     resolver :zodResolver(registerschema)

     })
function OnSubmit(data){
    console.log(data);
    alert("log in successs");
    naviagte("/conductor",{state:data})
}


    return ( 

    <form onSubmit={handleSubmit(OnSubmit)} >
    <input type="text" placeholder="enter you name " required  {...register("name")}/>
     <p>{errors.name?.message}</p>
     <input type="number" placeholder="enter you phone number" required  {...register("number")}/>
     <p>{errors.number?.message}</p>
     <input type="password" placeholder="enter you password " required  {...register("password")}/>
     <p>{errors.password?.message}</p>
     
     <button type="submit">SUBMIT</button>
  </form>
     );
}

export default Register;