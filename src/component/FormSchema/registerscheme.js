import z from "zod";

export const registerschema = z.object({
   name : z.string().min(3,"name must be more than three characters"),
   password:z.string().min(8,"entered password invalid"),
})

export const passengerregisterschema=z.object({
   name: z.string().min(3,"name must be more than 3 charcaters"),
   password: z.string().min(8,"password must be atleast 8 charcaters")
})
