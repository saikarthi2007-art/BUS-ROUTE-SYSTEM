import z from "zod";

export const registerschema = z.object({
   name : z.string().min(3,"name must be more than three characters"),
   conductor_id:z.string().max(5,"enter a valid id"),
   password:z.string().min(8,"entered password invalid"),
})

export const passengerregisterschema=z.object({
   name: z.string().min(3,"name must be more than 3 charcaters"),
   email:z.string().email("enter a valid email"),
   password: z.string().min(8,"password must be atleast 8 charcaters"),
   number:z.coerce.number().min(10,"number must be 10 digits")
})
